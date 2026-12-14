import data from './city.json'

// The mapped western frontage diverges from the track visible in the panoramas.
// Keep the raw polygons intact and adjust the pavement and building together.
// Use matching coordinates so reordered source polygons never shift other blocks.
const shifts = new Map(
  [
    [-13.46, -3.46],
    [-57.37, 162.57],
    [-14.63, -4.95],
    [-58.42, 160.71],
    [-5, -1.28],
    [16.88, -87.2],
    [-6.08, -3.11],
    [15.43, -87.59],
  ].map(([x, z]) => [
    x + ',' + z,
    [
      x + (x === -5 || x === -6.08 || x > 0 ? -3.26 : 4.75),
      z + (x === -5 || x === -6.08 || x > 0 ? -0.87 : 1.26),
    ],
  ]),
)
export default {
  ...data,
  blocks: data.blocks.map(([type, ...rings]) => [
    type,
    ...rings.map((ring) => ring.map((v) => shifts.get(v.join(',')) || v)),
  ]),
}
