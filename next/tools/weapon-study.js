// Isolated 028 canvas sketch. Uses neither the game clock nor saved voyage.
import {weapons, studyContact, guardStudy, guardCost, released, input} from '../play/weapon-study.js';

document.head.insertAdjacentHTML('beforeend', `<style>
body{margin:0;background:#172a29;color:#f2e5cb;font:16px system-ui}
main{max-width:730px;margin:auto;padding:10px 14px 14px}
h1{font:600 23px Georgia;margin:0 0 8px}
nav,section{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
select,button{font:inherit;min-height:46px;border-radius:8px;border:1px solid #759289;background:#294645;color:#fff1d8;padding:5px 10px}
button,canvas{touch-action:none} section{margin-top:8px} section button{flex:1}
canvas{display:block;width:100%;height:clamp(142px,43vh,270px);border:1px solid #6d8777;border-radius:8px}
p{margin:5px 0;font-size:14px;min-height:1.3em}meter{width:min(19vw,140px)}
</style>`);
document.body.innerHTML = `<main><h1>Weapon practice</h1>
<nav><select id="weapon" aria-label="Weapon"></select><button id="spar">Spar</button>
<label>Balance <meter id="balance" min="0" max="100" value="100"></meter></label></nav>
<p id="traits"></p><canvas id="arena" aria-label="Tap to place an opponent"></canvas>
<section><button id="strike">Strike · hold heavy</button><button id="defend">Hold guard · tap roll</button></section>
<p id="feedback" role="status">Tap the floor to place your opponent.</p></main>`;

const byId = id => document.getElementById(id);
const select = byId('weapon'), spar = byId('spar'), field = byId('arena'), ctx = field.getContext('2d');
for (const [id, info] of Object.entries(weapons)) select.add(new Option(info.name, id));
const weapon = () => weapons[select.value];
const note = text => { byId('feedback').textContent = text; };
const rad = Math.PI / 180;
const state = {distance: 7, angle: 0, balance: 100, poise: 100, combo: 0, until: 0, roll: -Infinity};
let time = 0, prior = performance.now(), fighting = false, nextSwing = Infinity;
function clear() {
  state.attack = state.strike = state.defend = null;
  state.combo = 0;
  state.roll = -Infinity;
}
function showTraits() {
  const {stronger, weaker} = weapon();
  byId('traits').textContent = stronger + '. ' + weaker + '.';
}
select.onchange = () => { clear(); state.balance = state.poise = 100; showTraits(); };
showTraits();
spar.onclick = () => {
  fighting = !fighting;
  spar.textContent = fighting ? 'Pause sparring' : 'Spar';
  spar.setAttribute('aria-pressed', String(fighting));
  nextSwing = fighting ? time + 1450 : Infinity;
};
const layout = () => ({x: field.width / 2, y: field.height * .86, scale: Math.min(field.width / 34, field.height / 17)});
field.onpointerdown = e => {
  const r = field.getBoundingClientRect(), {x, y, scale} = layout();
  const dx = (e.clientX - r.left) * field.width / r.width - x;
  const dz = y - (e.clientY - r.top) * field.height / r.height;
  state.distance = Math.max(1, Math.min(16, Math.hypot(dx, dz) / scale));
  state.angle = Math.max(-95, Math.min(95, Math.atan2(dx, dz) / rad));
  note('Opponent placed ' + state.distance.toFixed(1) + ' units away');
};
function resize() {
  const r = field.getBoundingClientRect(), ratio = Math.min(2, devicePixelRatio || 1);
  field.width = Math.max(1, Math.round(r.width * ratio));
  field.height = Math.max(1, Math.round(r.height * ratio));
}
window.addEventListener('resize', () => { clear(); resize(); });
window.addEventListener('blur', clear);
document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
resize();

function press(action, token) {
  if (state.strike || state.defend || state.attack || time - state.roll < 440) return false;
  state[action] = {token, start: time};
  return true;
}
function release(action, token, cancel) {
  const record = state[action];
  if (!record || record.token !== token) return;
  state[action] = null;
  const move = released(action, time - record.start, cancel);
  if (!move) return;
  if (move === "roll" && time - state.roll < 720) { note("Recovering from roll"); return; }
  const w = weapon();
  if (time > state.until) state.combo = 0;
  const s = move === 'heavy' ? w.heavy : w.light[state.combo];
  const cost = move === 'roll' ? input.rollCost : s.cost;
  if (state.balance < cost) { note('Low balance'); return; }
  state.balance -= cost;
  if (move === 'roll') { state.roll = time; note('Roll'); return; }
  state.attack = {s, start: time, done: false};
  state.combo = move === 'heavy' ? 0 : (state.combo + 1) % 3;
  state.until = time + s.duration + 620;
  note(s.name);
}
for (const action of ['strike', 'defend']) {
  const b = byId(action);
  b.onpointerdown = e => { e.preventDefault(); if (press(action, e.pointerId)) b.setPointerCapture(e.pointerId); };
  b.onpointerup = e => release(action, e.pointerId, false);
  b.onpointercancel = b.onlostpointercapture = e => release(action, e.pointerId, true);
  b.onkeydown = e => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    if (!e.repeat) press(action, 'key');
  };
  b.onkeyup = e => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    release(action, 'key', false);
  };
  b.onblur = () => release(action, 'key', true);
}

function tick(dt) {
  const a = state.attack;
  if (a) {
    const elapsed = time - a.start;
    if (!a.done && elapsed >= a.s.contact) {
      a.done = true;
      const hit = studyContact(a.s, state.distance, state.angle);
      if (hit) state.poise -= a.s.poise;
      note(a.s.name + (hit ? state.poise <= 0 ? ' · opponent staggered' : ' · hit' : ' · missed'));
      if (state.poise <= 0) { state.poise = 100; nextSwing += 500; }
    }
    if (elapsed >= a.s.duration) state.attack = null;
  }
  if (!state.attack && !state.defend && !state.strike) state.balance = Math.min(100, state.balance + dt * .016);
  if (time < nextSwing) return;
  const impact = nextSwing;
  nextSwing = time + 2200;
  if (state.distance > 8.1) return;
  if (impact - state.roll >= 90 && impact - state.roll < 340) { note('Evaded'); return; }
  const result = guardStudy(state.defend ? impact - state.defend.start : -1, state.angle, state.balance);
  if (result === 'parry') {
    state.balance -= input.parryCost;
    note('Parried');
  } else if (result === 'guard') {
    state.balance -= guardCost(1);
    note('Guarded');
  } else {
    clear();
    if (result === 'break') state.balance = 0;
    note(result === 'break' ? 'Guard broken' : 'Hit by the sparring partner');
  }
}

function draw() {
  const {x, y, scale} = layout();
  const a = state.attack, w = weapon();
  const s = a?.s ?? (state.strike && time - state.strike.start >= input.heavyAt ? w.heavy : w.light[state.combo]);
  ctx.fillStyle = '#254239';
  ctx.fillRect(0, 0, field.width, field.height);
  ctx.strokeStyle = '#587b6a';
  for (const r of [4, 8, 12, 16]) {
    ctx.beginPath();
    ctx.arc(x, y, r * scale, Math.PI, 2 * Math.PI);
    ctx.stroke();
  }
  const start = -Math.PI / 2 - s.arc / 2 * rad, end = -Math.PI / 2 + s.arc / 2 * rad;
  ctx.beginPath();
  ctx.arc(x, y, s.reach * scale, start, end);
  if (s.inner) ctx.arc(x, y, s.inner * scale, end, start, true);
  else ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = a?.done && time - a.start - s.contact < 80 ? '#edbf7c' : a ? '#5daba4' : '#508e7d';
  ctx.fill();
  const px = x + Math.sin(state.angle * rad) * state.distance * scale;
  const py = y - Math.cos(state.angle * rad) * state.distance * scale;
  ctx.beginPath();
  ctx.fillStyle = nextSwing - time <= 490 && state.distance <= 8.1 ? '#ffc050' : '#df8d7e';
  ctx.arc(px, py, .50 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.fillStyle = state.defend && time - state.defend.start >= input.guardAt ? '#9bd1ee' : '#efeade';
  ctx.arc(x, y, .50 * scale, 0, Math.PI * 2);
  ctx.fill();
  byId('balance').value = Math.floor(state.balance);
}

function frame(now) {
  if (!document.hidden) {
    const dt = Math.min(50, now - prior);
    time += dt;
    tick(dt);
    draw();
  }
  prior = now;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
