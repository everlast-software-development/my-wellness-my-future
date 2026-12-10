import { ScrollTrigger, gsap } from './core.js'

/*
 * The growing vine (home page).
 *
 * One long ivy that runs the whole length of the page: it starts at the
 * top and winds down through the side margins, crossing behind the
 * sections now and then. It's drawn once, fully grown, and its layer
 * fades in as you scroll down (from faint at the top to full near the
 * end). Only the layer's opacity changes, which the compositor does
 * without redrawing anything. (It used to grow with the scroll, redrawing
 * a page-tall drawing every frame: the main cause of scroll lag.)
 *
 * Drawn in black at low opacity (one layer opacity, so overlaps don't
 * darken), in page coordinates, so it scrolls with the page. The shape is
 * generated with a seeded random, so it's the same every visit, and rebuilt
 * when the page's size changes.
 * Desktop only (phones have no margins to wind through); with reduced
 * motion it's simply there, fully grown.
 */

const NS = 'http://www.w3.org/2000/svg'
const SEED = 23

const n = (v) => Math.round(v * 10) / 10

function svg(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag)
  for (const k in attrs) node.setAttribute(k, attrs[k])
  parent?.appendChild(node)
  return node
}

// small seeded random generator (mulberry32)
function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// a smooth line through the points (Catmull-Rom → cubic Béziers); with a
// range, just the stretch from point a to point b (same curve)
function smooth(pts, a = 0, b = pts.length - 1) {
  let d = `M${n(pts[a].x)} ${n(pts[a].y)}`
  for (let i = a; i < b; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    d +=
      ` C${n(p1.x + (p2.x - p0.x) / 6)} ${n(p1.y + (p2.y - p0.y) / 6)}` +
      ` ${n(p2.x - (p3.x - p1.x) / 6)} ${n(p2.y - (p3.y - p1.y) / 6)} ${n(p2.x)} ${n(p2.y)}`
  }
  return d
}

// an ivy leaf along +x (rounded lobes at the base, pointed tip), base at 0,0
const leafPath = (s) =>
  `M0 0 C${n(s * 0.1)} ${n(-s * 0.14)} ${n(-s * 0.02)} ${n(-s * 0.46)} ${n(s * 0.3)} ${n(-s * 0.44)} ` +
  `C${n(s * 0.58)} ${n(-s * 0.42)} ${n(s * 0.74)} ${n(-s * 0.14)} ${n(s)} 0 ` +
  `C${n(s * 0.74)} ${n(s * 0.14)} ${n(s * 0.58)} ${n(s * 0.42)} ${n(s * 0.3)} ${n(s * 0.44)} ` +
  `C${n(-s * 0.02)} ${n(s * 0.46)} ${n(s * 0.1)} ${n(s * 0.14)} 0 0Z`

const deg = (v) => (Math.atan2(v.y, v.x) * 180) / Math.PI
const unit = (v) => {
  const l = Math.hypot(v.x, v.y) || 1
  return { x: v.x / l, y: v.y / l }
}

// the page's stem: down the margins from `top`, crossing over now and then,
// then near `end` (the FAQ's foot) it flattens out and runs off the left
// edge sideways (not down)
function pagePoints(W, top, end, rand) {
  const gutter = () => Math.max(26, W * (0.03 + rand() * 0.03))
  const pts = [{ x: W * 0.95, y: top }]
  let side = 1 // starts on the right
  let y = top
  let stay = 2
  while (y < end - 900) {
    y += 260 + rand() * 180
    if (stay-- <= 0) {
      // cross the page: a long, lazy diagonal through the middle
      side *= -1
      stay = 2 + Math.floor(rand() * 2)
      pts.push({ x: W * (0.5 + (rand() - 0.5) * 0.3), y: y + 120 })
      y += 520 + rand() * 200
    }
    const x = side < 0 ? gutter() : W - gutter()
    pts.push({ x: x + (rand() - 0.5) * 30, y })
  }
  // the ending: always inside the FAQ (the vine is clipped at its foot), so
  // drop any bends that ran too low, and a last bend on the left (turning
  // back from there makes a U); then one sweep from the right/middle that
  // flattens out and runs off the left edge sideways
  const exit = end - 110
  while (pts.length > 1 && pts[pts.length - 1].y > exit - 460) pts.pop()
  if (pts.length > 1 && pts[pts.length - 1].x < W * 0.5) pts.pop()
  pts.push({ x: W * 0.45, y: exit - 40 }, { x: W * 0.15, y: exit }, { x: -260, y: exit - 5 })
  return pts
}

/** builds a vine along the points, in a W × H drawing */
function build(root, W, H, pts, seed) {
  const rand = random(seed)
  root.replaceChildren()
  root.style.height = `${H}px`
  const el = svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H }, root)

  // what's painted is the stem in short pieces: as it grows only the piece
  // at its tip changes, so only that small area is repainted (one page-tall
  // path would repaint the whole page every frame)
  const pieces = (points, per, cls) => {
    const out = []
    let off = 0
    for (let a = 0; a < points.length - 1; a += per) {
      const b = Math.min(points.length - 1, a + per)
      const p = svg('path', { d: smooth(points, a, b), class: cls }, el)
      const len = p.getTotalLength()
      p.style.strokeDasharray = `${len + 2}`
      out.push({ el: p, L: len, off, shown: -1 })
      off += len
    }
    return { segs: out, L: off }
  }
  const stems = pieces(pts, 1, 'vine__stem')
  const L = stems.L

  /*
   * A point at length `l` along the stem, measured on the short piece that
   * holds it. (This used to measure one hidden page-long path: every
   * getPointAtLength on it walks the path from its start, and the build
   * makes thousands of them — ~0.9s, during which the hero couldn't move.)
   */
  const segs = stems.segs
  const pointAt = (l) => {
    l = Math.max(0, Math.min(L, l))
    let lo = 0
    let hi = segs.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (segs[mid].off <= l) lo = mid
      else hi = mid - 1
    }
    const seg = segs[lo]
    return seg.el.getPointAtLength(Math.min(seg.L, l - seg.off))
  }

  // length ↔ height along the stem (sampled; the stem only goes down)
  const STEP = 8
  const ys = []
  for (let l = 0, top = -Infinity; l <= L + STEP; l += STEP) {
    top = Math.max(top, pointAt(l).y)
    ys.push(top)
  }
  const lenAt = (yy) => {
    let lo = 0
    let hi = ys.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (ys[mid] < yy) lo = mid + 1
      else hi = mid
    }
    return Math.min(lo * STEP, L)
  }
  const yAt = (l) => ys[Math.min(ys.length - 1, Math.max(0, Math.round(l / STEP)))]

  // a thinner stem twining round the main one
  const twinPts = []
  for (let l = 0; l <= L; l += 26) {
    const p = pointAt(l)
    const q = pointAt(l + 1)
    const t = unit({ x: q.x - p.x, y: q.y - p.y })
    const o = Math.sin(l / 64) * 7
    twinPts.push({ x: p.x - t.y * o, y: p.y + t.x * o })
  }
  const twins = pieces(twinPts, 16, 'vine__twin')

  // ---- what grows off it ----
  const parts = [] // { y, el } — shown (class is-on) once the stem passes y

  const draw = (d, cls, yy, delay = 0) => {
    const p = svg('path', { d, class: `vine__draw ${cls}` }, el)
    p.style.setProperty('--l', Math.ceil(p.getTotalLength()) + 1)
    if (delay) p.style.transitionDelay = `${delay}s`
    parts.push({ y: yy, el: p })
    return p
  }
  const bloom = (x, yy, angle, make, delay = 0) => {
    const g = svg('g', { transform: `translate(${n(x)} ${n(yy)}) rotate(${n(angle)})` }, el)
    const inner = svg('g', { class: 'vine__bloom' }, g)
    if (delay) inner.style.transitionDelay = `${delay}s`
    make(inner)
    parts.push({ y: yy, el: g })
    return g
  }
  const leaf = (s) => (g) => {
    svg('path', { d: leafPath(s), class: 'vine__leaf' }, g)
    svg('path', { d: `M${n(s * 0.12)} 0 Q${n(s * 0.5)} ${n(-s * 0.03)} ${n(s * 0.84)} 0`, class: 'vine__vein' }, g)
  }
  const flower = (r) => (g) => {
    for (let k = 0; k < 5; k++) {
      svg('ellipse', { cx: n(r * 0.62), cy: 0, rx: n(r * 0.52), ry: n(r * 0.42), transform: `rotate(${k * 72})`, class: 'vine__leaf' }, g)
    }
    svg('circle', { r: n(r * 0.2), class: 'vine__eye' }, g)
  }

  // a spiral curl from (x, y) towards dir, winding over
  const curlPath = (P, dir, R, turn) => {
    const S = { x: P.x + dir.x * R * 1.4, y: P.y + dir.y * R * 1.4 }
    const C = { x: S.x - turn * dir.y * R, y: S.y + turn * dir.x * R }
    const a0 = Math.atan2(S.y - C.y, S.x - C.x)
    const out = [P, S]
    for (let i = 1; i <= 28; i++) {
      const t = i / 28
      const a = a0 + turn * t * Math.PI * 3.2
      const r = R * (1 - t * 0.8)
      out.push({ x: C.x + Math.cos(a) * r, y: C.y + Math.sin(a) * r })
    }
    return smooth(out)
  }

  let s = 1
  for (let l = 60, i = 0; l < L - 30; l += 58 + rand() * 30, i++, s *= -1) {
    const P = pointAt(l)
    const Q = pointAt(l + 2)
    const t = unit({ x: Q.x - P.x, y: Q.y - P.y }) // growing direction
    const nrm = { x: -t.y * s, y: t.x * s } // this node's side
    // keep shoots on the page
    const outward = P.x + nrm.x * 60 < 0 || P.x + nrm.x * 60 > W ? -1 : 1
    const dir = unit({ x: nrm.x * outward + t.x * 0.45, y: nrm.y * outward + t.y * 0.45 })

    if (i % 6 === 4) {
      // a side shoot: arcs out, with leaves along it and a curl or flower at its end
      const len = 90 + rand() * 80
      const bend = (rand() > 0.5 ? 1 : -1) * 0.6
      const pts2 = [P]
      for (let k = 1; k <= 5; k++) {
        const u = k / 5
        const a = Math.atan2(dir.y, dir.x) + bend * u * u
        const prev = pts2[k - 1]
        pts2.push({ x: prev.x + Math.cos(a) * (len / 5), y: prev.y + Math.sin(a) * (len / 5) + u * 6 })
      }
      draw(smooth(pts2), 'vine__shoot', P.y)
      for (let k = 1; k <= 4; k++) {
        const A = pts2[k]
        const B = pts2[k + 1]
        const tt = unit({ x: B.x - A.x, y: B.y - A.y })
        const side2 = k % 2 ? 1 : -1
        const ld = unit({ x: -tt.y * side2 + tt.x * 0.6, y: tt.x * side2 + tt.y * 0.6 })
        bloom(A.x, A.y, deg(ld), leaf(15 + rand() * 9), 0.12 * k)
      }
      const E = pts2[5]
      const tEnd = unit({ x: E.x - pts2[4].x, y: E.y - pts2[4].y })
      if (rand() > 0.45) bloom(E.x, E.y, rand() * 72, flower(11 + rand() * 4), 0.7)
      else draw(curlPath(E, tEnd, 9 + rand() * 4, bend > 0 ? 1 : -1), 'vine__tendril', P.y, 0.55)
      continue
    }

    if (i % 9 === 7) {
      draw(curlPath(P, dir, 8 + rand() * 5, s), 'vine__tendril', P.y)
      continue
    }

    // a leaf on a short stalk
    const stalk = 8 + rand() * 8
    const B = { x: P.x + dir.x * stalk, y: P.y + dir.y * stalk }
    draw(`M${n(P.x)} ${n(P.y)} L${n(B.x)} ${n(B.y)}`, 'vine__shoot', P.y)
    bloom(B.x, B.y, deg(dir) + (rand() - 0.5) * 30, leaf(24 + rand() * 16), 0.1)
    if (i % 4 === 1) bloom(B.x, B.y, deg(dir) - 50 * s, leaf(14 + rand() * 6), 0.25)
  }

  // sort everything into horizontal bands, so the bands far from the screen
  // can be switched off (display: none): otherwise the browser re-processes
  // all ~1,600 elements of the page-tall drawing on every frame
  const bands = []
  const byY = new Map()
  for (const p of parts) byY.set(p.el, p.y)
  for (const s of [...stems.segs, ...twins.segs]) byY.set(s.el, s.el.getPointAtLength(0).y)
  for (const child of [...el.children]) {
    const i = Math.max(0, Math.floor((byY.get(child) ?? 0) / BAND))
    bands[i] ||= svg('g', {}, el)
    bands[i].appendChild(child)
  }

  parts.sort((a, b) => a.y - b.y)
  return { stems, twins, L, lenAt, yAt, parts, bands }
}

const BAND = 900 // px of page per band (see build)

/** a vine in `root` that grows to a length and never un-grows */
function grower(root, still) {
  let v = null
  let shown = 0 // parts shown so far (sorted by y)
  const grow = { len: 0 } // drawn length of the stem (eased)
  let target = 0
  let tween = null

  // show `len` of a stem made of pieces, touching only pieces that change
  const reveal = ({ segs }, len) => {
    for (const s of segs) {
      const shown = Math.round(Math.max(0, Math.min(s.L, len - s.off)))
      if (shown === s.shown) continue
      s.shown = shown
      s.el.style.strokeDashoffset = s.L - shown
      s.el.style.visibility = shown > 0 ? 'visible' : 'hidden'
    }
  }

  const paint = () => {
    reveal(v.stems, (grow.len * v.stems.L) / v.L)
    reveal(v.twins, (grow.len * v.twins.L) / v.L)
    const tipY = v.yAt(grow.len)
    while (shown < v.parts.length && v.parts[shown].y <= tipY) v.parts[shown++].el.classList.add('is-on')
  }

  return {
    get v() {
      return v
    },
    // (re)build, keeping how far it has grown
    make(W, H, pts, seed) {
      v = { ...build(root, W, H, pts, seed), W, H }
      shown = 0
      grow.len = still ? v.L : Math.min(grow.len, v.L)
      target = grow.len
      paint()
    },
    // ease towards a longer length: it keeps growing a moment after you stop
    to(len, opts) {
      if (still || len <= target) return
      target = Math.min(len, v.L)
      tween?.kill()
      tween = gsap.to(grow, { len: target, duration: 1.6, ease: 'power2.out', onUpdate: paint, ...opts })
    },
    // only the bands around the screen are on (things reach down from where
    // they start by up to ~700px, hence the wide margin above)
    cull(top, bottom) {
      v?.bands.forEach((g, i) => {
        const on = (i + 1) * BAND > top - 1000 && i * BAND < bottom + 400
        if (on !== (g.dataset.on !== '0')) {
          g.dataset.on = on ? '1' : '0'
          g.style.display = on ? '' : 'none'
        }
      })
    },
    kill() {
      tween?.kill()
      root.remove()
    },
  }
}

export function vineMotion() {
  const hero = document.querySelector('#home')
  if (!hero) return null
  const mm = gsap.matchMedia()

  mm.add('(min-width: 900px)', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // always fully grown (see above): drawn once, never redrawn on scroll
    const still = true
    const html = document.documentElement
    const navy = html.style.background
    html.style.background = 'rgb(var(--night))'
    html.classList.add('has-vine')

    const layer = (cls) => {
      const d = document.createElement('div')
      d.className = cls
      d.setAttribute('aria-hidden', 'true')
      return d
    }

    // it runs down the page, under everything
    const pageRoot = layer('vine')
    document.body.appendChild(pageRoot)
    const page = grower(pageRoot, still)

    let size = ''
    const make = () => {
      const W = html.clientWidth
      const H = html.scrollHeight
      const vh = window.innerHeight
      if (size === `${W}x${H}x${vh}`) return
      size = `${W}x${H}x${vh}`
      // it starts at the top of the services section, on the right
      const start = (document.querySelector('#services')?.getBoundingClientRect().top ?? vh) + window.scrollY
      const faq = document.querySelector('#faq')
      const end = faq ? faq.getBoundingClientRect().bottom + window.scrollY : H
      page.make(W, H, pagePoints(W, start, end, random(SEED)), SEED)
      page.cull(window.scrollY, window.scrollY + vh)
    }
    make()

    const cull = () => page.cull(window.scrollY, window.scrollY + window.innerHeight)
    cull()
    const triggers = [ScrollTrigger.create({ start: 0, end: 'max', onUpdate: cull, onRefresh: cull })]
    // the layer fades in with the scroll: faint at the top, full by the end
    // (its resting opacity is in motion.css). Reduced motion: just there.
    let fade = null
    if (!reduced) {
      fade = gsap.fromTo(pageRoot, { opacity: 0.035 }, { opacity: 0.14, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
    }

    const onRefresh = () => make()
    ScrollTrigger.addEventListener('refresh', onRefresh)

    return () => {
      triggers.forEach((t) => t.kill())
      fade?.scrollTrigger?.kill()
      fade?.kill()
      ScrollTrigger.removeEventListener('refresh', onRefresh)
      page.kill()
      html.classList.remove('has-vine')
      html.style.background = navy
    }
  })

  return mm
}
