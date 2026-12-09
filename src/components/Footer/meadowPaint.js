/*
 * The meadow's maths and painting: noise, ridge shapes and the per-pixel
 * hill painter. Shared by meadow.js (the scene) and meadowWorker.js (which
 * paints the ridges off the main thread). Kept apart from meadow.js so the
 * worker doesn't import the module that starts it: webpack warns about the
 * circular chunks, and the worker would carry the whole scene for nothing.
 */

// far (hazy sage) → near (deep green going into the leaf-green ground)
export const MEADOW = {
  sky1: [231, 229, 216],
  haze: [226, 225, 212],
  glow: [255, 244, 224],
  hills: [
    ['#c6c9b9', '#b0b5a5'],
    ['#a9b497', '#89967a'],
    ['#8ea17a', '#6b7f5a'],
    ['#748b5f', '#526746'],
    ['#647e52', '#536d45'],
    ['#56714a', '#46613a'],
  ],
  ground: [78, 106, 64], // --footer-ground
  ink: [31, 44, 64], // --ink
}

export const MEADOW_MX = 40 // horizontal bleed for the parallax

/* ---------------- maths ---------------- */

/** mulberry32: small, fast, deterministic floats in [0, 1) */
export function rng(seed) {
  let a = (seed | 0) ^ 0x9e3779b9
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const hex = (c) => {
  const n = parseInt(c.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
export const smooth = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}
/** quartic ease-out: quick to leave, long soft landing */
export const ease = (t) => {
  const c = clamp(t)
  return 1 - (1 - c) ** 4
}

/** 256 × 256 value noise that tiles both ways, lattice every 8 cells */
export function noiseTable(seed) {
  const rnd = rng(seed * 7919 + 17)
  const G = 32
  const lat = new Float32Array(G * G)
  for (let i = 0; i < lat.length; i++) lat[i] = rnd()
  const out = new Float32Array(65536)
  for (let y = 0; y < 256; y++) {
    const gy = y / 8
    const y0 = Math.floor(gy)
    const fy = gy - y0
    const sy = fy * fy * (3 - 2 * fy)
    const r0 = (y0 % G) * G
    const r1 = ((y0 + 1) % G) * G
    for (let x = 0; x < 256; x++) {
      const gx = x / 8
      const x0 = Math.floor(gx)
      const fx = gx - x0
      const sx = fx * fx * (3 - 2 * fx)
      const c0 = x0 % G
      const c1 = (x0 + 1) % G
      const a = lat[r0 + c0] + (lat[r0 + c1] - lat[r0 + c0]) * sx
      const b = lat[r1 + c0] + (lat[r1 + c1] - lat[r1 + c0]) * sx
      out[(y << 8) | x] = a + (b - a) * sy
    }
  }
  return out
}

function sample(t, x, y) {
  const x0 = x | 0
  const y0 = y | 0
  const fx = x - x0
  const fy = y - y0
  const xa = x0 & 255
  const xb = (x0 + 1) & 255
  const ya = (y0 & 255) << 8
  const yb = ((y0 + 1) & 255) << 8
  const a = t[ya | xa] + (t[ya | xb] - t[ya | xa]) * fx
  const b = t[yb | xa] + (t[yb | xb] - t[yb | xa]) * fx
  return a + (b - a) * fy
}

/** the shape of ridge i of n: a soft union of grassy domes over a slow swell */
export function layerSpec(i, n, seed) {
  const q = n > 1 ? i / (n - 1) : 1
  const rnd = rng(seed * 977 + i * 131 + 7)
  const count = q > 0.9 ? 2 : 3 + Math.floor(rnd() * 1.6)
  const domes = []
  const span = 2.8 / count
  const lean = i % 2 ? 1 : -1 // alternate the tall side, like real valleys
  for (let k = 0; k < count; k++) {
    const c = -1.4 + (k + 0.15 + rnd() * 0.7) * span
    domes.push({
      c,
      w: (0.3 + rnd() * 0.32) * (1 + q * 0.7),
      h: 0.42 + rnd() * 0.42 + 0.16 * Math.max(0, Math.min(1, 0.5 + c * lean * 0.6)),
    })
  }
  return {
    q,
    base: 0.68 + q * 0.29,
    amp: 0.27 - q * 0.17,
    domes,
    waves: [
      { f: 1.6 + rnd() * 1.4, p: rnd() * 6.2832, a: 0.07 },
      { f: 4.5 + rnd() * 3, p: rnd() * 6.2832, a: 0.025 },
    ],
    depth: 0.16 + q * 0.3,
    haze: 0.03 + 0.5 * Math.pow(1 - q, 1.7),
  }
}

/** crest height (px from the top) of a ridge at x */
export function crestAt(spec, x, W, H) {
  // world units are 1000px wide and centred: narrow screens see a crop
  const u = (x - W / 2) / 1000
  let sum = 0
  for (const d of spec.domes) {
    const z = (u - d.c) / d.w
    sum += Math.exp(14 * d.h * Math.exp(-z * z))
  }
  const top = Math.log(sum) / 14
  let wave = 0
  for (const o of spec.waves) wave += o.a * Math.sin(u * o.f * 6.2832 + o.p)
  return H * (spec.base - spec.amp * (top + wave))
}

/** 0–1: how close x is to a crease where two domes meet */
function seamAt(spec, x, W) {
  const u = (x - W / 2) / 1000
  let a = 0
  let b = 0
  for (const d of spec.domes) {
    const z = (u - d.c) / d.w
    const v = d.h * Math.exp(-z * z)
    if (v > a) {
      b = a
      a = v
    } else if (v > b) b = v
  }
  const g = (a - b) / 0.07
  return b > 0.12 ? Math.exp(-g * g) : 0
}

const LIGHT = (() => {
  const v = [0.42, 0.78, 0.46]
  const l = Math.hypot(...v)
  return v.map((c) => c / l)
})()

/** light on a hill face; m = crest slope, t = 0 at the crest → 1 deep in the face */
function shade(m, t) {
  const f = Math.pow(clamp(t), 0.6)
  const nx = m * 2.4 * (1 - f)
  const ny = 1 - f + 0.18
  const nz = 0.22 + f * 1.15
  const l = Math.hypot(nx, ny, nz)
  return clamp(0.12 + 0.88 * ((nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) / l))
}

const STEPS = 64

/** paint columns c0…c1 of one ridge into an RGBA buffer w × h */
export function paintLayer(px, w, h, o, c0 = 0, c1 = w) {
  const { s, mx, top, W, H, spec, lit, shadow, haze, noise } = o
  const out = new Uint32Array(px.buffer, px.byteOffset, w * h)
  const q = spec.q
  const depthPx = Math.max(1, spec.depth * H)
  const A1 = 0.32 + 0.2 * q
  const A2 = 0.08 + 0.2 * q
  const A3 = 0.05 + 0.13 * q
  const lane = q * 97 + 4096
  const detailRows = Math.max(0, Math.min(h, Math.ceil((o.detailTo - top) * s)))
  // everything that only depends on depth below the crest, per device row
  const dn = Math.ceil(depthPx * s) + 2
  const hzL = new Float32Array(dn)
  const tL = new Uint8Array(dn)
  const darkL = new Float32Array(dn)
  const creaseL = new Float32Array(dn)
  for (let j = 0; j < dn; j++) {
    const d = j / s
    const t = clamp(d / depthPx)
    hzL[j] = clamp(spec.haze + 0.16 * (1 - q) * Math.exp(-d / 9) + 0.2 * (1 - q) * t * t)
    tL[j] = Math.round(t * (STEPS - 1))
    darkL[j] = 1 - 0.3 * t * t
    creaseL[j] = 0.38 * (1 - t * 0.7)
  }
  // light by slope (-2…2, 128 steps) and depth, tabulated once per ridge
  const shadeT = new Float32Array(128 * STEPS)
  for (let mi = 0; mi < 128; mi++) {
    const mm = (mi / 127) * 4 - 2
    for (let k = 0; k < STEPS; k++) shadeT[mi * STEPS + k] = shade(mm, k / (STEPS - 1))
  }
  const [sR, sG, sB] = shadow
  const dR = lit[0] - sR
  const dG = lit[1] - sG
  const dB = lit[2] - sB
  const [hR, hG, hB] = haze
  for (let c = Math.max(0, c0); c < Math.min(w, c1); c++) {
    const X = (c + 0.5) / s - mx
    const cy = crestAt(spec, X, W, H)
    const m = ((crestAt(spec, X + 1 / s, W, H) - crestAt(spec, X - 1 / s, W, H)) * s) / 2
    const seam = seamAt(spec, X, W)
    const row = Math.round((Math.max(-2, Math.min(2, m)) + 2) * 31.75) * STEPS
    const cyRow = (cy - top) * s
    const start = Math.max(0, Math.floor(cyRow) - 1)
    const pX = X * 0.045 + lane
    const cX = X * 0.3 + 4096
    const yBase = (start + 0.5) / s + top
    for (let r = start; r < h; r++) {
      const dd = r + 0.5 - cyRow
      const cov = dd + 0.5
      if (cov <= 0) continue
      const j = dd < 0 ? 0 : dd >= dn ? dn - 1 : dd | 0
      const sh = shadeT[row + tL[j]] * darkL[j] * (1 - seam * creaseL[j])
      let R = sR + dR * sh
      let G = sG + dG * sh
      let B = sB + dB * sh
      if (r < detailRows) {
        // grass: mottled patches, clumps along the contour, and grain
        const d = dd / s
        const Y = yBase + (r - start) / s
        const patch = sample(noise, pX, d * 0.09 + Y * 0.02 + lane) - 0.5
        const clump = sample(noise, cX, d * 1.25 + lane) - 0.5
        let g = Math.imul(c + 7919, 374761393) ^ Math.imul(r + 104729, 668265263)
        g = Math.imul(g ^ (g >>> 13), 1274126177)
        const grain = ((g ^ (g >>> 16)) >>> 0) / 4294967296 - 0.5
        const tex = 1 + patch * A1 + clump * A2 + grain * A3
        R *= tex
        G *= tex
        B *= tex
      }
      const hz = hzL[j]
      R += (hR - R) * hz
      G += (hG - G) * hz
      B += (hB - B) * hz
      const A = cov >= 1 ? 255 : (cov * 255) | 0
      // little-endian RGBA, clamped by hand (the Uint32 view doesn't clamp)
      out[r * w + c] =
        ((A << 24) |
          ((B > 255 ? 255 : B < 0 ? 0 : B | 0) << 16) |
          ((G > 255 ? 255 : G < 0 ? 0 : G | 0) << 8) |
          (R > 255 ? 255 : R < 0 ? 0 : R | 0)) >>>
        0
    }
  }
}

/** a horizontally tiling band of mist alpha, w × h, values 0–1 */
export function mistBand(noise, w, h) {
  const out = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    const v = (y + 0.5) / h
    const bell = Math.exp(-(((v - 0.55) / 0.22) ** 2))
    for (let x = 0; x < w; x++) {
      const nx = (x * 256) / w
      const a = noise[((((y * 96) / h) | 0) << 8) | (nx | 0)]
      const b = noise[(((((y * 40) / h) | 0) + 128) << 8) | (((nx * 2) | 0) & 255)]
      out[y * w + x] = clamp((a * 0.65 + b * 0.35 - 0.36) * 2.6) * bell
    }
  }
  return out
}
