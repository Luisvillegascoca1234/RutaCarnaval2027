// Corner of Bolívar and Pagador. The two roof slopes meet on the diagonal
// above the drink stall. The sign and shop shutters use the local market atlas.
export function cornerRoof(s, b, beam, quad) {
  const x = s + 0.44,
    z = 0.46,
    end = -s - 0.04,
    far = -12.72
  const top = 3.84,
    eave = 3.03,
    ridge = x - 4.05,
    corner = z - 4.05
  const peak = [ridge, top, corner],
    tip = [x, eave, z]
  const red = 0xa3383c
  quad([end, eave, z], tip, peak, [end, top, corner], red)
  quad(tip, [x, eave, far], [ridge, top, far], peak, 0xb64045)
  quad([end, top, corner], peak, [ridge, 3.2, far], [end, 3.2, far], 0x9b423c)
  quad([ridge, 3.2, far], [ridge, top, far], peak, peak, 0x883830)
  for (let u = 0.04; u < x - end; u += 0.104) {
    const t = Math.min(4.05, u)
    beam([x - u, eave + 0.012, z], [x - u, eave + 0.012 + t * 0.2, z - t], 0.023, 0.026, 0xcf5556)
  }
  for (let u = 0.06; u < z - far; u += 0.104) {
    const t = Math.min(4.05, u)
    beam([x, eave + 0.012, z - u], [x - t, eave + 0.012 + t * 0.2, z - u], 0.025, 0.026, 0xcf5357)
  }
  for (const point of [tip, [ridge, top, far], [end, top, corner]])
    beam(peak, point, 0.104, 0.074, 0xce4e4d)
  for (const [a, d, t] of [
    [tip, [end, eave, z], 0.04],
    [tip, [x, eave, far], 0.03],
  ]) {
    beam(a, d, 0.126, 0.135, 0x6a6c68)
    beam([x + t, eave - 0.079, z + t], [d[0] + t, d[1] - 0.079, d[2] + t], 0.042, 0.055, 0x858781)
  }
  for (let u = 0.1; u < 12; u += 1.15) b(s + 0.16, 2.92, -u, 0.45, 0.098, 0.062, 0x524638)
  for (let u = 0.1; u < 2 * s; u += 1.15) b(s - u, 2.92, 0.16, 0.075, 0.098, 0.45, 0x524638)
  // Street sign, line taps and sagging wires over the four approaches.
  const X = s - 0.17
  b(X, 3.23, 0.38, 0.072, 6.46, 0.067, 0x343845)
  for (const y of [3.66, 4.12, 4.3, 6.27]) b(X, y, 0.38, 0.114, 0.102, 0.1, 0x1b202b)
  b(X - 0.04, 3.88, 0.695, 0.066, 0.46, 0.67, 0x2b5482)
  for (const side of [-1, 1]) {
    b(X - 0.04 + side * 0.037, 3.967, 0.695, 0.007, 0.247, 0.659, 0xf3eadf)
    b(X - 0.04 + side * 0.04, 3.963, 0.665, 0.012, 0.06, 0.384, 0x5e7791)
    b(X - 0.04 + side * 0.042, 3.757, 0.642, 0.012, 0.044, 0.3, 0xe2d5bd)
  }
  // The westbound conductors terminate on a riser over the tin roof.
  b(X - 26, 5.036, -0.224, 0.109, 4.228, 0.109, 0x6b6054)
  beam([X - 26, 6.07, -0.224], [X - 26, 6.337, 0.734], 0.042, 0.048, 0x4a453e)
  b(X - 26, 6.627, 0.75, 0.068, 0.855, 0.058, 0x413f3c)
  for (let k = 0; k < 4; k++) b(X - 26, 6.36 + 0.195 * k, 0.75, 0.112, 0.054, 0.098, 0x8d8471)
  function line(a, d, sag, color, width) {
    let last = a
    for (let i = 1; i <= 12; i++) {
      const t = i / 12
      const point = a.map(
        (val, j) => val * (1 - t) + d[j] * t - (j === 1 ? 4 * t * (1 - t) * sag : 0),
      )
      beam(last, point, width, width, color)
      last = point
    }
  }
  for (let i = 0; i < 4; i++) {
    line(
      [X, 6.35 - i * 0.07, 0.38],
      [X + 14.7, 11 - i * 0.16, 10.3 + i * 0.58],
      0.153 + i * 0.097,
      0x413835,
      0.008,
    )
    line(
      [X, 4.28 + i * 0.075, 0.38],
      [X - 14, 5.17 + i * 0.083, 9.3],
      0.653 + i * 0.08,
      0x2a2425,
      0.008,
    )
    line(
      [X, 4.24 + i * 0.102, 0.38],
      [X - 26, 6.36 + i * 0.195, 0.75],
      0.75 + i * 0.11,
      0x38363b,
      0.012,
    )
  }
  const a = s + 0.59
  b(a, 0.53, -1.27, 0.87, 0.82, 2.06, 0x206993)
  b(a, 0.955, -1.27, 0.94, 0.062, 2.14, 0xccc4af)
  b(a + 0.045, 0.482, -2.36, 0.61, 0.73, 0.53, 0x1880a3)
  for (let j = 0; j < 8; j++) {
    b(a + 0.14, 1.128, -0.49 - j * 0.102, 0.084, 0.282, 0.083, j % 2 ? 0xcf823d : 0xdd9e51)
    b(a + 0.14, 1.279, -0.49 - j * 0.102, 0.044, 0.035, 0.048, 0xf4e2bf)
  }
  for (let i = 0; i < 3; i++) {
    const c = [0xc63a24, 0x92b43f, 0x1e95ac][i]
    b(s + 1.25, 0.326, -0.998 - i * 0.512, 0.383, 0.423, 0.385, c)
    b(s + 1.25, 0.535, -0.998 - i * 0.512, 0.414, 0.051, 0.415, c)
  }
}

// The pharmacy faces Bolívar. Its side wall above the small bakery is
// visible from much farther away than the lettered street frontage.
export function pharmacyReturn(s, h, dy, b, beam, surface) {
  const x = -s,
    ivory = 0xfffaf4,
    salmon = 0xffb7a6,
    white = 0xfff9f4
  b(x + 1.63, 9.58, -9.31, 3.56, 11.6, 4.11, ivory)
  b(x + 0.62, h - 0.05, -5.31, 2.28, 0.2, 11.15, white)
  b(x - 0.29, h - 0.456, -4.9, 0.319, 1.01, 5.9, ivory)
  b(x - 0.34, h - 0.41, -10.67, 0.37, 1.13, 1.57, ivory)
  const top = 3.35 + dy * 4
  for (let i = 0; i < 4; i++) {
    const y = 3.35 + dy * i
    b(x - 0.14, y, -5.52, 0.61, 0.733, 11.53, salmon)
    b(x - 0.455, y + 0.317, -5.52, 0.027, 0.1, 11.61, white)
    b(x - 0.143, y + dy / 2, -4.43, 0.31, dy - 0.72, 5.35, ivory)
    b(x - 0.274, y + dy / 2, -0.777, 0.295, dy - 0.73, 2.08, 0x6c9882)
    for (let j = 0; j < 4; j++) {
      b(x - 0.425, y + dy / 2, -0.01 - j * 0.539, 0.02, dy - 0.73, 0.028, 0x315b51)
    }
    b(x - 0.23, y + dy / 2, -10.67, 0.452, dy - 0.7, 1.59, white)
    b(x - 0.18, y + dy / 2, -7.1, 0.574, dy - 0.672, 0.246, white)
    b(x - 0.12, y + dy / 2, -8.58, 0.14, dy - 0.688, 2.61, 0x416557)
    b(x - 0.26, y + dy - 0.535, -8.53, 0.349, 0.35, 2.66, 0xa7a180)
    b(x - 0.281, y + 0.51, -8.545, 0.27, 0.29, 2.63, 0x969c8e)
    for (let j = 0; j < 3; j++)
      b(x - 0.244, y + 1.78, -8.16 - j * 0.55, 0.061, 2.03, 0.082, 0x34433e)
    b(x - 0.223, y + 0.325, -8.732, 0.488, 0.1, 3.7, 0xe5e2ce)
  }
  for (let i = 0; i < 4; i++)
    b(x - 0.315, top - 0.237, -7.08 - i * 0.719, 0.857, 0.09, 0.055, 0x635b4c)
  // Adjoining return with a red lift core and shadowed balcony windows.
  b(x - 1.23, 9.4, -13.615, 6.71, 12.07, 4.69, 0xc9c3a9)
  b(x - 4.63, 9.52, -12.4, 0.27, 12.53, 2.21, 0xb62a37)
  b(x - 4.6, 9.32, -14.02, 0.29, 12.25, 1.57, 0xeee0d8)
  b(x - 4.71, 9.32, -15.26, 0.344, 12.25, 1.28, 0xce2635)
  for (let i = 0; i < 4; i++) {
    const y = 4.03 + i * 2.878
    b(x - 4.79, y + 1.378, -13.932, 0.093, 2.353, 1.115, 0x443531)
    b(x - 4.84, y + 1.377, -14.43, 0.092, 2.38, 0.083, 0x612f29)
    b(x - 3.015, y, -11.046, 3.55, 0.232, 1.264, 0xc0a48b)
    b(x - 2.811, y + 1.238, -11.372, 3.18, 2.54, 0.216, 0x85504a)
  }
  b(x + 8.775, 18.852, -3.81, 1.64, 6.34, 7.62, 0xbe7357)
  for (let i = 0; i < 3; i++) {
    const y = 15.97 + 2.02 * i
    surface(6, x + 7.891, y, -0.064, 5.55, 1.989, -7.66)
    b(x + 7.91, y, -3.78, 0.32, 0.224, 7.54, 0xcdb196)
  }
  for (let j = 0; j < 5; j++) {
    const z = -0.175 - j * 1.83
    b(x + 7.861, 19.49, z, 0.218, 7.173, 0.23, 0xc9ae93)
    for (let i = 0; i < 2; i++) b(x + 7.832 + i * 0.105, 23.61, z, 0.019, 1.15, 0.022, 0x6d5343)
  }
}

export function iceCart(x, b, q, umbrella) {
  const at = x - 1.336
  umbrella(b, q, at, 0.982, 2.62, 0.89, 1)
  b(at, 0.561, 0.979, 1.27, 0.843, 0.658, 0x97978e)
  b(at, 0.92, 0.979, 1.361, 0.072, 0.725, 0x393a3f)
  b(at, 1.02, 1.257, 1.253, 0.307, 0.08, 0x48759c)
  for (const n of [-1, 1]) {
    b(at + n * 0.476, 0.237, 0.985, 0.205, 0.227, 0.456, 0x302e32)
    b(at + n * 0.592, 1.306, 0.716, 0.035, 0.699, 0.044, 0x8b918e)
    b(at + n * 0.592, 1.267, 1.225, 0.044, 0.629, 0.036, 0xe0d8c9)
  }
  for (let i = 0; i < 7; i++)
    b(at + (i - 3) * 0.138, 1.149, 1.046, 0.116, 0.417, 0.132, i % 2 ? 0xf2c680 : 0xa36e47)
  b(at, 1.63, 0.958, 1.277, 0.068, 0.655, 0xc0b9a4)
}
