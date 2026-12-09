/*
 * Paints the footer's hills off the main thread (meadow.js asks for a set
 * of ridges; each comes back as RGBA pixels, transferred, not copied), so
 * the page keeps scrolling smoothly while they're painted.
 */
import { MEADOW_MX, crestAt, layerSpec, noiseTable, paintLayer } from './meadowPaint.js'

const hex = (c) => {
  const v = parseInt(c.slice(1), 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}

self.onmessage = ({ data }) => {
  const { job, W, H, SH, overlap, seed, hills, haze } = data
  const n = hills.length
  const noise = noiseTable(seed)
  const specs = hills.map((_, i) => layerSpec(i, n, seed))
  const MX = MEADOW_MX
  for (let i = 0; i < n; i++) {
    const spec = specs[i]
    let minC = Infinity
    for (let x = -MX; x <= W + MX; x += 3) minC = Math.min(minC, crestAt(spec, x, W, H))
    const top = Math.floor(minC - 4)
    const w = Math.ceil(W + MX * 2)
    const h = Math.ceil(SH - top)
    if (h <= 0) {
      self.postMessage({ job, i, empty: true })
      continue
    }
    // below the next ridge's lowest crest this one is never seen in detail
    let detailTo = H + overlap * 0.8
    if (i + 1 < n) {
      let maxC = -Infinity
      for (let x = -MX; x <= W + MX; x += 3) maxC = Math.max(maxC, crestAt(specs[i + 1], x, W, H))
      detailTo = Math.min(detailTo, maxC + 70)
    }
    const px = new Uint8ClampedArray(w * h * 4)
    paintLayer(px, w, h, { s: 1, mx: MX, top, W, H, spec, lit: hex(hills[i][0]), shadow: hex(hills[i][1]), haze, noise, detailTo })
    self.postMessage({ job, i, top, w, h, buf: px.buffer }, [px.buffer])
  }
}
