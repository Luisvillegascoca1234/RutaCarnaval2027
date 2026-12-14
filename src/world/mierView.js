// Street View de agosto de 2015. La posición del punto fotográfico y la base
// cartográfica difieren varios metros. Registramos la vista respecto a la fachada.
export const mier = {
  name: '766 Adolfo Mier',
  pano: 'YzlQfWA3mSy_EFm5ONu_Tg',
  lat: -17.9691726,
  lng: -67.1147365,
  heading: 322.808329427585,
  pitch: 5.233394126522228,
  eye: 3.05,
  elevationCorrection: -0.58,
  fov: 75.6,
  anchor: {
    x: -1031.08 + 0.95745 * 20.625 - 0.28855 * 6.265,
    z: 1141.31 + 0.28855 * 20.625 + 0.95745 * 6.265,
  },
}
mier.embedUrl =
  'https://www.google.com/maps/embed?pb=!3m2!1ses!2sbo!4v1797106302065!5m2!1ses!2sbo!6m8!1m7!1s' +
  mier.pano +
  '!2m2!1d' +
  mier.lat +
  '!2d' +
  mier.lng +
  '!3f' +
  mier.heading +
  '!4f' +
  mier.pitch +
  '!5f0.7820865974627469'
mier.url =
  'https://www.google.com/maps/@?api=1&map_action=pano&pano=' +
  mier.pano +
  '&heading=' +
  mier.heading +
  '&pitch=' +
  mier.pitch +
  '&fov=95'
