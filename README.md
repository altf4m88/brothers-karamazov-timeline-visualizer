# brothers-karamazov-timeline-visualizer

The timeline of Dostoevsky's *The Brothers Karamazov* as a paper theatre in the look of a wood engraving. Jointed puppets on coloured strings play 115 scenes in the order they happen: 105 from the novel's own story, five told inside it, and five from the author's life. It assumes that you have not read the novel.

- **Introductions**: the main characters are introduced just before their first scene, without giving anything away. A fifteenth stop shows how things stand on the day the novel opens. They can be skipped.
- **Names over the puppets**: who is on stage and what they are to each other. They can be switched off.
- **People**: the family tree and everyone you have met so far, with a line on each and all the names they go by.
- **Scenes**: every scene as a small picture, with search.
- **Threads**: who is in each scene, where the book tells it, and where the two sums of 3,000 roubles go.
- **Show up to Book …**: scenes from later chapters stay behind the curtain.
- **Tour** and **Sound**: play the whole novel through; the sounds are generated in the browser.

## Running it

There is no build step. Serve the folder and open it:

```bash
python3 -m http.server 8000
```

Three.js and the typeface load from a CDN, so it needs a connection.

## Where things are

| File | What it holds |
| --- | --- |
| `js/data.js` | The scenes and their captions, chapter references and the money |
| `js/who.js` | Who everyone is, and the text of the introductions |
| `js/engrave.js` | The engraving renderer |
| `js/puppets.js`, `js/people*.js`, `js/poses.js` | The puppets, the cast and the poses |
| `js/sets*.js` | The scenery (`sets-5.js`: the introductions) |
| `js/cues*.js` | What happens in each scene, and the passages behind it (`cues-5.js`: the introductions, `cues-6.js`: the trial, `cues-7.js`: the Epilogue, `cues-8.js`: the author's own years, `cues-9.js`: Ivan's argument about God and his poem of the Grand Inquisitor, `cues-10.js`: the true stories that Ivan collects) |
| `js/stage.js` | Set changes, light, strings and camera |
| `js/sound.js`, `js/ui.js` | The sounds; the captions, chart, search, bookmark and tour |
| `js/names.js` | The names over the puppets and the People room |
| `img/` | The small pictures and portraits, rendered from the stage |

Quotations are from Constance Garnett's 1912 translation.
