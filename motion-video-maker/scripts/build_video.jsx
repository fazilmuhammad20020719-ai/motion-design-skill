// MOTION VIDEO MAKER - builds an editable After Effects video from a short settings file.
// Run: File > Scripts > Run Script File > build_video.jsx, then pick a settings file (see the examples folder).
// Works in the OPEN project: adds one new folder, one undo step, never saves, changes nothing that is already there.
// Scene types: title, words, list, stat, compare, quote, media, end.
(function () {
var STYLES = {
  bold_lime:  {bg:"#FFFFFF", ink:"#0B0B0C", acc:"#C6F432", onAcc:"#0B0B0C", soft:"#77777D", card:"#F1F1EE", dark:"#0B0B0C", onDark:"#FFFFFF"},
  clean_blue: {bg:"#F2F5FA", ink:"#0E1B33", acc:"#2463EB", onAcc:"#FFFFFF", soft:"#6B768C", card:"#FFFFFF", dark:"#0E1B33", onDark:"#FFFFFF"},
  dark_tech:  {bg:"#0A0D12", ink:"#F4F7FA", acc:"#35E0C2", onAcc:"#06110F", soft:"#7D8896", card:"#1A2029", dark:"#141A23", onDark:"#F4F7FA"},
  warm_story: {bg:"#FAF3E8", ink:"#33231A", acc:"#C94F20", onAcc:"#FFF8F0", soft:"#8A7364", card:"#FFFFFF", dark:"#33231A", onDark:"#FAF3E8"},
  luxury:     {bg:"#12100E", ink:"#F3ECE0", acc:"#C9A35C", onAcc:"#12100E", soft:"#8F8678", card:"#231E19", dark:"#000000", onDark:"#F3ECE0"},
  pop_pink:   {bg:"#FFE9F1", ink:"#2B0A3D", acc:"#E0256A", onAcc:"#FFFFFF", soft:"#8E6689", card:"#FFFFFF", dark:"#2B0A3D", onDark:"#FFFFFF"}
};
var FORMATS = {"16:9":[1920,1080], "9:16":[1080,1920], "1:1":[1080,1080], "4:5":[1080,1350]};
var BOLD = ["Inter-Bold","SegoeUI-Bold","HelveticaNeue-Bold","Arial-BoldMT"], REG = ["Inter-Regular","SegoeUI","HelveticaNeue","ArialMT"];

// ---------- settings
function readVideo(f) { f.encoding = "UTF-8"; if (!f.open("r")) throw new Error("Cannot read " + f.fsName); var s = f.read(); f.close(); var VIDEO = null; eval(s); return VIDEO; }
var file = $.global.MVM_SETTINGS ? new File($.global.MVM_SETTINGS) : File.openDialog("Choose a video settings file", "*.jsx");
if (!file) return;
var V, S = {}, k, size, W, H, FPS, U, SAFE, cx, cy, FB, FR, ROOT, MEDIA = {}, CUES = [], proj = app.project;
function has(n) { try { var r = app.fonts.getFontsByPostScriptName(n); return r && r.length > 0; } catch (e) { return true; } }
function pick(list) { for (var i = 0; i < list.length; i++) if (has(list[i])) return list[i]; return list[list.length - 1]; }
function setup() {
  V = readVideo(file);
  if (!V || !V.scenes || !V.scenes.length) throw new Error("The settings file needs VIDEO = { scenes: [ ... ] }");
  var base = STYLES[V.style || "bold_lime"]; if (!base) throw new Error("Unknown style: " + V.style);
  for (k in base) S[k] = base[k]; if (V.colors) for (k in V.colors) S[k] = V.colors[k];
  size = FORMATS[V.format || "16:9"]; if (!size) throw new Error("Unknown format: " + V.format);
  W = size[0]; H = size[1]; FPS = V.fps || 30; U = Math.min(W, H) / 1080; SAFE = W * (W > H ? 0.78 : 0.84); cx = W / 2; cy = H / 2;
  FB = pick((V.fontBold ? [V.fontBold] : []).concat(BOLD)); FR = pick((V.fontRegular ? [V.fontRegular] : []).concat(REG));
}

// ---------- helpers
function t(f) { return f / FPS; }
function rgb(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
function tr(l, n) { return l.property("ADBE Transform Group").property(n); }
function pos(l) { return tr(l, "ADBE Position"); } function sca(l) { return tr(l, "ADBE Scale"); } function opa(l) { return tr(l, "ADBE Opacity"); }
// keys = [[frame, value, ease], ...]. ease: "o" lands soft (default), "i" starts soft, "io" both, "l" linear
function K(p, keys) {
  var i, d, n = keys.length, spatial = p.propertyValueType === PropertyValueType.TwoD_SPATIAL || p.propertyValueType === PropertyValueType.ThreeD_SPATIAL;
  for (i = 0; i < n; i++) p.setValueAtTime(t(keys[i][0]), keys[i][1]);
  for (i = 0; i < n; i++) {
    var q = p.nearestKeyIndex(t(keys[i][0])), a = keys[i][2] || "o", b = i < n - 1 ? (keys[i + 1][2] || "o") : "o", dims = p.keyInTemporalEase(q).length, e1 = [], e2 = [];
    if (spatial) { var z = p.value.length === 3 ? [0, 0, 0] : [0, 0]; p.setSpatialTangentsAtKey(q, z, z); }
    if (a === "l" && (b === "l" || i === n - 1)) { p.setInterpolationTypeAtKey(q, KeyframeInterpolationType.LINEAR); continue; }
    for (d = 0; d < dims; d++) { e1.push(new KeyframeEase(0, a === "i" ? 20 : 85)); e2.push(new KeyframeEase(0, b === "o" ? 20 : 70)); }
    p.setTemporalEaseAtKey(q, e1, e2);
  }
}
function newComp(name, frames, fold) { var c = proj.items.addComp(name, W, H, 1, t(frames), FPS); c.parentFolder = fold; c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90; return c; }
function shape(C, name) { var l = C.layers.addShape(); l.name = name; tr(l, "ADBE Anchor Point").setValue([0, 0]); l.motionBlur = true; return l; }
function grp(l) { return l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group"); }
function rect(C, name, x, y, w, h, r, col) {
  var l = shape(C, name), g = grp(l), q = g.addProperty("ADBE Vector Shape - Rect");
  q.property("ADBE Vector Rect Size").setValue([w, h]); q.property("ADBE Vector Rect Roundness").setValue(r);
  g.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(rgb(col)); pos(l).setValue([x, y]); return l;
}
function line(C, name, pts, w, col) { // line that can draw on: key the returned trim (End, 0 to 100)
  var l = shape(C, name), g = grp(l), s = new Shape(); s.vertices = pts; s.closed = false;
  g.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(s);
  var q = g.addProperty("ADBE Vector Graphic - Stroke"); q.property("ADBE Vector Stroke Color").setValue(rgb(col)); q.property("ADBE Vector Stroke Width").setValue(w); q.property("ADBE Vector Stroke Line Cap").setValue(2); q.property("ADBE Vector Stroke Line Join").setValue(2);
  pos(l).setValue([0, 0]); return {l: l, trim: g.addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End")};
}
function setText(l, str, sz, col, bold, left) {
  var p = l.property("ADBE Text Properties").property("ADBE Text Document"), d = p.value; d.resetCharStyle(); d.resetParagraphStyle();
  d.text = str; d.font = bold ? FB : FR; d.fontSize = sz; d.applyFill = true; d.fillColor = rgb(col); d.applyStroke = false; d.tracking = bold ? -30 : -10; d.autoLeading = false; d.leading = sz * (bold ? 1.08 : 1.25);
  d.justification = left ? ParagraphJustification.LEFT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY; p.setValue(d);
}
// Text that wraps, then shrinks until it fits. Returns {l: layer, w, h, fs}. Anchor = middle of the block (left: middle of the left edge).
function text(C, name, str, sz, col, o) {
  o = o || {}; var maxW = o.w || SAFE, maxL = o.lines || 3, bold = o.bold !== false, l = C.layers.addText("x"), words = String(str).split(" "), out, i, cur, test, r, tries = 0, wide; l.name = name;
  function width(s) { setText(l, s, sz, col, bold, o.left); return l.sourceRectAtTime(0, false).width; }
  function wrap(lim) {
    out = []; cur = ""; wide = false;
    for (i = 0; i < words.length; i++) { test = cur ? cur + " " + words[i] : words[i]; if (cur && width(test) > lim) { out.push(cur); cur = words[i]; } else cur = test; if (width(cur) > lim) wide = true; }
    out.push(cur); return out;
  }
  while (true) { wrap(maxW); if ((out.length <= maxL && !wide) || ++tries > 30) break; sz *= 0.93; }
  if (out.length > 1 && !wide) { // even line lengths: the narrowest block with the same number of lines
    var best = out, lim; for (lim = maxW * 0.95; lim > maxW * 0.4; lim -= maxW * 0.05) { wrap(lim); if (out.length > best.length || wide) break; best = out; } out = best;
  }
  setText(l, out.join("\r"), sz, col, bold, o.left); r = l.sourceRectAtTime(0, false);
  tr(l, "ADBE Anchor Point").setValue([o.left ? r.left : r.left + r.width / 2, r.top + r.height / 2]); l.motionBlur = true;
  return {l: l, w: r.width, h: r.height, fs: sz};
}
function at(T, x, y) { pos(T.l || T).setValue([x, y]); return T; }
// Words arrive one after another. props = the look BEFORE they arrive.
function animate(l, f0, f1, props) {
  var root = l.property("ADBE Text Properties").property("ADBE Text Animators"), q; root.addProperty("ADBE Text Animator").name = "Reveal";
  for (q in props) { root.property("Reveal").property("ADBE Text Animator Properties").addProperty(q); root.property("Reveal").property("ADBE Text Animator Properties").property(q).setValue(props[q]); }
  root.property("Reveal").property("ADBE Text Selectors").addProperty("ADBE Text Selector");
  var s = root.property("Reveal").property("ADBE Text Selectors").property(1), ad = s.property("ADBE Text Range Advanced");
  ad.property("ADBE Text Range Type2").setValue(3); ad.property("ADBE Text Range Shape").setValue(2); // 3 = words, 2 = ramp up
  K(s.property("ADBE Text Percent Offset"), [[f0, -100, "l"], [f1, 100, "l"]]);
}
function rise(T, f0, frames) { animate(T.l, f0, f0 + frames, {"ADBE Text Position 3D": [0, T.fs * 0.6, 0], "ADBE Text Opacity": 0}); }
function pop(l, f, s) { s = s || 100; l.inPoint = t(f); K(sca(l), [[f, [s * 0.4, s * 0.4]], [f + 7, [s * 1.06, s * 1.06]], [f + 12, [s, s], "io"]]); }
function slideUp(l, f, d) { var p = pos(l).value; l.inPoint = t(f); K(pos(l), [[f, [p[0], p[1] + d]], [f + 14, [p[0], p[1]]]]); K(opa(l), [[f, 0], [f + 6, 100]]); }
function cue(type, f) { CUES.push([type, Math.round(f)]); }
function nWords(s) { return String(s).split(" ").length; }
function ground(C, s) { var col = s.bg || (s.dark ? S.dark : S.bg); rect(C, "BACKGROUND", cx, cy, W + 8, H + 8, 0, col).motionBlur = false; return {ink: s.ink || (s.dark ? S.onDark : S.ink), soft: S.soft}; }
function push(C) { // everything except the background grows 100 > 103 %
  var n = C.layers.addNull(C.duration), i; n.name = "CAMERA PUSH"; tr(n, "ADBE Anchor Point").setValue([0, 0]); pos(n).setValue([cx, cy]); n.moveToBeginning();
  for (i = 2; i <= C.numLayers; i++) if (C.layer(i).name !== "BACKGROUND" && !C.layer(i).parent) C.layer(i).parent = n;
  K(sca(n), [[0, [100, 100], "l"], [Math.round(C.duration * FPS), [103, 103], "l"]]);
}

// ---------- scene types. g = first frame of the scene in the film (only used for sounds)
var MAKE = {
  title: function (C, s, g) {
    var c = ground(C, s), n = nWords(s.text), a = text(C, "TITLE", s.text, 150 * U, c.ink, {lines: H > W ? 5 : 3}), b = s.sub ? text(C, "SUBTITLE", s.sub, 60 * U, c.soft, {lines: 3, bold: false}) : null, gap = 52 * U, tot = a.h + (b ? gap + b.h : 0);
    at(a, cx, cy - tot / 2 + a.h / 2); rise(a, -4, 14 + n * 3); cue("whoosh", g + 2);
    if (b) { at(b, cx, cy + tot / 2 - b.h / 2); rise(b, 14 + n * 3, 16); }
  },
  words: function (C, s, g) { // one word or phrase per beat, hard swap
    var beat = s.beat || 20, n = s.items.length, i, f, look, b, l, looks = [[S.bg, S.ink], [S.acc, S.onAcc], [S.dark, S.onDark]], end = Math.round(C.duration * FPS);
    for (i = 0; i < n; i++) {
      f = i * beat; look = looks[i % 3]; b = rect(C, "BACKGROUND", cx, cy, W + 8, H + 8, 0, look[0]); l = at(text(C, "WORD " + s.items[i], s.items[i], 260 * U, look[1], {lines: 3}), cx, cy).l;
      b.motionBlur = false; b.inPoint = l.inPoint = t(f); b.outPoint = l.outPoint = t(i === n - 1 ? end : f + beat);
      K(sca(l), [[f, [112, 112]], [f + 9, [100, 100]]]); cue("thud", g + f);
    }
  },
  list: function (C, s, g) {
    var c = ground(C, s), n = s.items.length, h = Math.min(132 * U, H * 0.62 / n), gap = h * 0.18, hd = s.text ? text(C, "HEADING", s.text, 92 * U, c.ink, {lines: 2}) : null, hh = hd ? hd.h + 72 * U : 0, w = Math.min(SAFE, 1200 * U), tot = hh + n * h + (n - 1) * gap, top = cy - tot / 2, i, f, y, x0 = -w / 2 + h * 0.55, step = s.step || 12, f0 = hd ? 20 : 4, card, tl, bx, ck;
    if (hd) { at(hd, cx, top + hd.h / 2); rise(hd, -4, 18); cue("whoosh", g + 2); }
    for (i = 0; i < n; i++) {
      y = top + hh + i * (h + gap) + h / 2; f = f0 + i * step;
      card = rect(C, "CARD " + (i + 1), cx, y, w, h, h * 0.22, S.card); bx = rect(C, "BOX " + (i + 1), 0, 0, h * 0.52, h * 0.52, h * 0.14, S.acc);
      ck = line(C, "CHECK " + (i + 1), [[-h * 0.12, 0], [-h * 0.03, h * 0.09], [h * 0.13, -h * 0.09]], h * 0.055, S.onAcc); tl = text(C, "TEXT " + (i + 1), s.items[i], h * 0.4, S.ink, {w: w - h * 1.5, lines: 1, left: true}).l;
      tl.parent = card; bx.parent = card; ck.l.parent = card; pos(tl).setValue([x0 + h * 0.55, 0]); pos(bx).setValue([x0, 0]); pos(ck.l).setValue([x0, 0]);
      slideUp(card, f, 70 * U); tl.inPoint = t(f); K(opa(tl), [[f + 1, 0], [f + 8, 100]]); pop(bx, f + 6); ck.l.inPoint = t(f + 9); K(ck.trim, [[f + 9, 0], [f + 16, 100]]); cue("pop", g + f + 6);
    }
  },
  stat: function (C, s, g) { // number rolls up to its value
    var c = ground(C, s), dec = s.decimals || 0, from = s.from || 0, i, R = 24;
    function fmt(v) { var p = v.toFixed(dec).split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return (s.prefix || "") + p.join(".") + (s.suffix || ""); }
    var box = rect(C, "NUMBER BOX", cx, cy, 10, 10, 46 * U, S.acc), a = text(C, "NUMBER", fmt(s.value), 330 * U, S.onAcc, {lines: 1, w: SAFE * 0.86}), b = text(C, "LABEL", s.label, 66 * U, c.ink, {lines: 3}), bh = a.h + 130 * U, gap = 64 * U, tot = bh + gap + b.h, y = cy - tot / 2 + bh / 2;
    box.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property(1).property("ADBE Vector Rect Size").setValue([a.w + 130 * U, bh]); at(box, cx, y); at(a, cx, y); at(b, cx, cy + tot / 2 - b.h / 2);
    pop(box, 0); pop(a.l, 0); rise(b, 16, 18); cue("thud", g + 3);
    var p = a.l.property("ADBE Text Properties").property("ADBE Text Document"), d = p.value;
    for (i = 0; i <= R; i++) { d.text = fmt(from + (s.value - from) * (1 - Math.pow(1 - i / R, 3))); p.setValueAtTime(t(i), d); }
  },
  compare: function (C, s, g) { // old value is crossed out, new value pops
    var c = ground(C, s), lab = s.label ? text(C, "LABEL", s.label, 60 * U, c.ink, {lines: 2, bold: false}) : null, a = text(C, "BEFORE", s.before, 140 * U, c.soft, {lines: 2}), bx = rect(C, "AFTER BOX", cx, cy, 10, 10, 40 * U, S.acc), b = text(C, "AFTER", s.after, 200 * U, S.onAcc, {lines: 2, w: SAFE * 0.84}), bh = b.h + 110 * U, gap = 60 * U, lh = lab ? lab.h + gap : 0, top = cy - (lh + a.h + gap + bh) / 2, ya = top + lh + a.h / 2, yb = ya + a.h / 2 + gap + bh / 2;
    bx.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property(1).property("ADBE Vector Rect Size").setValue([b.w + 130 * U, bh]);
    if (lab) { at(lab, cx, top + lab.h / 2); rise(lab, -4, 16); } at(a, cx, ya); rise(a, 6, 14); cue("whoosh", g + 4);
    var st = line(C, "STRIKE", [[cx - a.w / 2 - 24 * U, ya], [cx + a.w / 2 + 24 * U, ya]], 14 * U, c.ink); st.l.inPoint = t(30); K(st.trim, [[30, 0], [39, 100]]); cue("whoosh", g + 30);
    at(bx, cx, yb); at(b, cx, yb); pop(bx, 40); pop(b.l, 40); cue("thud", g + 41);
  },
  quote: function (C, s, g) { // words fill from grey to full colour
    var c = ground(C, s), a = text(C, "QUOTE", s.text, 104 * U, c.ink, {lines: H > W ? 8 : 5}), b = s.name ? text(C, "NAME", s.name, 46 * U, c.soft, {lines: 2, bold: false}) : null, gap = 60 * U, bar = 14 * U, tot = bar + gap + a.h + (b ? gap + b.h : 0), top = cy - tot / 2, len = Math.round(Math.min(nWords(s.text) * 6, C.duration * FPS * 0.6)), ln = rect(C, "ACCENT BAR", cx, top + bar / 2, 130 * U, bar, bar / 2, S.acc);
    at(a, cx, top + bar + gap + a.h / 2); K(sca(ln), [[0, [0, 100]], [12, [100, 100]]]); K(opa(a.l), [[0, 0], [6, 100]]); animate(a.l, 4, 4 + len, {"ADBE Text Fill Color": rgb(c.soft)}); cue("whoosh", g + 2);
    if (b) { at(b, cx, cy + tot / 2 - b.h / 2); rise(b, 12 + len, 14); }
  },
  media: function (C, s, g) { // image or video in a rounded frame, with a caption
    var c = ground(C, s), cap = s.text ? text(C, "CAPTION", s.text, 76 * U, c.ink, {lines: 2}) : null, gap = 60 * U, mh = H * (H > W ? 0.6 : 0.64), mw = H > W ? SAFE : Math.min(SAFE, mh * 16 / 9), tot = mh + (cap ? gap + cap.h : 0), y = cy - tot / 2 + mh / 2, f = s.file ? findFile(s.file) : null, l, q = 100;
    if (f) {
      l = C.layers.add(importOnce(f)); l.name = "MEDIA"; l.motionBlur = true; if (l.hasAudio) l.audioEnabled = false;
      var sw = l.source.width, sh = l.source.height, sc = Math.max(mw / sw, mh / sh), hw = mw / sc / 2, hh = mh / sc / 2, r = 36 * U / sc, z = r * 0.5523, x0 = sw / 2 - hw, x1 = sw / 2 + hw, y0 = sh / 2 - hh, y1 = sh / 2 + hh, m = new Shape();
      m.vertices = [[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r]];
      m.inTangents = [[-z, 0], [0, 0], [0, -z], [0, 0], [z, 0], [0, 0], [0, z], [0, 0]]; m.outTangents = [[0, 0], [z, 0], [0, 0], [0, z], [0, 0], [-z, 0], [0, 0], [0, -z]]; m.closed = true;
      l.property("ADBE Mask Parade").addProperty("ADBE Mask Atom").property("ADBE Mask Shape").setValue(m); at(l, cx, y); q = sc * 100;
    } else { l = rect(C, "PUT YOUR IMAGE OR VIDEO HERE", cx, y, mw, mh, 36 * U, S.card); var ph = text(C, "placeholder note", "Your image or video", 46 * U, S.soft, {lines: 1, bold: false}).l; ph.parent = l; pos(ph).setValue([0, 0]); }
    K(sca(l), [[0, [q * 1.12, q * 1.12]], [16, [q, q]]]); K(opa(l), [[0, 0], [7, 100]]); cue("whoosh", g);
    if (cap) { at(cap, cx, cy + tot / 2 - cap.h / 2); rise(cap, 12, 18); }
  },
  end: function (C, s, g) { // logo or name, tagline, button. Then it stays still.
    var c = ground(C, s), f = s.logo ? findFile(s.logo) : null, a, ah, q = 100;
    if (f) { a = C.layers.add(importOnce(f)); a.name = "LOGO"; q = Math.min(SAFE * 0.6 / a.source.width, 300 * U / a.source.height) * 100; ah = a.source.height * q / 100; }
    else { a = text(C, "NAME", s.name || V.name, 210 * U, c.ink, {lines: 2}); ah = a.h; a = a.l; }
    var b = s.text ? text(C, "TAGLINE", s.text, 66 * U, c.ink, {lines: 3, bold: false}) : null, gap = 58 * U, bh = 120 * U, bt = s.button ? rect(C, "BUTTON", cx, cy, 10, bh, bh / 2, S.acc) : null, d = bt ? text(C, "BUTTON TEXT", s.button, 50 * U, S.onAcc, {lines: 1, w: SAFE * 0.8}) : null, y = cy - (ah + (b ? gap + b.h : 0) + (d ? gap + bh : 0)) / 2;
    at(a, cx, y + ah / 2); pop(a, 0, q); cue("thud", g + 3); cue("chime", g + 8); y += ah + gap;
    if (b) { at(b, cx, y + b.h / 2); rise(b, 14, 18); y += b.h + gap; }
    if (d) { bt.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property(1).property("ADBE Vector Rect Size").setValue([d.w + 110 * U, bh]); at(bt, cx, y + bh / 2); at(d, cx, y + bh / 2); pop(bt, 28); pop(d.l, 28); cue("pop", g + 28); }
  }
};

// ---------- files
function findFile(p) { var f = new File(file.parent.fsName + "/" + p); if (!f.exists) f = new File(p); if (!f.exists) throw new Error("File not found: " + p); return f; }
function importOnce(f) { if (!MEDIA[f.fsName]) { MEDIA[f.fsName] = proj.importFile(new ImportOptions(f)); MEDIA[f.fsName].parentFolder = ROOT; } return MEDIA[f.fsName]; }
function level(l) { return l.property("ADBE Audio Group").property("ADBE Audio Levels"); }

// ---------- build
function build() {
  setup(); var nm = V.name || "VIDEO", list = [], g = 0, i, s, C, n, total, l;
  ROOT = proj.items.addFolder(nm + " " + (V.format || "16:9").replace(":", "x")); var F2 = proj.items.addFolder("Scenes"); F2.parentFolder = ROOT;
  for (i = 0; i < V.scenes.length; i++) {
    s = V.scenes[i]; if (!MAKE[s.type]) throw new Error("Scene " + (i + 1) + ": unknown type " + s.type);
    n = Math.round((s.type === "words" && !s.sec ? s.items.length * (s.beat || 20) / FPS : (s.sec || 3)) * FPS);
    C = newComp("S" + (i < 9 ? "0" : "") + (i + 1) + " " + s.type, n, F2); MAKE[s.type](C, s, g); if (s.type !== "words") push(C); list.push([C, g, s]); g += n;
  }
  total = g; var M = newComp(nm + " MAIN", total, ROOT);
  for (i = list.length - 1; i >= 0; i--) { l = M.layers.add(list[i][0]); l.startTime = t(list[i][1]); if (list[i][2].vo) M.markerProperty.setValueAtTime(t(list[i][1]), new MarkerValue(list[i][2].vo)); }
  for (i = 1; i < list.length; i++) if (list[i][2].cut === "wipe") { // a coloured panel covers the cut, then leaves
    var f = list[i][1]; l = rect(M, "WIPE " + (i + 1), cx, cy, W * 1.1, H + 8, 0, S.acc); l.inPoint = t(f - 9); l.outPoint = t(f + 11);
    K(pos(l), [[f - 9, [-W * 0.6, cy]], [f - 1, [cx, cy], "i"], [f + 1, [cx, cy], "l"], [f + 10, [W * 1.6, cy]]]); cue("whoosh", f - 7);
  }
  if (V.sfx) { // the folder made by make_sfx.js
    var X = newComp("SFX (all effects)", total, ROOT), DB = {whoosh: -19, pop: -16, thud: -11, chime: -18};
    for (i = 0; i < CUES.length; i++) { l = X.layers.add(importOnce(findFile(V.sfx + "/" + CUES[i][0] + ".wav"))); l.name = CUES[i][0] + " at frame " + CUES[i][1]; l.startTime = t(CUES[i][1]); level(l).setValue([DB[CUES[i][0]], DB[CUES[i][0]]]); }
    M.layers.add(X);
  }
  if (V.music) { l = M.layers.add(importOnce(findFile(V.music))); l.name = "MUSIC"; var v = V.musicDb !== undefined ? V.musicDb : (V.voice ? -19 : -10); K(level(l), [[0, [v, v], "l"], [total - FPS, [v, v], "l"], [total - 1, [-60, -60], "l"]]); }
  if (V.voice) { l = M.layers.add(importOnce(findFile(V.voice))); l.name = "VOICE-OVER"; l.startTime = t(V.voiceStart === undefined ? 6 : V.voiceStart); }
  if (!$.global.MVM_SETTINGS) M.openInViewer();
  return M.name + " | " + (Math.round(total / FPS * 100) / 100) + " s | fonts " + FB + ", " + FR;
}
var msg; app.beginUndoGroup("Build video");
try { msg = "OK " + build(); } catch (e) { msg = "ERR " + e.message + " (line " + e.line + ")"; }
app.endUndoGroup(); $.global.MVM_RESULT = msg;
if (msg.indexOf("ERR") === 0 && !$.global.MVM_SETTINGS) alert("The video was not finished.\n" + msg + "\n\nUse Edit > Undo once, fix the settings file and run again.");
})();
