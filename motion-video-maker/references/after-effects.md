# After Effects: building with scripts

## Project structure

```
00 MAIN      one comp with the whole film
01 Scenes    one comp for each scene
02 Parts     things used more than once (cards, people, logo)
03 Sound     voice, music, effects
```

- Give every layer a name a person understands: "400 number", not "Shape Layer 12".
- Put the anchor point in the middle of the thing. Then scale and rotation work.
- Markers on the main comp with the spoken line.
- Save a new version for each big step: `name_v003_voice.aep`. Never overwrite an earlier version.

## ExtendScript is old JavaScript (ES3)

- No `let`, `const`, arrow functions, template strings, `Array.indexOf`, `map`, `forEach`, `JSON` or comma after the last list item.
- Use match names ("ADBE Position"), so it works in every interface language.
- Wrap the work in `app.beginUndoGroup()` and `app.endUndoGroup()`.
- Catch errors and write `e.message` and `e.line` to a log file.
- Save scripts as plain ASCII, or read them as UTF-8, or accents will break.

## Traps that cost time

| Trap | What to do |
|---|---|
| After `addProperty`, old references stop working | get the property again by name each time, above all for text animators |
| Easing arrays have different lengths | use `property.keyInTemporalEase(k).length`: Scale needs 2 or 3, Position needs 1 |
| Position keys overshoot in a curve | set spatial tangents to zero, unless you want a curve |
| Text is not centred | read `sourceRectAtTime`, set the anchor to the middle of that box, do it BEFORE adding animators |
| Long text leaves the frame | measure, wrap by words, make smaller, repeat |
| Parenting moves the layer | set the parent first, then the position, or use `setParentWithJump` |
| A missing font is replaced without a warning | check `app.fonts.getFontsByPostScriptName(name)` first |
| A layer is visible before it enters | set `inPoint` to the first key |
| Reverse or hidden sides in 3D look wrong | use the Classic 3D renderer for flat layers; check both sides |
| Shadow edges look cut | make the shadow comp much larger than the blur |
| Output templates differ on each computer | list `outputModule.templates`, pick one that exists |

## Keys with a soft landing

```js
function key(p, f0, v0, f1, v1, fps) {           // start fast, land soft
  var i, n, a, b;
  p.setValueAtTime(f0 / fps, v0); p.setValueAtTime(f1 / fps, v1);
  n = p.keyInTemporalEase(p.nearestKeyIndex(f0 / fps)).length; a = []; b = [];
  for (i = 0; i < n; i++) { a.push(new KeyframeEase(0, 20)); b.push(new KeyframeEase(0, 85)); }
  p.setTemporalEaseAtKey(p.nearestKeyIndex(f0 / fps), a, a);
  p.setTemporalEaseAtKey(p.nearestKeyIndex(f1 / fps), b, b);
}
```

## Text that arrives word by word

Add a text animator with Position [0, 0.6 x size, 0] and Opacity 0. Add a range selector: Based On = Words, Shape = Ramp Up. Key only Offset from -100 to 100, linear. See `animate()` in `scripts/build_video.jsx`.

## Running After Effects from the command line

Only when you have access to the user's computer. The user may have After Effects open with unsaved work, so never run a script in their window.

```
"C:/Program Files/Adobe/Adobe After Effects <year>/Support Files/AfterFX.com" -m -r "C:/full/path/job.jsx"
```

`-m` opens a separate copy. Start the job script with a guard:

```js
app.beginSuppressDialogs();
if (app.project && (app.project.file || app.project.numItems > 0)) { /* write to the log and stop */ }
```

Set `$.global.MVM_SETTINGS = "C:/path/settings.jsx"` before `$.evalFile(...)` of `build_video.jsx` to skip the file dialog. The result is in `$.global.MVM_RESULT` and starts with `OK` or `ERR`. Save to a NEW file name, then close without saving changes and quit.

On a Mac, use `osascript` with `DoScriptFile`. This one controls the open copy, so ask the user first.

## Checking without watching

1. Make a temporary comp with one frame from many times, one after another.
2. Render it small as an image sequence and join the images into one sheet.
3. Look at the sheet: cut text, empty frames, overlaps, wrong colours.
4. Also check the first and last frame of each scene.
5. Walk through all comps and count missing files and broken expressions.

Remove the temporary comp afterwards.

## Export

| Use | Settings |
|---|---|
| Master | ProRes 422 HQ, full size |
| YouTube | H.264, 1920x1080, 15 to 20 Mbps; 4K 45 to 60 Mbps |
| LinkedIn, Instagram, TikTok | H.264, 8 to 15 Mbps, AAC 320 kbps |
| Logo with transparency | ProRes 4444 with alpha, or WebM |
