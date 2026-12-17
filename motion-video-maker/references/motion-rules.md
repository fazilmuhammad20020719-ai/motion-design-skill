# Motion rules: timing, easing, camera, transitions

All frames are at 30 fps. For 24 fps multiply by 0.8, for 60 fps by 2.

## Timing

| Event | Frames | Notes |
|---|---|---|
| Object enters | 10 to 16 | big objects need longer |
| Object leaves | 6 to 10 | leaving is faster than entering |
| Shape change (pill to icon) | 12 to 18 for each step | 3 steps as one move: 22 to 24 |
| Hold for reading | 45 to 75 | or the time to read the text twice |
| Delay between list items | 8 to 14 | smaller = more energy |
| Delay between words | 3 to 6 | |
| Typing in an interface | 18 letters per second | word by word also works |
| Number rolling up | 20 to 24 | fast, then slow |
| Cursor to a button | 15 to 18 | slight curve, no bounce |
| Click, then new state | 8 | button presses for 4 |
| Camera push on new content | 10 to 15 | 8 to 15% bigger, then hold |
| Slow drift during a hold | whole hold | at most 2% per second |
| Swap on the beat | one beat | frames = 1800 / BPM |
| Logo hold at the end | 75 to 150 | |

Reading time: about 3 words per second, plus half a second to find the text.

## Easing

- **Arrive:** fast start, soft landing. In After Effects: outgoing influence 15 to 25%, incoming 80 to 90%.
- **Leave:** soft start, fast end. The opposite.
- **Move from place to place:** soft on both ends, 70% out and 80% in.
- **Pop:** 40% size, 106% at frame 7, 100% at frame 12. Use it for small things. Large things should not bounce.
- **Linear:** only for slow drift, spinning loaders, scrolling and word reveal selectors.
- **Same easing everywhere.** One film should feel like one hand made it.

## Making it feel expensive

- **Overlap.** Start the next movement 3 to 6 frames before the last one stops.
- **Anticipation.** Before a big move, go 2 to 4 frames a little the other way.
- **Follow-through.** Parent lands first, children 2 to 4 frames later.
- **Depth.** Put things on 2 to 4 distances. When the camera moves, near things move more.
- **Motion blur** on everything that moves fast. Shutter angle 180.
- **Same light.** Shadows all fall the same way: soft, big and faint (opacity 8 to 15%).
- **Details.** A tick draws its line, a number rolls, a button presses. Small true details beat big effects.

## Camera

- Use one camera idea for each scene: push, pull back, pan, or still.
- Start close on a detail, then pull back to show the whole: good for product screens.
- Push through an object into the next scene: use once or twice in a film.
- Still camera for jokes, numbers and the last frame.
- Cut on movement. If the camera moves right before the cut, let the next scene continue right.

## Transitions

| Transition | How | Use for |
|---|---|---|
| Hard cut on the beat | first frame of the new scene already moves | most cuts |
| Shape carries over | same object, same place, new job | product stories |
| Colour panel wipe | covers in 8 frames, leaves in 10 | new chapter |
| Invert | same layout, light to dark in 8 frames | mood change |
| Push through | camera goes into an object | hero moment |
| Collapse to a point | everything shrinks to a dot, dot opens into the next | reset |
| Line opens into a card | thin line grows tall in 8 frames | interface scenes |

Avoid: random spins, glitch, page turns, a new transition on every cut, fade to black in the middle of a short film.

## Layout

- Text inside 80% of the width (16:9) or 84% (9:16).
- At most 2 font weights and 3 text sizes in one scene.
- Line spacing for big titles: 105 to 110%. Letter spacing a little tighter (-20 to -45).
- Break lines by meaning: "Meet Tidely, / the calm inbox", not "Meet Tidely, the / calm inbox".
- Centre for short statements. Left for lists and interfaces.
- Leave space. If a scene looks empty, make the main thing bigger. Do not add decoration.

## Common faults and fixes

| It looks... | Because | Fix |
|---|---|---|
| cheap | everything moves all the time | add holds, one leader for each scene |
| slow | moves are too long | shorten moves, keep the holds |
| hectic | holds are too short | cut words, not holds |
| flat | same size and distance for everything | one very big thing, 3 distances |
| like a slideshow | scenes do not connect | carry a shape or direction over the cut |
| like a template | generic icons and words | use one concrete object from the client's world |
