// Isolated top-down handling preview for Claude. No game scripts or local storage.
import {makeHelm, sails, setSail, stepHelm} from '../play/wind-study.js';

document.head.insertAdjacentHTML('beforeend', `<style>
body{margin:0;background:#122b30;color:#f8e9cc;font:16px system-ui}
main{max-width:690px;margin:auto;padding:10px}
h1{font:600 23px Georgia;margin:0 0 7px}
nav,section{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
button{font:inherit;min-height:46px;border:1px solid #80a7ab;border-radius:7px;padding:6px 10px;color:#fff2d8;background:#284b53;touch-action:none}
button[aria-pressed="true"]{background:#8a633b}
canvas{display:block;width:100%;height:clamp(142px,43vh,290px);border-radius:9px;background:#255b66}
p{margin:5px 0;min-height:1.3em;font-size:14px}section button{flex:1}
</style>`);
document.body.innerHTML = `<main><h1>Helm practice</h1><nav>
<button id="sail">Sail: Half</button><button id="storm" aria-pressed="false">Storm</button>
<button id="fast" aria-pressed="false">Fast Sail</button></nav>
<p id="bearing"></p><canvas id="sea" aria-label="Overhead view of the ship and the wind"></canvas>
<p id="status" role="status">Hold a turn to change course. Hold Anchor while turning for a pivot.</p>
<section><button id="left" aria-label="Turn left">Turn left</button><button id="anchor">Anchor</button>
<button id="right" aria-label="Turn right">Turn right</button></section></main>`;

const get = id => document.getElementById(id);
const canvas = get('sea'), ctx = canvas.getContext('2d');
const h = makeHelm(), wake = [];
const keys = new Map();
let set = 1, gust = false, fast = false, time = 0, prior = performance.now();
let messageUntil = 0;
get('sail').onclick = () => {
  set = (h.sail + 1) % 3;
  setSail(h, set);
};
for (const id of ['storm', 'fast']) get(id).onclick = () => {
  if (id === 'storm') gust = !gust;
  else fast = !fast;
  get(id).setAttribute('aria-pressed', String(id === 'storm' ? gust : fast));
};
for (const [id, value] of [['left', -1], ['right', 1], ['anchor', 0]]) {
  const b = get(id);
  const press = token => keys.set(token, value);
  const release = token => keys.delete(token);
  b.onpointerdown = e => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    press(e.pointerId);
  };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = e => release(e.pointerId);
  b.onkeydown = e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(id); }
  };
  b.onkeyup = b.onblur = () => release(id);
}
function resize() {
  const r = canvas.getBoundingClientRect(), density = Math.min(2, devicePixelRatio || 1);
  canvas.width = Math.max(1, Math.round(r.width * density));
  canvas.height = Math.max(1, Math.round(r.height * density));
  keys.clear();
}
window.addEventListener('resize', resize);
window.addEventListener('blur', () => keys.clear());
document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); });
resize();

function paint(bearing) {
  const {width: w, height: height} = canvas;
  const x = w / 2, y = height / 2, z = Math.min(w / 450, height / 220);
  ctx.fillStyle = gust ? '#254650' : '#2b6874';
  ctx.fillRect(0, 0, w, height);
  ctx.strokeStyle = gust ? '#719198' : '#55939b';
  ctx.lineWidth = Math.max(1, z);
  for (let i = 0; i < 45; i++) {
    const p = .16 * time * (gust ? 1.8 : 1);
    const px = ((i * 197 + p * Math.cos(bearing) - .28 * h.x) % w + w) % w;
    const py = ((i * 107 + p * Math.sin(bearing) - .28 * h.y) % height + height) % height;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + z * 23 * Math.cos(bearing), py + z * 23 * Math.sin(bearing));
    ctx.stroke();
  }
  for (const p of wake) {
    ctx.globalAlpha = Math.max(0, 1 - (time - p.t) / 700);
    ctx.fillStyle = '#b5dce0';
    ctx.beginPath();
    ctx.arc(x + (p.x - h.x) * .34 * z, y + (p.y - h.y) * .34 * z, z * 2, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(h.course);
  ctx.scale(z, z * (1 - Math.abs(h.heel) * .5));
  ctx.fillStyle = '#362e2c';
  ctx.beginPath();
  ctx.moveTo(32, 0);ctx.lineTo(12, 13);ctx.lineTo(-24, 11);
  ctx.lineTo(-30, 0);ctx.lineTo(-24, -11);ctx.lineTo(12, -13);
  ctx.closePath();ctx.fill();
  ctx.fillStyle = '#b68758';
  ctx.fillRect(-23, -7, 38, 14);
  ctx.fillStyle = '#ead6ac';
  const canvasWidth = [5, 14, 24][h.sail];
  const flick = h.luffing ? 4 * Math.sin(time / 27) : 0;
  ctx.beginPath();ctx.moveTo(-4, -canvasWidth * .64);
  ctx.quadraticCurveTo(22 + flick, 0, -4, canvasWidth * .64);
  ctx.lineTo(-8, canvasWidth * .64);ctx.lineTo(-8, -canvasWidth * .64);
  ctx.closePath();ctx.fill();
  ctx.restore();
}

function frame(now) {
  if (!document.hidden) {
    const dt = Math.min((now - prior) / 1000, .05);
    time += dt * 1000;
    const active = [...keys.values()];
    const rudder = Number(active.includes(1)) - Number(active.includes(-1));
    const anchor = active.includes(0);
    const bearing = .38;
    const events = stepHelm(h, dt, {sail: set, rudder, anchor, fast},
      {bearing, offshore: 1000, storm: gust ? .95 : 0, strength: gust ? 1.4 : .8, danger: gust});
    if (events.length) {
      get('status').textContent = {
        'reefed after overload': 'Too much canvas. The sail dropped to Half.',
        'pivot': 'Anchor pivot', 'caught wind': 'Sail filled',
        'third catch': 'Three clean wind catches'
      }[events.at(-1)];
      messageUntil = time + 2000;
    } else if (time > messageUntil) get('status').textContent = h.luffing ? 'Sail fluttering. Turn across the wind to fill it.' : 'Wind points down the turquoise streaks.';
    if (h.speed > 55 && time - (wake.at(-1)?.t ?? -Infinity) > 39) wake.push({t: time, x: h.x, y: h.y});
    while (wake.length && time - wake[0].t > 700) wake.shift();
    get('sail').textContent = 'Sail: ' + sails[h.sail];
    get('bearing').textContent = 'Speed ' + Math.round(h.speed) + ' · Mast load ' + Math.round(h.load * 100) + '%' + (fast && gust ? ' · Fast Sail paused in storm' : '');
    paint(bearing);
  }
  prior = now;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
