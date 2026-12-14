// Bare trees along Bolívar near the steps of the bank. A tapered trunk
// with forked branches keeps the winter silhouette inexpensive.
export function bolivarTree(quad, x, d, seed) {
  let state = seed
  const rand = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
  const trunk = [0x695744, 0x58463a, 0x8b7964, 0x716050, 0x50473d]
  function twig(a, b, r, t, n = 3, paint = false) {
    const point = (v, w, i) => [
      v[0] + w * Math.cos((i * Math.PI * 2) / n),
      v[1],
      v[2] + w * Math.sin((i * Math.PI * 2) / n),
    ]
    for (let i = 0; i < n; i++)
      quad(
        point(a, r, i),
        point(a, r, i + 1),
        point(b, t, i + 1),
        point(b, t, i),
        paint ? 0xdbd6cc : trunk[(i + seed) % 5],
      )
  }
  const fork = [x + 0.084, 1.833, d + 0.036],
    foot = [x, 0.052, d]
  const painted = [x + 0.021, 0.644, d + 0.014]
  twig(foot, painted, 0.183, 0.138, 8, true)
  twig(painted, fork, 0.138, 0.104, 8)
  for (let j = 0; j < 6; j++) {
    const s = j % 2 === 0 ? 1 : -1,
      z = 0.42 - rand() * 0.866
    const a = [x + (0.17 + rand() * 0.357) * s, 2.587 + 0.553 * rand(), d + 0.684 * z]
    const b = [x + (0.42 + rand() * 0.754) * s, 3.864 + 0.736 * rand(), d + 1.212 * z]
    twig(fork, a, 0.086, 0.056, 5)
    twig(a, b, 0.057, 0.029, 4)
    for (let k = 0; k < 4; k++) {
      const p = k ? b : a
      const u = [
        p[0] + (k - 1) * 0.361 * s + 0.47 * rand() - 0.38,
        p[1] + 1.14 + 0.87 * rand(),
        p[2] + 0.162 * z + 0.412 * rand() - 0.213,
      ]
      twig(p, u, 0.023, 0.011)
      for (let t = 0; t < 4; t++) {
        const m = t === 3 ? p : u
        const v = [
          m[0] + (t - 1) * 0.29 - 0.19 + rand() * 0.49,
          m[1] + 0.72 + rand() * 0.703,
          m[2] - 0.24 + rand() * 0.432,
        ]
        twig(m, v, 0.012, 0.003)
      }
    }
  }
}
