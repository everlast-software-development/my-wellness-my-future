/*
 * The footer's painted meadow: rolling ridges of grassy hills, far and hazy
 * to near and dark, that rise out of a morning fog as the footer arrives,
 * under a soft sun. The ridges are painted per pixel in a worker
 * (meadowWorker.js), so the page never stalls; the scene is then drawn only
 * while it changes (the reveal), and is a still picture after that. The
 * sky's top is the page colour (--night), so the cream page flows into it.
 *
 * startMeadow({ root, hero, scene, canvas, onReveal }) → cleanup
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

const hex = (c) => {
  const n = parseInt(c.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
const smooth = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}
/** quartic ease-out: quick to leave, long soft landing */
const ease = (t) => {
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
function mistBand(noise, w, h) {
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

/* ---------------- botanicals ---------------- */

const f1 = (v) => (Math.round(v * 10) / 10).toString()

/** wildflower line drawings in a 1200 × 420 box: stem, leaves and a head each */
export function botany(seed, count) {
  const rnd = rng(seed * 31 + 5)
  const out = []
  const B = 420
  for (let k = 0; k < count; k++) {
    const x = 70 + (k + 0.2 + rnd() * 0.6) * (1060 / count)
    const hgt = 150 + rnd() * 230
    const lean = (rnd() - 0.5) * 110
    const ax = x
    const ay = B
    const bx = x + lean
    const by = B - hgt
    const cx = x + lean * 0.1 + (rnd() - 0.5) * 40
    const cy = B - hgt * 0.55
    const at = (t) => [
      (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx,
      (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by,
    ]
    const tan = (t) => {
      const dx = 2 * (1 - t) * (cx - ax) + 2 * t * (bx - cx)
      const dy = 2 * (1 - t) * (cy - ay) + 2 * t * (by - cy)
      const l = Math.hypot(dx, dy) || 1
      return [dx / l, dy / l]
    }
    const parts = []
    // leaves: almond loops alternating up the lower stem
    const leaves = 2 + Math.floor(rnd() * 3)
    for (let j = 0; j < leaves; j++) {
      const t = 0.14 + j * (0.55 / leaves) + rnd() * 0.05
      const [px, py] = at(t)
      const [tx, ty] = tan(t)
      const ang = 0.75 * (j % 2 ? 1 : -1)
      const dx = tx * Math.cos(ang) - ty * Math.sin(ang)
      const dy = tx * Math.sin(ang) + ty * Math.cos(ang)
      const len = 26 + rnd() * 30
      const ex = px + dx * len
      const ey = py + dy * len
      const nx = -dy * len * 0.28
      const ny = dx * len * 0.28
      const mx = (px + ex) / 2
      const my = (py + ey) / 2
      parts.push(
        `M${f1(px)} ${f1(py)}Q${f1(mx + nx)} ${f1(my + ny)} ${f1(ex)} ${f1(ey)}` +
          `Q${f1(mx - nx)} ${f1(my - ny)} ${f1(px)} ${f1(py)}` +
          `M${f1(px + dx * len * 0.15)} ${f1(py + dy * len * 0.15)}L${f1(px + dx * len * 0.75)} ${f1(py + dy * len * 0.75)}`,
      )
    }
    const kind = Math.floor(rnd() * 4)
    if (kind === 0) {
      // an open flower: six petals round a small eye
      const r = 15 + rnd() * 9
      const rot = rnd() * 6.28
      for (let p = 0; p < 6; p++) {
        const a = rot + (p / 6) * 6.2832
        const ux = Math.cos(a)
        const uy = Math.sin(a)
        const sx = bx + ux * r * 0.22
        const sy = by + uy * r * 0.22
        const ex = bx + ux * r
        const ey = by + uy * r
        const w = r * 0.42
        parts.push(
          `M${f1(sx)} ${f1(sy)}C${f1(sx + ux * r * 0.3 - uy * w)} ${f1(sy + uy * r * 0.3 + ux * w)} ` +
            `${f1(ex - uy * w * 0.6)} ${f1(ey + ux * w * 0.6)} ${f1(ex)} ${f1(ey)}` +
            `C${f1(ex + uy * w * 0.6)} ${f1(ey - ux * w * 0.6)} ${f1(sx + ux * r * 0.3 + uy * w)} ` +
            `${f1(sy + uy * r * 0.3 - ux * w)} ${f1(sx)} ${f1(sy)}`,
        )
      }
      const e = r * 0.2
      parts.push(`M${f1(bx - e)} ${f1(by)}a${f1(e)} ${f1(e)} 0 1 0 ${f1(e * 2)} 0a${f1(e)} ${f1(e)} 0 1 0 ${f1(-e * 2)} 0`)
    } else if (kind === 1) {
      // a seed head: fine radial threads tipped with ticks
      const r = 16 + rnd() * 8
      let d = ''
      for (let p = 0; p < 16; p++) {
        const a = (p / 16) * 6.2832 + rnd() * 0.15
        const ux = Math.cos(a)
        const uy = Math.sin(a)
        const ex = bx + ux * r
        const ey = by + uy * r
        d += `M${f1(bx + ux * 2)} ${f1(by + uy * 2)}L${f1(ex)} ${f1(ey)}`
        d += `M${f1(ex - uy * 2.6)} ${f1(ey + ux * 2.6)}L${f1(ex + uy * 2.6)} ${f1(ey - ux * 2.6)}`
      }
      parts.push(d)
    } else if (kind === 2) {
      // a grass ear: paired husks up the last stretch of stem
      const [tx, ty] = tan(1)
      for (let p = 0; p < 6; p++) {
        const px = bx - tx * p * 7
        const py = by - ty * p * 7
        for (const side of [-1, 1]) {
          const ang = 0.5 * side
          const dx = tx * Math.cos(ang) - ty * Math.sin(ang)
          const dy = tx * Math.sin(ang) + ty * Math.cos(ang)
          const len = 10 - p * 0.6
          parts.push(
            `M${f1(px)} ${f1(py)}Q${f1(px + dx * len * 0.5 - dy * 2.5 * side)} ${f1(py + dy * len * 0.5 + dx * 2.5 * side)} ${f1(px + dx * len)} ${f1(py + dy * len)}`,
          )
        }
      }
    } else {
      // a closed bud: a teardrop with a calyx
      const [tx, ty] = tan(1)
      const L = 18 + rnd() * 8
      const w = L * 0.42
      const ex = bx + tx * L
      const ey = by + ty * L
      parts.push(
        `M${f1(bx)} ${f1(by)}C${f1(bx - ty * w)} ${f1(by + tx * w)} ${f1(ex - ty * w * 0.5)} ${f1(ey + tx * w * 0.5)} ${f1(ex)} ${f1(ey)}` +
          `C${f1(ex + ty * w * 0.5)} ${f1(ey - tx * w * 0.5)} ${f1(bx + ty * w)} ${f1(by - tx * w)} ${f1(bx)} ${f1(by)}`,
        `M${f1(bx - ty * 7)} ${f1(by + tx * 7)}Q${f1(bx + tx * 4)} ${f1(by + ty * 4)} ${f1(bx + ty * 7)} ${f1(by - tx * 7)}`,
      )
    }
    out.push({
      stem: `M${f1(ax)} ${f1(ay)}Q${f1(cx)} ${f1(cy)} ${f1(bx)} ${f1(by)}`,
      parts,
      x: ax,
      order: k / Math.max(1, count - 1),
    })
  }
  return out
}

/* ---------------- the scene ---------------- */

const css = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`

/** the page colour (--night, "R G B"), so the sky starts where the page ends */
function pageColour() {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--night').trim().split(/\s+/).map(Number)
  return v.length === 3 && v.every((n) => Number.isFinite(n)) ? v : [241, 234, 223]
}

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)

export function startMeadow({ root, hero, scene, canvas, onReveal, seed = 3, mist = 0.5, drift = 1 }) {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    onReveal()
    return () => {}
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const { haze: hazeC, glow: glowC, ground: groundC, ink: inkC } = MEADOW
  const hillC = MEADOW.hills.map((h) => [hex(h[0]), hex(h[1])])
  const n = hillC.length
  const noise = noiseTable(seed)
  const specs = hillC.map((_, i) => layerSpec(i, n, seed))
  const MX = MEADOW_MX

  // the hills are painted in a worker (meadowWorker.js); if workers aren't
  // available, here, a slice per frame
  let worker = null
  try {
    worker = new Worker(new URL('./meadowWorker.js', import.meta.url), { type: 'module' })
  } catch {
    worker = null
  }
  let jobId = 0
  let asked = false // the current set has been asked of the worker

  let W = 1
  let H = 1
  let SH = 1
  let overlap = 1
  let cs = 1
  const layers = specs.map(() => null)
  let building = n
  let builtFor = ''
  let mistC = null
  let rebuildTimer = 0
  let job = null

  let sky0 = pageColour()
  // the sky's lower half: the page colour softened toward the haze (so a
  // green page gives a green sky, a cream one stays cream)
  let sky1 = mix(sky0, MEADOW.sky1, 0.45)
  const readSky = () => {
    sky0 = pageColour()
    sky1 = mix(sky0, MEADOW.sky1, 0.45)
  }
  // (the sun and the hills used to follow the pointer and the scroll;
  // they're still now: redrawing the scene every frame was too costly)
  const px = 0
  const py = 0
  const k = 1
  let visible = false
  let dirty = false // needs one redraw (resized)
  let settled = false // the final frame after the reveal is drawn
  let near = false // within a couple of screens: only then paint the hills
  let seenAt = null // when the footer was first seen: the reveal waits on it
  let revealAt = null
  let raf = 0
  let last = 0

  const measure = () => {
    W = Math.max(1, scene.clientWidth)
    H = Math.max(1, hero.offsetHeight)
    const bodyH = Math.max(0, root.offsetHeight - H)
    overlap = Math.round(Math.min(340, Math.max(160, bodyH * 0.6)))
    SH = H + overlap
    scene.style.height = `${SH}px`
    // soft, hazy hills: 1 canvas px per CSS px is plenty (2× on a retina
    // screen is 4× the pixels to fill every frame, for no visible gain)
    cs = 1
    const cw = Math.round(W * cs)
    const ch = Math.round(SH * cs)
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw
      canvas.height = ch
    }
    const sig = `${W}x${H}x${SH}`
    if (sig !== builtFor) {
      // keep drawing the old ridges until the new ones are painted, so a
      // resize never blinks to an empty sky
      window.clearTimeout(rebuildTimer)
      const first = builtFor === ''
      builtFor = sig
      const go = () => {
        building = 0
        job = null
        jobId++
        asked = false
        makeMist()
        wake()
      }
      if (first) go()
      else rebuildTimer = window.setTimeout(go, 140)
    }
  }

  // ridges paint a slice of columns at a time inside a per-frame budget
  const startJob = (i) => {
    const spec = specs[i]
    let minC = Infinity
    for (let x = -MX; x <= W + MX; x += 3) minC = Math.min(minC, crestAt(spec, x, W, H))
    const top = Math.floor(minC - 4)
    // far, hazy ridges carry no fine detail: lower density
    const s = 1
    const w = Math.ceil((W + MX * 2) * s)
    const h = Math.ceil((SH - top) * s)
    const c = document.createElement('canvas')
    const g = h > 0 ? c.getContext('2d') : null
    if (!g) {
      layers[i] = null
      return null
    }
    c.width = w
    c.height = h
    // below the next ridge's lowest crest this one is never seen in detail
    let detailTo = H + overlap * 0.8
    if (i + 1 < n) {
      let maxC = -Infinity
      for (let x = -MX; x <= W + MX; x += 3) maxC = Math.max(maxC, crestAt(specs[i + 1], x, W, H))
      detailTo = Math.min(detailTo, maxC + 70)
    }
    const o = { s, mx: MX, top, W, H, spec, lit: hillC[i][0], shadow: hillC[i][1], haze: hazeC, noise, detailTo }
    return { i, c, g, img: g.createImageData(w, h), o, w, h, col: 0 }
  }

  const work = (budget) => {
    const t0 = performance.now()
    while (building < n && performance.now() - t0 < budget) {
      if (!job) job = startJob(building)
      if (!job) {
        building++
        continue
      }
      const next = Math.min(job.w, job.col + 40)
      paintLayer(job.img.data, job.w, job.h, job.o, job.col, next)
      job.col = next
      if (job.col >= job.w) {
        job.g.putImageData(job.img, 0, 0)
        layers[job.i] = { c: job.c, top: job.o.top, w: job.w / job.o.s, h: job.h / job.o.s }
        job = null
        building++
      }
    }
  }
  const progress = () => (building >= n ? 1 : (building + (job ? job.col / job.w : 0)) / n)

  const ask = () => {
    if (asked) return
    asked = true
    worker.postMessage({ job: jobId, W, H, SH, overlap, seed, hills: MEADOW.hills, haze: hazeC })
  }
  if (worker) {
    worker.onmessage = ({ data }) => {
      if (data.job !== jobId) return // an older size
      const done = () => {
        building++
        wake()
      }
      if (data.empty) {
        layers[data.i] = null
        done()
        return
      }
      const img = new ImageData(new Uint8ClampedArray(data.buf), data.w, data.h)
      createImageBitmap(img).then((bmp) => {
        if (data.job !== jobId) return
        layers[data.i]?.c.close?.()
        layers[data.i] = { c: bmp, top: data.top, w: data.w, h: data.h }
        done()
      })
    }
    worker.onerror = () => {
      // fall back to painting here
      worker = null
      job = null
      wake()
    }
  }

  const makeMist = () => {
    const w = 320
    const h = 64
    const a = mistBand(noise, w, h)
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d')
    if (!g) return
    const img = g.createImageData(w, h)
    for (let i = 0; i < a.length; i++) {
      img.data[i * 4] = hazeC[0]
      img.data[i * 4 + 1] = hazeC[1]
      img.data[i * 4 + 2] = hazeC[2]
      img.data[i * 4 + 3] = a[i] * 255
    }
    g.putImageData(img, 0, 0)
    mistC = c
  }

  const draw = (now) => {
    const dt = revealAt === null ? -1 : now - revealAt
    ctx.setTransform(cs, 0, 0, cs, 0, 0)

    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.8)
    sky.addColorStop(0, css(sky0, 1))
    sky.addColorStop(1, css(sky1, 1))
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, SH)

    // a soft sun
    const ox = W * (0.7 + px * 0.3)
    const oy = H * 0.14 + py * H * 0.08
    const dawn = dt < 0 ? 0 : smooth(0, 1600, dt)
    const R = Math.max(W, H) * 0.62
    const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, R)
    glow.addColorStop(0, css(glowC, 0.85 * dawn))
    glow.addColorStop(0.35, css(glowC, 0.32 * dawn))
    glow.addColorStop(1, css(glowC, 0))
    ctx.fillStyle = glow
    if (dawn > 0) ctx.fillRect(0, 0, W, SH)
    // the top edge stays the page colour, so the page above flows straight in
    const edge = ctx.createLinearGradient(0, 0, 0, H * 0.22)
    edge.addColorStop(0, css(sky0, 1))
    edge.addColorStop(1, css(sky0, 0))
    ctx.fillStyle = edge
    ctx.fillRect(0, 0, W, H * 0.22)

    // a pencil horizon draws out from the centre while the ridges paint,
    // then the hills rise through it and it fades
    if (dt < 1400 && (dt >= 0 || seenAt !== null)) {
      const p = dt >= 0 ? 1 : Math.min(progress(), ease((now - (seenAt || now)) / 900))
      const lw = ease(p) * W * 0.78
      const la = (1 - (dt < 0 ? 0 : smooth(150, 1100, dt))) * 0.42
      if (la > 0 && lw > 0.5) {
        const y = Math.round(H * specs[0].base)
        const lg = ctx.createLinearGradient(W / 2 - lw / 2, 0, W / 2 + lw / 2, 0)
        lg.addColorStop(0, css(inkC, 0))
        lg.addColorStop(0.5, css(inkC, la))
        lg.addColorStop(1, css(inkC, 0))
        ctx.fillStyle = lg
        ctx.fillRect(W / 2 - lw / 2, y, lw, 1)
      }
    }

    const par = reduced ? 0 : 1 - k
    // until the reveal the fog is opaque: no need to composite the hills
    for (let i = 0; i < (dt < 0 ? 0 : n); i++) {
      const L = layers[i]
      if (!L) continue
      const e = ease((dt - 150 - i * 120) / 1700)
      const rise = (1 - e) * H * (0.2 + 0.07 * i)
      const sy = par * (10 + i * 22)
      const lx = -px * (2 + i * 5)
      const ly = -py * (1 + i * 2)
      ctx.drawImage(L.c, -MX + lx, L.top + rise + sy + ly, L.w, L.h)
      if (mist > 0 && mistC && (i === 1 || i === 3) && i + 1 < n) {
        const bw = W * 1.7
        const bh = H * (i === 1 ? 0.26 : 0.2)
        const speed = (i === 1 ? 7 : 11) * drift
        const off = reduced ? 0 : ((now * speed) / 1000) % bw
        const y = H * specs[i + 1].base - bh * 0.62 + rise * 0.6 + sy
        ctx.globalAlpha = mist * (i === 1 ? 0.9 : 0.65) * smooth(900, 2600, dt)
        ctx.drawImage(mistC, -off + lx * 1.4, y, bw, bh)
        ctx.drawImage(mistC, bw - off + lx * 1.4, y, bw, bh)
        ctx.globalAlpha = 1
      }
    }

    // light pooling on the grass under the sun
    if (dawn > 0) {
      ctx.globalCompositeOperation = 'soft-light'
      const pool = ctx.createRadialGradient(ox, H * 0.7, 0, ox, H * 0.7, W * 0.5)
      pool.addColorStop(0, css(glowC, 0.45 * dawn))
      pool.addColorStop(1, css(glowC, 0))
      ctx.fillStyle = pool
      ctx.fillRect(0, 0, W, SH)
      ctx.globalCompositeOperation = 'source-over'
    }

    // the fog everything rises out of
    const fog = dt < 0 ? 1 : 1 - smooth(100, 2100, dt)
    if (fog > 0) {
      const f = ctx.createLinearGradient(0, 0, 0, SH)
      f.addColorStop(0, css(sky0, fog))
      f.addColorStop(1, css(sky1, fog))
      ctx.fillStyle = f
      ctx.fillRect(0, 0, W, SH)
    }

    // the nearest hill melts into the green ground of the footer
    const g = ctx.createLinearGradient(0, H - overlap * 0.05, 0, SH)
    g.addColorStop(0, css(groundC, 0))
    g.addColorStop(0.55, css(groundC, 0.72))
    g.addColorStop(1, css(groundC, 1))
    ctx.fillStyle = g
    ctx.fillRect(0, H - overlap * 0.05, W, SH - H + overlap * 0.05 + 1)
  }

  const tick = (now) => {
    raf = 0
    // the hills paint (a slice a frame) once the footer is getting close,
    // so they're ready when it's reached without slowing the rest of the page
    const busy = building < n
    if (busy) {
      if (!near) return
      if (worker) ask()
      else work(visible ? 10 : 6)
    }
    if (revealAt === null && seenAt !== null && !busy && (reduced || now - seenAt > 150)) {
      revealAt = reduced ? -1e9 : now
      onReveal()
    }
    if (!visible) {
      // (with the worker painting there's nothing to do here until it answers)
      if (busy && !worker) raf = requestAnimationFrame(tick)
      return
    }
    // The scene is drawn only while something is changing: the horizon
    // line while the hills are on their way, then the 3s reveal, then one
    // final frame. After that it's a still picture (redrawn only on resize):
    // nothing is drawn while you scroll or move the pointer.
    const waiting = revealAt === null && seenAt !== null
    const intro = revealAt !== null && now - revealAt < 3000
    // (30 frames a second is plenty for fog lifting off soft hills)
    if (((intro || waiting) && now - last > 32) || dirty) {
      readSky()
      draw(now)
      last = now
      dirty = false
    } else if (revealAt !== null && !settled) {
      readSky()
      draw(now)
      settled = true
    }
    if (intro || waiting || (busy && !worker) || (revealAt !== null && !settled)) raf = requestAnimationFrame(tick)
  }

  const wake = () => {
    if (!raf && (visible || (near && building < n))) raf = requestAnimationFrame(tick)
  }

  measure()
  draw(performance.now())

  const ro = new ResizeObserver(() => {
    measure()
    dirty = true
    wake()
  })
  ro.observe(root)
  ro.observe(hero)
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e) return
      visible = e.isIntersecting
      // the reveal starts as soon as the footer's top comes on screen
      if (e.isIntersecting && seenAt === null) seenAt = performance.now()
      if (visible) wake()
    },
    { threshold: [0, 0.12, 0.3] },
  )
  io.observe(root)
  const nearIo = new IntersectionObserver(
    ([e]) => {
      near = !!e?.isIntersecting
      if (near) wake()
    },
    { rootMargin: '150% 0px' },
  )
  nearIo.observe(root)

  // the page colour (--night) fades between sections; when it changes,
  // repaint the sky to match (only while the footer's on screen — else
  // once it comes back)
  let lastNight = document.documentElement.style.getPropertyValue('--night')
  const mo = new MutationObserver(() => {
    const v = document.documentElement.style.getPropertyValue('--night')
    if (v === lastNight) return
    lastNight = v
    dirty = true
    if (visible) wake()
  })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })

  return () => {
    cancelAnimationFrame(raf)
    window.clearTimeout(rebuildTimer)
    ro.disconnect()
    io.disconnect()
    nearIo.disconnect()
    mo.disconnect()
    worker?.terminate()
  }
}
