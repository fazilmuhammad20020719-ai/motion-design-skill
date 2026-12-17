# Motion design skill

Teaches an AI to plan and build motion graphics videos: idea, script, scene sheet, After Effects project, sound, final check. It covers 12 video types and includes a script that builds editable After Effects projects from a short settings file.

![Frames from an example film built by the script](preview.png)

## Which file do I need?

| You use | Take | How |
|---|---|---|
| Another Claude account (web or desktop app) | `motion-video-maker.zip` | Open the Skills page in Claude's settings and upload the ZIP. Then ask for a video. |
| Claude Code | the folder `motion-video-maker` | Copy it to `.claude/skills/` in your home folder. On Windows: `C:\Users\YOU\.claude\skills\` |
| ChatGPT, Gemini or another AI | `ALL-IN-ONE.md` | Attach the file to a new chat and write: "Follow this file. Make me a [type] video about [topic]." |

The skill upload needs code execution to be on in Claude. If you cannot find the Skills page, attach `ALL-IN-ONE.md` to the chat instead.

## What to ask

- "Make a 40 second SaaS explainer for my app. It helps dentists fill empty appointments."
- "Give me 3 hooks for a 15 second vertical ad for a coffee brand."
- "Write the After Effects settings file for an event promo, 9:16, luxury style."
- "Turn this 16:9 film into a 9:16 version."
- "Check my storyboard and tell me what looks cheap."

## Build a video in After Effects

1. Open After Effects and your project, or a new one.
2. File > Scripts > Run Script File, and pick `motion-video-maker/scripts/build_video.jsx`.
3. Pick a settings file, for example one from `motion-video-maker/scripts/examples`.
4. Open the comp that ends in `MAIN`. Everything is editable.

The script adds one new folder to your project. It does not save, and one Undo removes it.

If the AI gives you a settings file, save it as `my_video.jsx` in the `examples` folder, then do the same steps.

**Scene types:** title, words, list, stat, compare, quote, media, end
**Sizes:** 16:9, 9:16, 1:1, 4:5
**Styles:** bold_lime, clean_blue, dark_tech, warm_story, luxury, pop_pink, or your own colours

The font is Inter (free). Without it, the script uses Segoe UI, Helvetica Neue or Arial.

## Good to know

- Tested in After Effects 2026 on Windows. Not tested on a Mac or in older versions.
- The brands and numbers in the examples are made up. Replace them with true ones.
- The script gives a clean base. For a high-end film, add your own hero moments on top.
- The four sound effects are original, made by `make_sfx.js`.
