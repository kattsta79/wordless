# Wordless

A small browser game inspired by Mastermind: guess the secret sequence of 4 colors in 6 tries.

## How to play

1. Pick colors from the palette to fill the current row.
2. Press **Sprawdź** (Check) to submit your guess.
3. Feedback dots show how close you were:
   - **Black** dot — right color, right position.
   - **White** dot — right color, wrong position.
4. Use **Cofnij** (Undo) to remove the last color from the current row.
5. Guess the full sequence within 6 rows to win, or start over with **Nowa gra** (New game).

## Running locally

The game is plain HTML/CSS/JS with no build step or dependencies. Serve the `wordless/` folder with any static file server, for example:

```bash
python3 -m http.server 8934 --directory wordless
```

Then open http://localhost:8934 in your browser.
