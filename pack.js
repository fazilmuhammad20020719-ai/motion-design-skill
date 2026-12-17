// Rebuilds ALL-IN-ONE.md from the skill files. Run after you change the skill: node pack.js
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, 'motion-video-maker'), read = f => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '');
const REFS = [['video-types', 'Video types'], ['motion-rules', 'Motion rules'], ['styles', 'Styles'], ['sound', 'Sound'], ['after-effects', 'After Effects']];
const clean = s => { for (const [f, name] of REFS) s = s.split(`[references/${f}.md](references/${f}.md)`).join(`the part "${name}"`).split('`references/' + f + '.md`').join(`the part "${name}"`); return s; };
const down = s => { let code = false; return s.split('\n').map(l => { if (l.startsWith('```')) code = !code; return !code && l.startsWith('#') ? '#' + l : l; }).join('\n'); };
let out = `# Motion design skill, all in one file

Instructions for the AI: from now on, work as the motion video maker described here. Follow the workflow in order. Start with the brief, unless the user has already given it. Answer in the user's language, in simple words.

This file does not contain the program \`build_video.jsx\`. The user can get it from https://github.com/fazilmuhammad20020719-ai/motion-design-skill. If the user has it, give them a complete settings file in one code block. If not, write a complete After Effects script instead, or use the tool they have.

`;
out += down(clean(read('SKILL.md').replace(/^---\n[\s\S]*?\n---\n/, ''))).trim() + '\n\n';
for (const [f] of REFS) out += down(clean(read(`references/${f}.md`))).trim() + '\n\n';
fs.writeFileSync(path.join(__dirname, 'ALL-IN-ONE.md'), out.trim() + '\n'); console.log('ALL-IN-ONE.md', Math.round(out.length / 1024) + ' KB');
