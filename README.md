# sloh37.com

The SLOH37 website: plain HTML, CSS and JavaScript, no build step. GitHub Pages serves this folder from `main`.

- Words and pictures: `index.html`, `img/`
- Look: `style.css`
- The flip, the picture viewer and the cards: `site.js`
- The hidden download of Unfortunate Sons: `sketchbook/`. You get there by opening the drawing from Undick's sketchbook and
  clicking the big picture. Nothing else links to it, and it asks search engines to leave it out. The zip files come from
  `tools/package.sh` in the game. `play/` is the same for Vietnam Survivors: open the title screen and click the big
  picture. Each new pair makes this repo about 150 MB bigger for good, so don't change them often.

To see it on your own computer, run `python3 -m http.server` here and open http://localhost:8000.

League Gothic and Barlow are under the SIL Open Font License (`fonts/`). The logo, game art and text belong to SLOH37. The game in
`sketchbook/` and the one in `play/` are under CC BY-SA 4.0, apart from the songs those pages list.
