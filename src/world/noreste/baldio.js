// Terreno baldío detrás de las Aldeas SOS: tierra clara con tolares, un galpón
// largo y el borde de una losa de hormigón. No hay panorámicas a menos de 200 m;
// la planta y las matas se midieron sobre el satélite y las alturas son estimadas.
const { sin, cos } = Math
const lados = [-1, 1]

// Matas por tamaño: radio, altura y posiciones. Cada una ocupa cuatro signos en
// base 64, dos por coordenada, en medios metros desde (326, -372).
const cifras = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_'
const matas = [
  [2.4, 1.5, '120m1c0o1k0q1s0s1B0v1J0x1U0C200J280J2q0M2g0P2m0U2y0U2u142e1A1i1E1M1K1O1S0I2b0G2j0Z2k0B2Q202Q'],
  [1.6, 1.2, '0W0i220A1q0C2j0H1Y112a122u1k1A1p1e1r1g1w171y1n1y1R1-1-220M2o0B2q0S2q0o2y282E252J0k2M162S1j2T1q33'],
  [1.1, 0.85, '1g0v160y1j0y1v0A2a0B1y0C2g0C1F0D2C0M1F0S2b0U1M0-2r0-220_1S102n1025141Y1628182k180G1c261d291i2i1j1i1m2s1p1j1q1t1q1s1w291w1c1B1p1C0Y1E201G2a1G2m1J1T1K0w' +
    '1M1W1O2i1O291P0L1W0O1-0U1-1M1-1W1-0E240M240W261W261B280S2b0B2c1M2c0W2e0M2g1B2g262h0G2q1K2s0R2w1_2w0U2z1A2C0m2D0l2G1c2I1k2K1C2K182L1W2P1e2V1V2V1C2W1K2W' +
    '1-2X172Y122Z1B341E371O371I3a'],
  [0.7, 0.55, '0-0g180k0Y0m1y0q1G0s120u1P0u1o0w1S0w1V0w1c0y1Y0y1m0A1E0A110B1-0C1N0D1C0E1I0E1K0E2m0E2o0E1P0G2e0G2w0G1Q0I1W0I2u0I2x0I2A0I2C0I2E0I2e0J1K0L2w0N1L0O240O0Q' +
    '0P1C0Q2E0Q1B0S1M0S160U1C0U280U1L0V1S0V1F0X1d0Y1C0Y200Y2C0Y1I0-2A0-1f0_2j101V141g181s181u181J182o181M1a2u1a2y1a1z1c1b1d2u1d1B1e1c1g1D1g2u1g2w1g0C1h1F1h' +
    '2e1h1I1i231j2o1j1I1k1b1l1A1l1C1m2b1m0B1o1p1o1K1o1X1o1-1p0A1q191r0A1s1w1s1J1s1n1t2d1v2t1v121w1H1x2k1y0G1A0K1A281A2k1A121B0G1C161C281C201D1s1E1Q1F0y1G0C' +
    '1G1w1G1y1G2h1H0N1I0-1I101I2f1I2c1K1f1L0M1M1u1M1W1M281M2n1M0z1N0G1O1o1O1S1O1m1Q1I1Q0M1R0y1S0A1S0F1S1I1S2a1S2k1S1U1U0O1V1m1V0E1W1D1W1J1W1U1W0D1Y101Y1m1Z' +
    '1B1Z0-1-2b1-291_0C200I200Y2014201C201F200S210Q231E230I242b241c250z2614261a261-260O280Q280W2812281j281G281M281P281-282i281a2a1H2a292a142c1I2c1U2c282c2g' +
    '2c0S2e102e1E2e0w2f122g162g1I2g2g2g0y2h0Q2i0U2i1w2i0z2k0S2k282k0w2l182l1Y2l1o2m242m2e2m0o2o1w2o1U2o252o2a2o2e2q0i2s0l2s0y2s0K2s0O2s0Y2s1i2t2a2t0i2u0q2u' +
    '1u2u1Q2u1S2u0l2v0K2v1W2v0O2w0W2w112w2a2w1O2x0h2y0M2y1m2y1Y2y2a2z0s2A1R2A1o2C0q2D0g2E1q2E1E2E1w2F1K2F1O2F0p2G1W2G0K2H0O2H0e2I0y2I0M2I1f2I1w2I1u2J0p2K0G' +
    '2K202K0t2L0w2L1U2L0e2M1n2M1K2M1W2M1F2N0g2O0v2O192O1d2O1i2O1o2O1M2O262O0o2Q0q2Q1J2Q272Q0u2S0K2S122S1b2S1n2S1Q2S262T0G2V1Q2W242W1a2Y212Y252Y1O2Z1d2-1o2-' +
    '1S2-143017301n301C301W301f321l321S321U321i331H331u3622371U381M3a1O3b1S3c213c'],
  [0.45, 0.4, '0T0e0S0h0-0i160i1a0j0Y0k1h0l0W0m180m1p0n0Y0o160q140r100t1N0t1c0u1R0u0-0w1P0w190y1p0y1P0y280z1h0A1Z0A1C0B260B0W0C1c0C1L0C2c0C2i0C280D1o0E2q0E2t0E2d0F2r' +
    '0G2y0G2A0G1G0H180I1H0I1S0I2G0I0O0K0Y0K1E0K1S0K2u0K2y0K2B0K0S0L1W0M0Q0N160O1Y0O200P260P1G0Q240Q2C0Q1u0R120S160S1-0S2E0S0P0U250U2E0U1g0W1A0W1U0W1V0W2s0W' +
    '2C0W120X0O0Y1U0Y1Y0Y2u0Y1j0-1G0-1O0-2u0-0J101O101C11261122121Q132A130F1420142d142o142j150E160G162a162n161q171m181_182h181w190F1a1k1a281b1i1c1m1c1C1c1M' +
    '1c2i1c1H1e231e2n1e0I1f281f1a1g1g1g271g201h0I1i1e1i1K1i1M1i0B1j1k1k1s1k1G1k2a1k0A1l241l281l0A1m1a1m1w1m2q1m1w1o1E1o291o2v1o1q1q1J1q201q271q161r1o1r1q1s' +
    '241s171t1A1t0K1u111u141u1I1v2i1v0C1w0-1w1u1w0-1y121y131y1j1y1r1y261y0B1A1e1A0-1B141B201B0A1C0C1C0K1C0W1C111D221D2m1D0P1E141E1c1E1O1E2a1E2i1F0A1G1S1G2e' +
    '1G0U1H1-1H0Y1I1H1I2o1I1e1J221J0J1K291K0H1M141M1Y1M231M2l1M0R1N1m1N0u1O1c1O1G1O101P161P181P0B1Q0F1Q0S1Q0W1Q0O1R0J1S0X1S101S171S1A1S2g1S2i1S0S1U1C1U1I1U' +
    '1W1U191V1S1W291W1G1X0J1Y1H1Y2g1Y2i1Z121-0w1_1k201s200G220X220-2212221A222a221e241h241l241u241y241S2429242d240Q260-261h261k261o260D270Y271K270S281c281r' +
    '281E282b280t290y2a0_2a1i2a1m2a1v2a1F2a1Q2a1U2a0X2b122c1B2c1P2c1R2c0w2d162d1W2d0r2e0N2e0Q2e0-2e132e1j2e1M2e262e0C2g182g1o2g1E2g2d2g212h232h0q2i0v2i1c2i' +
    '0s2j222k262k2a2k2e2k132l2f2l0k2m0B2m0Q2m0U2m162m1S2n0w2o0y2o122o1i2o1E2o1W2o202o282o2e2o162p1a2p1m2p1u2p1z2p0J2q0W2q102q1w2q1E2q1P2q262q1i2r0n2s0W2s1v' +
    '2s242s282s0A2u0E2u0M2u1o2u1s2u1y2u1j2v1I2w1S2w1C2x1K2x0k2y0X2y1A2y202y2b2y0J2z0k2A0I2A1G2A242A1F2B0i2C1E2C1O2D0I2E1s2E202E0G2F0x2G0S2H1K2H1O2H0g2I0s2I' +
    '0B2I0Q2I192I1D2I1Q2I0B2J0I2J1y2J1S2J0e2K0g2K0A2K1H2K292K0E2L1i2M1M2M0w2N0r2O162O1f2O1C2O1S2P132Q1s2Q1L2Q1P2Q0M2R0s2S0G2S1A2S1M2S1O2S1Y2S1c2T1T2T0E2U1z' +
    '2U1A2U1D2U242U1S2V1a2W1m2X1O2X0S2Y0X2Y1p2Y1K2Y1T2Y1W2Y1j2Z0_2-142-1G2-1M2-1Q2-202-222-1s2_1g301a321W321m341O34243421351K361U361G371A3822391G3a1Q3a1Q3c' +
    '1U3d203f'],
]
const contorno = [[332.07, -282.8], [390.52, -267.76], [411.51, -350.04], [353.35, -365.07]]

export function baldioNoreste(conjunto) {
  const lado = 24, celdas = new Map()
  for (const [r, h, texto] of matas) for (let i = 0; i < texto.length; i += 4) {
    const n = (j) => (cifras.indexOf(texto[i + j]) * 64 + cifras.indexOf(texto[i + j + 1])) / 2, x = 326 + n(0), z = n(2) - 372
    const clave = Math.floor(x / lado) + ',' + Math.floor(z / lado)
    celdas.has(clave) || celdas.set(clave, [])
    celdas.get(clave).push([x, z, r, h])
  }
  for (const grupo of celdas.values()) {
    const [X, Z] = grupo[0]
    conjunto(X, Z, 0, () => ({ verde }) => {
      for (const [x, z, r, h] of grupo) {
        const t = Math.abs(sin(x * 7.1 + z * 3.3) * 9731) % 1, a = x - X, b = z - Z, alto = h * (.75 + t * .5)
        // Las mayores son varias matas juntas; las menores, un penacho de paja.
        if (r < 1) verde.mata(a, .14, b, alto * .8, { paja: true, hojas: 7 })
        else for (let k = 0; k < 3; k++) {
          const g = t * 6 + k * 2.1, q = 1 - k * .17, s = a + r * .5 * sin(g), d = b + r * .5 * cos(g)
          if (k || t < .5) verde.mata(s, .14, d, Math.max(.45, alto * .9 * q), { paja: true, hojas: 9 })
          else verde.vaso(s, .12, d, Math.max(.6, alto), { ancho: r * 1.3, especie: 'tola', ralo: .2 })
        }
      }
    })
  }
  // Suelo de tierra clara en franjas.
  const [A, B, C, D] = contorno, entre = (p, q, k) => [p[0] + (q[0] - p[0]) * k - 370, p[1] + (q[1] - p[1]) * k + 316]
  conjunto(370, -316, 0, () => ({ paño }) => {
    for (let k = 0; k < 6; k++) {
      const q = [entre(A, D, k / 6), entre(B, C, k / 6), entre(B, C, (k + 1) / 6), entre(A, D, (k + 1) / 6)].map(([x, z]) => [x, .15, z])
      paño(...q, 0xbda983)
    }
  })
  conjunto(341, -306, 0, () => ({ paño, caja }) => {
    paño([-5.4, .17, 10.2], [1.2, .17, 10.2], [4, .17, -8.6], [-.4, .17, -10], 0xb9b1a2)
    for (const z of [-5, 0, 5]) caja(-.4 - z * .27, .175, z, 5.6, .02, .12, 0x8f887b, -.05)
  })
  // Galpón bajo de cubierta blanca; el último tramo del sur es de chapa gris.
  conjunto(338, -351, 1.836, (bloqueo) => {
    for (let s = -20; s <= 20; s += 2.5) bloqueo(s, 0, 3.2)
    return ({ caja, paño }) => {
      const L = 41, W = 5.2, h = 2.7
      caja(0, h / 2, 0, L, h, W, 0xb09a7d)
      for (const [a, b, color] of [[-20.9, 10.4, 0xdcdad2], [10.4, 20.9, 0xaebbc0]]) for (const k of lados)
        paño(...(k > 0 ? [[a, h, 3], [b, h, 3], [b, h + .7, 0], [a, h + .7, 0]] : [[b, h, -3], [a, h, -3], [a, h + .7, 0], [b, h + .7, 0]]), color)
      for (const k of lados) {
        paño([k * L / 2, h, -k * W / -2], [k * L / 2, h, k * W / -2], [k * L / 2, h + .66, 0], [k * L / 2, h + .66, 0], 0xb09a7d)
        for (let j = 0; j < 9; j++) caja(-18 + j * 4.5, 1.6, k * (W / 2 + .02), 1.5, .9, .05, 0x4b423b)
      }
    }
  })
}
