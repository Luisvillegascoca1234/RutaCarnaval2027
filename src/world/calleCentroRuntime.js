import { alero, casas, cintas, plantaCasa } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { senalesFlores } from './senalesFlores'
import { createRetryTracker } from './chunkLoader'

const albañileria = new Set(['cinta', 'listones', 'galeria', 'oficinas', 'mirador', 'ladrillo'])
const antiguo = new Set(['adobe', 'casona', 'patio', 'balcones', 'portal', 'cornisa', 'solar'])

// Cada identificador debe resolver siempre al mismo edificio. Dos
// estilos de calles distintas no pueden ocultarse por el orden de carga.
const singulares = Object.create(null)

export function registerStyles(grupos) {
  for (const grupo of grupos) {
    for (const [id, construir] of Object.entries(grupo)) {
      if (id in singulares && singulares[id] !== construir)
        throw new Error('Estilo de fachada repetido ' + id)
      singulares[id] = construir
    }
  }
}

export function hasStyle(id) {
  return id in singulares
}

// Exact style -> geographic barrel chunk mapping (generated from the 5 barrels).
const CHUNK_STYLES = {
  inicio: "accesoriosOcre administracion adobeSotomayor adobeTalleres agenciaSeis agujasFlores alaColegioSeis alcatrazFlores alerosLira almacenPagadorNorte almacenTalleres alvarez amarillaPagador americaPagador anamar antesTejaSeis arenales astaSotomayor asuncion autopartesOruro autopartsUniversal auza azulSotomayor azulejoPagadorNorte azulejosRojos azulejosSeis balaustradaSeis balconesBlancos balconesRepuestos bancoGanaderoSeis bancoUnion banderaLira biblicaSeis blasoPagador boston boutiqueAuto boutiqueSeis brantSeis campero caprichosSeis carreteras casaHastial casaRodriguez casaVaqueros casaVerdeSeis casasRevoquePagador casitasSotomayor casona1713Seis cecbolPagador celesteLira cemSeis cenefaSotomayor centroEnviosSeis cercaColegio cespaSeis chaguayaSeis chavezPagador cirugiaPagador club coca cocheraSargento colegioJesusMaria coloniaPagador confiteraSeis construccion consultorioLira contraloria correas crecerPagador dayannaSeis deliziaPagador demolicionSeis dintelRosa dintelSotomayor dobleHastialOrtu dolphin donaElySeis dosCrucesSeis elecomPagador electroPagador emisaPagador entradaObispado escorpions escuela espaColor espejosAuto esquinaFlores esquinaPrismaSeis esquinaVerde estiloPropioSeis estrellasPagador fabocePagador farmaciaBelen ferbo feriaCalamina ferrantiPagador ferreteriaCochabamba ferrocarril flores fortaleza fotoJunin fotoPlanet frisoBandera frontonesPagador fujiPagador galaxia galeriaCenterPagador galeriaCentralSeis galeriaPagadorNorte galeriaSotomayor galponRodriguez giroMurguia giroTorre gomaFlores gonver granOpticaSeis heiwaFlores hidalgoSeis homeCenter hormipret houston humferPagador impactoPagador imprentasMundial impuestos isacar jacintoPagador jardin jardinOrtu jhasminPagador joyas joyasSeis joyeria karaoke kioscosFlores kioscosPagadorNorte ladrilloMier ladrilloOrtu lanas lateralOrtu latinasPagador lechera leonImport libreriaOruroSeis listelesLira llanteraFlores llavesPagador lubricantesPagador luzPagador madcasPagador maestranzaFlores manaco maquiconstPagador marquesinaCristo marquesinaSeis maternoFlores maxiPagador mebes mensulasSeis metroArenaSeis milanSeis miradorBarrientos miradorSotomayor miradoresPagadorNorte montecinosPagador moralesSeis muralBarrientos muralSanMiguel muroSotomayor nogalPagador nuevaImagen obispado obra obraCristalSeis obraPagadorNorte obraSotomayor occidente ojo opticaCientificaSeis papirosPagador paredNoviembre parisSeis patioElecom patioPagadorNorte pepePagador pequesSeis persianasSucre piazza piedraSotomayor piedraVillarroel pintados pinturasPagador policlinica policlinicaSotomayor policlinicoOrtu pollosPagador pompeyaSeis portada portadaSotomayor porticoPartes portonBarrientos portonFaboce portonFlores portonMural portonTejaPagador portonesLira portonesPagadorNorte poste717 postigosPagador primavera prisma prismaPagador prodemSeis prolongacion puertaSolaSeis puestoBoston puntoEntelSeis quioscos ramColor ramiroPagador reguerinSeis reinaRojaSeis restaurantPagador riosPagador rocomin rodemPagador rojaTalleres rombosOrtu rtx salon sanCristobal sanJosePagador sanSilvestre santiniPagador santorySeis saracho serigrafiaPagador sillarMurguiaSeis sillarPagador sillares snacksPagador solarObra sucursalesPagador tallerAzulFlores tallerPagadorNorte talleresHerrera talleresJuventud talleresUniversal tapiaJardinLira tapiaOblitas tapiaOrtu tapiaPagadorNorte tapiaTalleres tapiaTresSeis tapialEntel tapialMural tejasFlores tiendaLimpieza tigo tigoMurguiaSeis torreBarrientos torreCaro torreMurguia torreSucre torreVillarroel tottoSeis toyoJapan transito tresPuertas union universalPagador universo urbanStop ventaFlores ventanaAltaSeis ventanasAzules ventanasEnPunta verdeAguaSeis verdeJuninPagador verdeSucrePagador vergaraPagador verjaAzulBarrientos verjaBarrientos verjaHospital verjaPiedra verjaRoja verjaSotomayorOrtu vidrioMurguia vidrioRodriguez viejaQuintaSeis vinoPagador vivaFlores vivaSeis viviendaPotosi voladizoSeis willysSeis zaguanLira",
  norte: "accesoComedorUto adobeJoyas adobeOblitas adobeVillarroel aleroPotosi aleroRodriguez alerosRodriguezPotosi almacenLeonPotosi alojamientoCentral alzadoLira amarilla6570 andesDryPotosi arceTestero atenasSucrePotosi azulFlores azulejoSoto bajaRodriguez blancoRodriguez blancosAroma boticaAldana calaminaSoto canchaEspana casa172 casaAroma casaLira casaParqueUnion casaPiedraPotosi casaRojaVillarroel casaZincFlores casasDesconchadas casonasMensulas celesteAbaroa celosiaAroma celosiaOblitas cercaPiedraVillarroel chaletAroma chaletLira chaletSoto champagnePotosi chapaGolden chapasAroma clinicaSocavon cocheraOblitas cocheraRodriguez comedorUto consultorioDental cremaAroma cremaSalinas curvosAroma dakoAroma dameroAroma dameroLeon dedicatoriasLira desarmeLira diagonalesLira dintelAntiguo dobleAzulAbaroa dovelasFlores edificioMyers elChapaco elHaremPotosi embutidos entelRoyal entradaFronton espejoLira esquinaCalPotosi esquinaCruda esquinaLira esquinaTiendaPotosi estampadosPotosi estencilOblitas estrellaLira estudiosPotosi exactusPotosi fajaFlores farmaciaSanMartin federacionPotosi franjasLeon galeriaRodriguez galeriaSucre garitaPotosi goldenHouse granateMyers guincheAroma guindaSoto harasic hastialRodriguez heladeriaVillarroel huariLira imprentaModerna imprentaSalinas institutoMavi jardinAcfo jardinHastialesVillarroel jardinQuirquincho jeanCarloPotosi juliosPotosi juntasLira karaokeUno kioscoRoyal kioscoUto ladrilloOblitas laminaAzul libreriaAbaroa libreriaLuz listonesLira losTiempos losaPotosi loteTapiaPotosi lucarnasLira lucyDeporte marfilMurguia medidasPotosi menorPotosi mentaEspana miradorAroma miradorLira miradoresAroma miradoresEntel muroFlores muroViejoLira murosPintadosVillarroel naranjaAbaroa nenitaPotosi obraAros obraChapaco obraFlores obraOblitasEste ochavantadaLira ocreFinalPotosi oculosVenecia patioAmarilloPotosi patioComedor persianasAcfo piedraFlores piedraLeonPotosi piedraOblitas pilastrasRodriguez pisosSoto placasFlores policromiaRodriguez polimedica pollosPotosi portadaTejas portonBlancoVillarroel portonFronton portonRoyal portonesAroma proveedoraPotosi puerta1687 puertaDoradaPotosi puertaMurguia quioscoPotosi rayasLira relevoRojoPotosi restauranteEB retiroFlores ripioAroma rojaOblitas rojoSalcerin rosaAbaroa rosaAroma rosaOblitas salcerin salmonSoto sanitariosRoyal sastreFernandez sedeAcfo senorExaltacion servitelPotosi sfidaPotosi sillaresAroma sillaresParis smileSoto sofia solAroma solar172 solarChapaRoja solarRestaurante sportWorldPotosi tallerArtcar tanqueRodriguez tapiaCoral tapiaHarasic tapiaPortonOblitas tapialLira tiendaAldana tigoAroma torre172 torreAromaPotosi torreJoyero torreOpticaPotosi tresPortadasPotosi triangulosPotosi unidadAbaroa vanosOblitas vanosSoto veneciaFlores ventanasCoral verdeAromaPotosi verdinLira verjaRoyal verjasLira veterinariaPotosi vueloRodriguez",
  octubreNorte: "adobeFrenteParque adobeRoyal adobeRoyalEste adobeTallado alaArce aleroBelzu anexoEspana arceNorte arcosOblitas aulasBelzu azulBarro azulejoOblitas bajasOblitas balconBelzu balconOblitas balconParque balconesNorte barroOblitas blancaRodriguez blancaVasquez bodegaLeon bordadosAroma bordadosVeloz broasterOblitas cafeDalence cajeroBCPNorte calaminaClaymor calaminaGerardo cancelAroma canteraVasquez capillaGerardo casaCanelaNorte casaCedroNorte casaCurvaAroma casaInclinada casaJuguetes casaMielOblitas casaMuralNorte casaTejadoNorte casetasAroma casonaLiraNorte ceramicaAroma chaguaya circulosVillarroel claymor clinilabNorte cofradiaAroma colegioMedico condorNorte condoriri copiasOblitas cosmosNorte cosmosOblitas costadoMaterno cuartosBelzu dentalLira dentalOblitas discoRoyal disfraces donPolloNorte dosBalconesOblitas dosBlancasOblitas electronicaRoyal emaus entelRodriguez entelSotoNorte espanaVillarroel espejoSotomayorNorte esquinaCasonaLira esquinaHogarLira esquinaParqueAroma farmaciaAromaNorte farmaciaBelzu farmaciaFrontones fieOctubreNorte franjaRoyal fremacOblitas frontonesRosa fubode galeriaMaterno garajeEspana granateAroma grisOblitas hamburgon hastialesAroma heladosBelzu heladosNorte heladosRoyal hogarNorte hogarVasquez hospitalMaterno iglesiaGerardo illimaniNorte importLiraNorte ingenierosBelzu jardinCasonaLira juegosNorte koryThica ladrilloJauzel ladrilloRosaOblitas ladrilloVasquez lateralFarmaciaAroma liceoDalence licoreriaAroma liraVasquez listonesVerdes mafaldaNorte magnateNorte manaAroma medianeraOblitas miradorLiraSeis modasLira monteCarlo muralRoyal muroEntelRoyal muroEspana muroHogarNorte muroLira muroRojoNorte muroVasquez muserpolNorte obra490 obraDentistaNorte obraOblitas obraOctubreNorte obraRoyal ocreAroma ocreBelzu odontologiaSotoNorte opalNorte opticaLira organicaNorte outletRoyal pabellonAntiguo pabellonLira pabellonMaterno parqueoBNBNorte patioAroma patioEspana patioHogarLira portadaBelzu portadaFaroles portadasLeon portonLira portonTrattoria rejaNaranja rojaBelzu rojaSotoNorte rosaAromaOeste rosaVasquez royalNorte sagradoNorte sanMateoNorte sedeRoyal sfida silpancho snackOblitas solOblitas solarAromaNorte superSolNorte tallasOblitas tanqueMaterno tapiaBanderaAroma tapiaDalence tapiaOblitasSeis tapiaVerdeBelzu tapialAroma tapialFotosNorte temploLiraNorte terracotaRoyal terreroLira tiendaAromaNorte tiendaBarrioAroma tiendaLeonNorte tiendaVivaOblitas torreBordados trattoria tucan turquesaBelzu ventanasDalence verdeIglesiaNorte verjaDalence verjaEspana viaEuropa vidrioRoyal viejaAroma vivaAromaNorte vivaLeon viverosParque volcanNorte yorkNorte zocaloKory",
  medio: "accesoUrme adelaida aleroHundido alfredos alojamientoAroma americano andes andySalon arcosCochabamba arquitectos arrieta aulasSaracho azulPotosi balconRosado blancaHerrera blancaHerreraOeste blancaMontecinos bravos brayhan bunker cafeSeis cajaPotosi capitol casaFajasLeon casaHerrera casaOcrePotosi casaSalinasNoviembre casaTurquesa chaletPotosi ciemLeon cimar cincoArcos cincoMensulas clinicaUrme colmena confort conjuntoTeja consultorioSeis copiasCochabamba copiasHerrera corralon costadoImperio cristalCochabamba cristiana curvaCochabamba curvaHerrera curvaRosaNoviembre doradaHerrera enrejadaLeon eps escalonada esquinaFranja esquinaRodriguez fabis fachadaRoja farmaciaSocavon fedecomin flamingo franjasCaro futuro gabletesSeis galeriaLeon galeriaRosada gladymar granitoLeon guadalupe hamilton hotelBolivia internetCeleste jefaturaTrabajo jesusMaria juanMendoza lateralDerecho lonaAzul luminex medallonPotosi mentaPotosi midarvac miradorNogal miradoresVerdes mollo monopol mora mosaicosSeis mutualPotosi naranjaCaro naranjaNoviembre obraHerrera obraImperio obraLeonPotosi obraSaracho oficinaSajama papely patioHerrera patioMutual pegatinas peniel pensionPotosi piedraNoviembre playZoneLeon policiaMilitar popularLeon premier recuadroPotosi regalo rejasMontesinos remanso rosaDosPuertas rotondaCaro salmonMontesinos salud sanAndres sanCristobalPotosi sanGerardo sanLuis sarachoLateral siembra sindicato sociedadCaro superHamburguesas tapiaAntigua tapiaMilitar tapialCaro teatroImperio tecnoquimica tigoHerrera torreCochabamba torreHerrera torreOculo torreSaunas torreTerrazas torreVino tresVanos vames vamesEsquina vecinoGrisNoviembre verdeLeon vidrioVelasco vivaCaro vivaCentro ypfb",
  plaza: "agenciaFie aleman amarilloWashington anexoUnion anviledCocha aquarella arcosJunin arcosMier arcosMontes arcosSucre artDecoSoria artesanos avenidaCochabamba balconCerrado bancoAnexoMier biblioteca biomaticaMontes blancaSucre boaWashington brigada capillaBethania casaMascara casaMurguia casaPiedra casaReal casaRosa casonaArcos casonaCochabamba casonaVerdeMontes centroEvangelico cercoJunin clinicaU clubLeones clubMier colegioBethania colegioBolivar comandoWashington comibol comunicacion confiteria coralCochabamba costadoBNB costadoColegio costadoTorre coteorParque departamentalMier dignidad donaFiloMurguia donato ecoSoria educacion encofrado entelParque entelSecretCocha espejoAyacucho espejoPotosi esquinaFacultad esquinaNaranja esquinaNaranjo esquinaVerdeMurguia farmaciaAgustinMontes farmaciaClaraCocha farmaciaJose fcefa federacion frater fundacion galeriaSoria gata gestores girasoles granRex granSucre hermes ignacioLeon iglesiaWashington itescaa jeannette joyerias juanaAzurduy ladrilloAyacucho ladrilloWashington lateralMatriz libreriaABC liceo luchaMontes madison marquis mentaWashington mileyMontes miradorMadera muebles multicentro muralMier musicaMontes mutual nacional naranjaLedMontes naveNazareno nazareno nazaria noya obraRoja oficioObispado opticaSoria panelesSoria patino patioBNB patioReja pilarTurquesaCocha pinkyCocha prismaSucre prodem progresoPlata proveedora quiroz rejaBNB relojSucre rosario sajama salteñas sanMiguel segaPadilla senaterMontes sillaresMiguel sociedad tapiaNazaria tierraMurguia tigoOficinas tigoSoria torreAlba torreBlancaCocha torreFranjas torreSucreOeste torreVerde unionSoria upo verjaEscolar verjaMontes vitralesMier",
  sur: "abarrotesSur adobeSeisAldana altoAldana anexoFni aquaPotosiSur arcadaAldana arcosAldana arcosVelascoSur arenaPotosiSur azulAtrio balconPagadorAldana balconPotosiAldana balconesFni blancoBallivian blancoPagador bloqueIngavi bloquesAldana boticaTarija broncePotosiSur cafeAldana canteriaAldana casaRosadaAldana casetaAndenAldana cashPotosiSur casonaBallivian celestePotosiSur centroPotosiSur consultorioAldana copiasPagador coronacionSanFelipe cuartosBallivian cuatroPortadasSur curvaPotosiAldana dameroPotosiSur dobleAldana dobleColaSur escaleraAldana escuelaAldana esquinaGrisPagador farmaciaPagadorSur fniBallivian frenteRojoAldana frenteRotonda galeriaAldana galeriaIngavi grisPotosiSur ingaviRoja institutoAldana internetPagador internetPotosiSur ladrilloEstacion lienzoAtrio lilaPotosiSur maderaPotosiSur medianeraVelasco miradorPiedra miradorVelascoSur miradorVerdeTarija mundoRotonda muralVelasco muroAldana muroPintadoSur muroSanFelipe muroTigoVelasco naveRotonda naveSoriaAldana nayjama obraBallivian obraPotosiSur obraSeisAldana obraVidrioAldana ochavaTigoVelasco ocrePotosiSur odontologiaPotosiSur panoramaPagador patioAldana patioEstacionAldana patioHospicio patioJardinAldana patioNaveAldana patiosBallivian piedraPotosiSur portadaAndenAldana portadaFni portalBallivian portalPotosiSur porteriaAtrio portonBallivian portonPotosiSur porvenirAldana postaPagador publicidadPagador puertasAnden puntaAldana puntoEntelAldana rejaSeisAldana remateRosaSur retornoPiedraAldana revoquePotosiSur rojaBallivian rombosPotosiSur rosaEntel rosaPotosiSur rosaTarija rotondaCurva sillarPotosiSur solarAldana surtidorBallivian surtidorVelasco tallerBallivian talleresFni tapiaBalconesSur tapiaBallivian tapiaFerroviaria tapiaFni tapiaPotosiAldana tejaInternet tejaSeisAldana terrazaPotosiSur tiendaSoriaAldana tierraBallivian tigoPagador torreAtrio verdeBallivian verdePotosiAldana verjaNorteAldana verjaSurAldana vidrioBallivian vinoPotosiSur vitroPotosiSur",
}

const styleToChunk = Object.create(null)
for (const [chunk, names] of Object.entries(CHUNK_STYLES)) {
  if (!names) continue
  for (const id of names.split(' ')) styleToChunk[id] = chunk
}

const loadedChunks = new Set()
const pendingChunks = new Map()
const chunkRetries = createRetryTracker()

const loaders = {
  inicio: () => import('./centroInicio.js'),
  norte: () => import('./centroNorte.js'),
  octubreNorte: () => import('./centroOctubreNorte.js'),
  medio: () => import('./centroMedio.js'),
  plaza: () => import('./centroPlaza.js'),
  sur: () => import('./centroSur.js'),
}

export function chunkForLot(lot) {
  const p = lot.front
  if (!p?.calle) return null
  if (p.estilo && p.estilo in styleToChunk && !(p.estilo in singulares))
    return styleToChunk[p.estilo]
  if (p.garajeFronton && !('portonFronton' in singulares))
    return styleToChunk.portonFronton || 'norte'
  return null
}

export function chunksForLots(items) {
  let needed = null
  for (const w of items) {
    const p = w.front
    if (!p?.calle) continue
    if (p.estilo && p.estilo in styleToChunk && !(p.estilo in singulares)) {
      ;(needed ??= new Set()).add(styleToChunk[p.estilo])
    }
    if (p.garajeFronton && !('portonFronton' in singulares)) {
      ;(needed ??= new Set()).add(styleToChunk.portonFronton || 'norte')
    }
  }
  return needed
}

export function isCentroChunkLoaded(name) {
  return loadedChunks.has(name)
}

export function markAllCentroLoaded() {
  for (const k of Object.keys(loaders)) loadedChunks.add(k)
}

export function loadCentroChunk(name) {
  if (loadedChunks.has(name)) return null
  if (pendingChunks.has(name)) return pendingChunks.get(name)
  if (chunkRetries.blocked(name)) return null
  const fn = loaders[name]
  if (!fn) return null
  const p = fn()
    .then(() => {
      chunkRetries.clear(name)
      loadedChunks.add(name)
      return true
    })
    .catch(() => {
      chunkRetries.markFailed(name)
      return false
    })
    .finally(() => {
      pendingChunks.delete(name)
    })
  pendingChunks.set(name, p)
  return p
}

export function preloadAllCentro() {
  const list = Object.keys(loaders)
    .map((k) => loadCentroChunk(k))
    .filter(Boolean)
  return list.length ? Promise.all(list) : Promise.resolve()
}

const blanco = 0xe9e7da

function placa(g, x, nombre) {
  const { box, panel, label } = g
  const h = g.p.alturaPlaca ?? (g.p.estilo === 'gata' ? 3.693 : Math.min(g.H - 0.378, 3.952))
  box(x, h, 0.252, 1.236, 0.352, 0.18, 0x354454)
  panel(x, h, 0.348, 1.206, 0.312, blanco)
  panel(x, h, 0.352, 1.17, 0.276, 0x22577b)
  label('CALLE', x, h + 0.071, 0.365, 0.398, 0.069, blanco)
  label(nombre, x, h - 0.054, 0.367, 1.075, 0.102, 0xffffef)
}

// Variantes de enfoscado, medianeras de ladrillo sin revocar y zócalos
// alicatados. Repetir la muestra mantiene el tamaño de la pieza en metros.
function muro(g) {
  const { W, p, panel, w } = g,
    H = p.muroHasta ?? g.H
  const ladrillo = p.estilo === 'ladrillo',
    viejo = antiguo.has(p.estilo)
  const n = Math.ceil(W / (ladrillo ? 2.3 : 6.1)),
    m = Math.ceil(H / (ladrillo ? 2.34 : 6.3))
  const tile = ladrillo ? 'ladrillo' : viejo ? 'estuco' : 'cemento'
  for (let j = 0; j < n; j++)
    for (let i = 0; i < m; i++)
      panel(((j + 0.5) * W) / n, ((i + 0.5) * H) / m, 0, W / n, H / m, ladrillo ? 0xf9f0e7 : p.color, tile)
  if (singulares[p.estilo]) return
  const z = p.zocalo || [0xb7a994, 0x948776, 0x756d66, 0x8d7869, 0xab9982, 0x927c72][w.seed % 6]
  const h = p.azulejos ? 3.348 : viejo ? 0.619 + 0.163 * (w.seed % 4) : 0.527
  const cantidad = Math.ceil(W / (p.azulejos ? 1.98 : 3.015))
  for (let j = 0; j < cantidad; j++)
    panel(
      ((j + 0.5) * W) / cantidad,
      0.119 + h * 0.5,
      0.009,
      W / cantidad,
      h,
      z,
      p.azulejos ? 'azulejos' : viejo ? 'piedra' : undefined,
    )
}

function accesorios(g) {
  const { W, H, w, p, box, panel } = g
  const x = w.seed % 2 ? 0.142 : W - 0.142
  if (!p.sinBajante && !p.customBlock && w.seed % 4 && H > 4 && W > 3.2) {
    const c = [0x886b5d, 0x89837a, 0xd3caba, 0x746556][w.seed % 4]
    box(x, H / 2, 0.178, 0.084, H - 0.167, 0.084, c)
    for (let y = 0.469; y < H - 0.1; y += 2.268) box(x, y, 0.161, 0.116, 0.046, 0.165, 0x615b55)
    box(x, 0.195, 0.232, 0.092, 0.084, 0.179, c)
    if (w.seed % 5 === 2) {
      const a = x < 0.5 ? 0.32 : W - 0.32
      box(a, 1.58, 0.137, 0.341, 0.484, 0.191, 0x8e867a)
      panel(a, 1.682, 0.239, 0.224, 0.171, 0x393b37)
    }
  }
  if (p.sillas) {
    for (let i = 0; i < 4; i++) {
      const a = W * 0.593 + i * 0.482
      box(a, 0.579, 0.413, 0.417, 0.063, 0.45, 0xd3ae7b)
      for (const s of [-1, 1]) {
        box(a + s * 0.173, 0.637, 0.227, 0.04, 1.019, 0.045, 0xb27a40)
        box(a + s * 0.173, 0.336, 0.599, 0.045, 0.419, 0.045, 0xc9965f)
      }
      for (const h of [0.887, 1.098]) box(a, h, 0.225, 0.396, 0.087, 0.044, 0xd2a573)
    }
  }
  if (p.proyeccion) {
    const foto = p.proyeccion === 'FOTO VELOZ'
    banderola(g, W * (foto ? 0.535 : 0.286), 4.946, p.proyeccion, foto ? 'amarillo' : 'rojo', false, foto ? 2.712 : 3.58)
  }
  if (p.bandera) {
    box(W * 0.56, 4.715, 0.281, 0.049, 2.718, 0.049, 0x4d483f)
    g.flag(W * 0.56, 5.632, 0.306, 0.981, 0.623, [0xbd292f, 0xeab323, 0x198051])
  }
  if (!p.sinPlaca && p.izquierda && W > 2.73) placa(g, 0.896, p.calle)
  if (!p.sinPlaca && p.derecha && W > 2.73) placa(g, W - 0.896, p.calle)
}

export function calleCentro(g, detalle) {
  const { p, H, band } = g
  const especial = singulares[p.estilo]
  if (!detalle) muro(g)
  if (especial) especial(g, detalle)
  else {
    const base = p.base || Math.min(H - 0.31, H < 6.2 ? 3.692 : antiguo.has(p.estilo) ? 3.826 : 3.511)
    if (p.locales.length) plantaBaja(g, detalle, p.locales, base)
    else if (!p.ciego && !['tapial', 'galpon'].includes(p.estilo)) plantaCasa(g, detalle, base)
    if (H - base > 1.8 && !['tapial', 'galpon', 'taller'].includes(p.estilo)) {
      if (albañileria.has(p.estilo)) cintas(g, detalle, base)
      else casas(g, detalle, base)
    }
    if (antiguo.has(p.estilo)) alero(g, detalle, p.estilo === 'adobe' ? 0x785742 : p.moldura || 0xd4c8b3)
    else if (!detalle) band(H - 0.106, 0.161, 0.154, p.alero || p.color)
  }
  senalesFlores(g, detalle)
  if (p.garajeFronton) singulares.portonFronton?.(g, detalle)
  if (detalle) accesorios(g)
}
