# Sound: voice, effects, music

Order of importance: voice, effects, music. Build in that order.

## Voice

- Write for the ear: short sentences, simple words, no brackets. Read it aloud.
- 125 to 135 words per minute for a calm explainer, up to 160 for an ad.
- Put pauses where the picture needs time: 0.3 to 0.5 s between phrases, 0.7 to 0.9 s between chapters. Many voice tools accept `<break time="0.5s" />`.
- Start the voice about 6 frames after the picture, not on frame 0.
- When the recording exists, list the time of each phrase and set the scenes to it. A landing should be on the key word or up to 3 frames before it.
- Retiming a finished scene: keep a small table of [planned frame, real frame] and move all keys through it. The scene keeps its shape.

## Sound effects

| Movement | Sound |
|---|---|
| small thing appears | pop, short click |
| big thing lands | low thud |
| fast move, wipe | whoosh; its loudest point is at the fastest frame |
| text types | soft quiet clicks |
| number rolls | fast small ticks, then a thud |
| list item | same pop, slightly different pitch each time |
| success | two or three soft bell notes |
| camera rise | rising whoosh |
| logo | thud plus chime |

- The hit is on the exact frame where the object stops, not where it starts. Move a whoosh EARLIER by the time to its peak.
- One sound for each main movement. Do not score every small thing.
- Use one family: the same room, the same material (paper, wood, glass, digital).
- Give each sound its own named layer, so the user can mute it.

## Music

- Choose the tempo so beats fit: frames per beat = 60 / BPM x fps. 90 BPM = 20 frames, 120 BPM = 15 frames at 30 fps.
- Put a musical change on the product reveal and a final chord on the logo.
- Leave space in the voice range: few melodies under speech.
- Fade or end it properly. Never just stop.
- Offer 2 to 5 clearly different styles when the user is not sure, all at the same loudness so the choice is fair.

| Style | BPM | Instruments | Fits |
|---|---|---|---|
| Happy pop | 110 to 125 | acoustic guitar, claps, whistle | consumer, food |
| Lo-fi | 75 to 90 | soft keys, dusty drums | calm, tutorials |
| Modern tech | 115 to 125 | pulse synth, tight kick | SaaS, apps |
| Cinematic | 80 to 100 | piano, strings, big drums | brand, launch |
| Funky | 100 to 112 | bass, guitar, brass | ads with humour |

Prompt for a music tool: "[style], [BPM] BPM, instrumental, no vocals, [instruments], quiet intro for [x] seconds, opens up at [time], clear final chord at [time], space for a voice-over, [length] seconds."

## Levels

Layer levels depend on how loud each file is. These are starting points for normal, full-level files. Then check by ear.

| Element | Level |
|---|---|
| Voice | about -16 to -21 LUFS |
| Music under voice | 12 to 20 dB quieter than the voice |
| Music alone | 6 to 10 dB up from that, over 10 to 20 frames |
| Effects | big hits -8 to -12 dB, small ones -14 to -20 dB |
| Final mix, social and YouTube | about -14 LUFS, true peak at most -1 dB |

Change music level 6 to 8 frames before the voice starts or after it ends.
