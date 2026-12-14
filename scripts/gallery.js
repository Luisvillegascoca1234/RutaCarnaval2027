import { copyFile, writeFile, readFile, mkdir } from 'node:fs/promises'
const points = JSON.parse(await readFile('qa/points.json', 'utf8'))
await mkdir('vistas/registro', { recursive: true })
for (const prefix of ['', 'izquierda-', 'derecha-', 'atras-'])
  for (let k = 0; k < Math.ceil(points.length / 12); k++)
    await copyFile(
      'qa/registro-' + prefix + k + '.jpg',
      'vistas/registro/' + prefix + (k + 1) + '.jpg',
    )
const area = [
  [0, 'Héroes del Chaco'],
  [176, '6 de Agosto'],
  [1490, 'Mercado y Bolívar'],
  [2106, 'Plaza 10 de Febrero'],
  [2393, 'Bolívar y Petot'],
  [2843, 'Cívica y Socavón'],
]
const page = `<!doctype html>
<html lang="es-BO"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,"><title>Oruro a pie · ${points.length} puntos para recorrer en 3D</title>
<style>
*{box-sizing:border-box}html{scroll-padding-top:145px}body{background:#15191d;color:#fff;font:16px system-ui,sans-serif;margin:0 auto;max-width:1550px;padding:0 4vw 9vw}
a{color:#ffcc57;text-decoration:none}nav{display:flex;align-items:center;justify-content:space-between;margin:3em 0 2.5em;gap:1em;font-weight:600;font-size:14px}
nav a:first-child{letter-spacing:.19em;font-size:12px}h1{margin:.3em 0;font:600 clamp(35px,5vw,78px)/1.03 Georgia}p{color:#c2c8cb;max-width:680px;line-height:1.5}
header{position:sticky;top:0;z-index:1;padding:1em 0;background:#15191df7}header div{display:flex;gap:.5em;overflow-x:auto;scrollbar-width:thin}header a{flex:none;color:#eee;border:1px solid #ffffff42;border-radius:28px;padding:9px 15px;font-size:14px}
header div+div{margin-top:12px;background:#242a30;padding:4px;border-radius:12px;width:min(100%,440px);gap:2px}button{border:0;border-radius:9px;background:transparent;color:#fff;font:600 13px system-ui,sans-serif;padding:9px 3px;cursor:pointer;flex:1}button:hover{background:#3a434d}button[aria-pressed=true]{color:#211808;background:#ffcf54}
h2{margin:1.5em 0 .85em;font:normal clamp(24px,2.3vw,36px) Georgia}small{color:#ffcc57;font:500 13px system-ui,sans-serif;margin-left:1em}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:1.5em 1em}
section a{color:#f4f4f4;display:block;background:#242a30;border-radius:10px;overflow:hidden}section a:hover,header a:hover{color:#111;background:#ffcf54}
i{display:block;width:100%;aspect-ratio:1.6;background-size:300% 400%;background-position:var(--x) var(--y);background-repeat:no-repeat}
b{display:flex;justify-content:space-between;font-size:14px;gap:10px;padding:.8em 1em}b span{font-weight:500;opacity:.78}
@media(max-width:640px){nav{margin:2em 0}header a{font-size:13px}section{gap:.75em}}
</style>
<nav><a href="Fachadas.html">ORURO · BOLIVIA</a><a href="../Carnaval%20de%20Oruro.html#mapa-3d">Mapa animado ↗</a></nav>
<h1>Oruro a pie</h1>
<p>Explora ${points.length} puntos de la peregrinación. Elige hacia dónde mirar y abre una vista para caminar en 3D. Dentro del mapa puedes activar el carnaval o comparar las fachadas con Street View si tienes conexión.</p>
<header><div>${area.map(([m, name]) => '<a href="#m' + m + '">' + name + '</a>').join('')}</div>
<div role="group" aria-label="Hacia dónde mirar">
<button data-side="izquierda" aria-pressed="false">Izquierda</button>
<button data-side="" aria-pressed="true">Original</button>
<button data-side="derecha" aria-pressed="false">Derecha</button>
<button data-side="atras" aria-pressed="false">Atrás</button>
</div></header>
${area
  .map(([m, name], i) => {
    const ids = points
      .map(([at, label], idx) => ({ at, label, idx }))
      .filter((p) => p.at >= m && p.at < (area[i + 1]?.[0] ?? Infinity))
    return (
      '<h2 id="m' +
      m +
      '">' +
      name +
      '<small>' +
      ids.length +
      ' vistas</small></h2><section>' +
      ids
        .map(({ at, label, idx }) => {
          const x = (idx % 3) * 50,
            y = (Math.floor((idx % 12) / 3) * 100) / 3,
            sheet = 1 + Math.floor(idx / 12)
          return (
            '<a href="../Carnaval%20de%20Oruro.html#vista-' +
            (idx + 1) +
            '" aria-label="Caminar en ' +
            label +
            ', ' +
            at +
            ' metros"><i style="--x:' +
            x +
            '%;--y:' +
            y +
            '%;background-image:url(registro/' +
            sheet +
            '.jpg)"></i><b>' +
            label +
            '<span>3D ↗</span></b></a>'
          )
        })
        .join('') +
      '</section>'
    )
  })
  .join('')}
<p>El modelo interpreta referencias de distintas fechas. Las alturas y los materiales son estimados. Cartografía de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap y sus colaboradores</a>.</p>
<script>
const cards=Array.from(document.querySelectorAll('section a'),a=>[a,a.getAttribute('href')])
const buttons=document.querySelectorAll('button[data-side]')
for(const button of buttons)button.onclick=()=>{
  const side=button.dataset.side
  for(const b of buttons)b.setAttribute('aria-pressed',String(button===b))
  cards.forEach(([a,base],i)=>{
    a.href=base+(side?'-'+side:'')
    a.querySelector('i').style.backgroundImage='url(registro/'+(side?side+'-':'')+(1+Math.floor(i/12))+'.jpg)'
  })
}
</script>
</html>`
await writeFile('vistas/Oruro-a-pie.html', page)
