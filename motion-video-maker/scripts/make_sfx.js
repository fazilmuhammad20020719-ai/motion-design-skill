// Makes four original sound effects (48 kHz, 24-bit WAV). No downloads, no extra packages.
// Run: node make_sfx.js [output folder]     default: the sfx folder next to this file
const fs = require('fs'), path = require('path'), SR = 48000, TAU = Math.PI * 2, out = process.argv[2] || path.join(__dirname, 'sfx');
let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hit = (a, d) => x => Math.min(1, x * a) * Math.exp(-x * d); // a = attack speed, d = decay speed
const noise = (fc, q, env) => { let lo = 0, bp = 0; return x => { const f = 2 * Math.sin(Math.PI * Math.min(7500, fc(x)) / SR), n = rnd() * 2 - 1; lo += f * bp; bp += f * (n - lo - q * bp); return bp * env(x); }; };
const sound = (sec, ...parts) => { const n = Math.round(sec * SR), a = new Float64Array(n); for (const [start, gain, fn] of parts) for (let i = Math.round(start * SR); i < n; i++) a[i] += gain * fn(i / SR - start); return a; };
const bell = f => x => (Math.sin(TAU * f * x) + .3 * Math.sin(TAU * f * 2.76 * x) * Math.exp(-x * 14)) * hit(800, 3.5)(x);
const SOUNDS = {
  whoosh: sound(.45, [0, 1, noise(x => 500 * 5.2 ** (x / .45), .7, x => { const u = Math.min(1, x / .45); return u < .5 ? (u / .5) ** 2 : ((1 - u) / .5) ** 1.6; })]),
  pop: sound(.22, [0, 1, x => Math.sin(TAU * (420 * x + 460 * (x - (1 - Math.exp(-35 * x)) / 35))) * hit(900, 26)(x)]),
  thud: sound(.6, [0, 1, x => Math.sin(TAU * (50 * x + 2.7 * (1 - Math.exp(-30 * x)))) * hit(700, 10)(x)], [0, .8, noise(() => 420, .9, hit(900, 42))]),
  chime: sound(1.8, ...[523.25, 659.25, 783.99].map((f, i) => [i * .07, .8 - .15 * i, bell(f)]))
};
function room(a, shift) { // a small room, so all sounds share one space
  const n = a.length + 24000, o = new Float64Array(n);
  [887, 1013, 1187, 1327].forEach((d0, q) => { const d = d0 + shift, b = new Float64Array(d); let j = 0, lp = 0; for (let i = 0; i < n; i++) { const y = b[j]; lp += .38 * (y - lp); b[j] = (a[i] || 0) + lp * .72; o[i] += (q % 2 ? -1 : 1) * y / 4; j = (j + 1) % d; } });
  for (let i = 0; i < n; i++) o[i] = ((a[i] || 0) + o[i] * .3) * Math.min(1, (n - i) / 2400);
  return o;
}
function write(file, L, R) {
  const n = L.length, b = Buffer.alloc(44 + n * 6); let pk = 1e-9;
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 6, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 6, 28); b.writeUInt16LE(6, 32); b.writeUInt16LE(24, 34); b.write('data', 36); b.writeUInt32LE(n * 6, 40);
  for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  for (let i = 0; i < n; i++) { b.writeIntLE(Math.round(L[i] / pk * .6 * 8388607), 44 + i * 6, 3); b.writeIntLE(Math.round(R[i] / pk * .6 * 8388607), 47 + i * 6, 3); }
  fs.writeFileSync(file, b);
}
fs.mkdirSync(out, { recursive: true });
for (const [name, a] of Object.entries(SOUNDS)) { write(path.join(out, name + '.wav'), room(a, 0), room(a, 29)); console.log('made ' + name + '.wav'); }
