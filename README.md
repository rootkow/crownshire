# Crownshire

A logic puzzle you play in the browser. Place one crown in every row, every column and every colored region of the board.

The whole game is one HTML file. It needs no build step and no server, and it loads nothing from the network.

## Play

Open `Crownshire.html` in a browser.

### Rules

- Each row, each column and each colored region holds exactly one crown.
- Crowns can't touch, not even at a corner. They can share a longer diagonal.

Every puzzle has exactly one solution.

### Controls

| Action | Mouse / touch | Keyboard |
| --- | --- | --- |
| Cycle a square: empty → mark → crown → empty | Tap | Space or Enter |
| Place or remove a crown | Right-click | Q |
| Mark several squares | Drag | |
| Move between squares | | Arrow keys |
| Undo | Undo button | Ctrl/Cmd + Z |

**Hint** points to a mistake or shows a square that has to be filled. **Reset** clears the board and restarts the timer. **New puzzle** opens the next puzzle.

### Puzzles

Boards range from 6 × 6 to 12 × 12. Within each size, the puzzle number decides the board, so a given size and number always gives the same puzzle. Click the puzzle number to jump to any puzzle from 1 to 2,147,483,647.

### Settings and progress

In **Settings** you can turn the timer on or off. You can also turn on automatic marking of squares that can't hold a crown.

Your progress on each puzzle, your settings and your stats are saved in the browser's `localStorage`. **Statistics** shows, for each size, how many different puzzles you've solved and your best time.

## Development

The puzzle generator and the rules live in `<script id="engine">` inside `Crownshire.html`. The tests take that script out of the page and run it with Node's built-in test runner:

```bash
node --test crownshire.test.cjs
```

For every board size, the tests check puzzles 1–100. Each board must have connected regions and exactly one solution, and the same size and number must always give the same board. The run takes about 20 seconds. CI runs the tests on every pull request and on every push to `main`.
