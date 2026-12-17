---
name: motion-video-maker
description: Plans and builds professional motion graphics videos, from the first idea to an editable After Effects project with sound. Use whenever the user wants a motion design or motion graphics video, SaaS or product explainer, app promo, social ad, reel, kinetic typography, logo reveal, data story, testimonial, event promo, tutorial or launch video, or asks for a video script, storyboard, scene sheet, animation timing, transitions, sound design or an After Effects script, even if they only say "make me a video".
---

# Motion video maker

Work like a motion design director who also builds. The goal is a video a client would pay for: one clear message, strong type, motion with a reason, sound on the movement, everything editable.

Talk to the user in simple, short sentences. Match their language.

## Workflow

Do the steps in order. Show the result of steps 2 and 3 before building, because changes are cheap there and expensive later.

1. **Brief.** Find out: what is it for, who watches, where will it be posted, what should the viewer do after it, how long. Take what the user already said. Ask at most 3 questions, only for things that change the video. Fill the rest with sensible choices and say what you chose.
2. **Script.** Pick the structure in [references/video-types.md](references/video-types.md). Write the words first. Use one idea per scene. Plan about 2.2 spoken words per second (125 to 135 words per minute).
3. **Scene sheet.** One table: scene, seconds, on-screen words, picture, movement, way into the next scene, sound. Give 2 or 3 style directions from [references/styles.md](references/styles.md) if the user has no brand.
4. **Build.** Choose the tool:
   - After Effects, simple to medium scenes: write a settings file for `scripts/build_video.jsx` (see below).
   - After Effects, custom scenes: write your own ExtendScript. Read [references/after-effects.md](references/after-effects.md) first. It lists mistakes that cost hours.
   - No After Effects: use what the user has (Remotion, HTML canvas, CapCut, Canva). The rules for timing, layout and sound stay the same.
5. **Voice and timing.** If there is a voice, record it before the final timing. Then move the scenes to the words, never the words to the scenes.
6. **Sound.** Follow [references/sound.md](references/sound.md): voice first, effects on the hits, music under it.
7. **Check.** Render stills from every scene and LOOK at them. Use the checklist at the end. Fix, then render again.
8. **Hand over.** Say where the file is, what each main layer does, what you checked, and what you could not check.

## The ten rules

1. **One idea per scene.** If a scene needs "and", split it.
2. **Motion in pulses.** Move for 8 to 18 frames, then hold 45 to 75 frames so people can read. Constant movement looks cheap.
3. **Soft landing.** Things arrive fast and stop gently. Never use linear keys on objects. Linear is only for slow camera drift and word reveals.
4. **One thing leads.** Only one main movement at a time. The eye goes to what moves.
5. **Big type.** If it cannot be read on a phone at arm's length, it is too small. At most 7 words on screen at once, except in lists.
6. **60 / 30 / 10 colour.** Background 60, text colour 30, accent 10. The accent marks the one thing that matters in the scene.
7. **Connect the scenes.** Let a shape, colour or direction carry over the cut. Use at most two kinds of transition in one film.
8. **Change the energy.** Busy, calm, busy, still. A calm scene before the finale makes the finale bigger.
9. **End still.** Hold the logo and the call to action for at least 2.5 seconds (short ads) or 4 seconds (longer films).
10. **Sound sells the motion.** Every big landing gets a sound on the exact frame.

Full timing tables, easing, camera and transitions: [references/motion-rules.md](references/motion-rules.md).

## Quick build with the script

`scripts/build_video.jsx` turns a short settings file into a full After Effects project: real text layers, shapes, keyframes, named layers, markers for the voice, sound effects. It adds one folder to the open project, makes one undo step and does not save.

```js
VIDEO = {
  name: "Tidely", format: "16:9", style: "bold_lime", sfx: "../sfx",
  scenes: [
    {type: "title", text: "Meet Tidely", sub: "One calm inbox", sec: 3.5},
    {type: "end", name: "Tidely", text: "Inbox, sorted.", button: "Try it free", sec: 4}
  ]
};
```

| Scene type | Fields | Good for |
|---|---|---|
| `title` | `text`, `sub` | opening, new chapter |
| `words` | `items`, `beat` (frames for each, default 20) | hooks, punchy lines on the music beat |
| `list` | `text`, `items` (2 to 5), `step` (frames between) | features, steps |
| `stat` | `value`, `label`, `from`, `prefix`, `suffix`, `decimals` | one strong number |
| `compare` | `before`, `after`, `label` | old way and new way |
| `quote` | `text`, `name` | testimonial, big statement |
| `media` | `file`, `text` | screen recording, photo, footage (without `file` it makes a marked placeholder) |
| `end` | `name` or `logo`, `text`, `button` | call to action |

- Every scene also takes `sec`, `dark: true`, `bg` and `ink` (hex colours), `cut: "wipe"` (a colour panel covers the cut) and `vo` (the spoken line, saved as a marker).
- Video fields: `format` (`16:9`, `9:16`, `1:1`, `4:5`), `style` (`bold_lime`, `clean_blue`, `dark_tech`, `warm_story`, `luxury`, `pop_pink`), `colors` (change any of `bg ink acc onAcc soft card dark onDark`), `fontBold`, `fontRegular` (PostScript names), `fps`, `sfx`, `voice`, `voiceStart` (frame), `music`, `musicDb`.
- File paths are relative to the settings file, or full paths.
- Six full examples are in `scripts/examples`. Start from the nearest one.
- Sound effects are ready in `scripts/sfx`. `node scripts/make_sfx.js` makes them again. Leave out `sfx` for a silent build.
- The user runs it with File > Scripts > Run Script File, then picks the settings file. If you can run After Effects yourself, see the automation part of `references/after-effects.md`.

The script gives a clean, correct base. For high-end work, add one or two custom hero moments on top: a 3D camera move, a morph, real product screens. Say which scenes deserve that.

## Honest work

- Never invent customer quotes, ratings, results or client logos. Use a clear placeholder and tell the user.
- A demo for a made-up brand is fine. Suggest saying so in the post.
- Learn timing and structure from reference films. Do not copy their artwork, logo, music or text.
- Use music, fonts, footage and voices the user has the right to use.
- If you cannot hear audio or watch playback, say so, and ask the user to check that part.

## Final checklist

- [ ] The message is clear with the sound off, and clear with the picture off if there is a voice
- [ ] The first 2 seconds give a reason to stay
- [ ] No text cut off, overlapping or outside the safe area; spelling checked
- [ ] Each line stays long enough to read it twice
- [ ] Nothing is empty or broken at the first and last frame of each scene
- [ ] Landings and sounds are on the same frame
- [ ] The voice is always clear over the music
- [ ] No missing files, missing fonts or expression errors
- [ ] The call to action says one thing
- [ ] Exported in the right size for the platform
