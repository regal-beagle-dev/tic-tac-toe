# Tic-Tac-Toe

The arcade's first game: beat the robot, or play a friend on the same computer.

- **Three in a row wins.** Click or tap a square, or move with the arrow keys or W A S D
  and take one with Enter.
- **The robot has three levels.** On normal it takes a win and blocks one, but never plans
  ahead, so a kid can beat it. On easy it plays anywhere. On hard it looks to the end of
  the game, and can be tied but not beaten.
- **Settings**, on every screen: the robot's level, kept on that computer, and how to
  play. The robot waits while they are open and makes its next move on the level they were
  closed on.
- **"Back to the arcade"** is under every screen, the menu included, in one small row with
  Settings and Stop.

## In the arcade

At `/play/tic-tac-toe/` it loads the arcade's script, `jamma`, from `/jamma.js`, and uses it
the way [the arcade's contract](https://github.com/regal-beagle-dev/arcade/blob/main/docs/api.md)
tells every game to:

- It opens on **"Who is playing?"**, with each player drawn above their name and a link to
  the lobby's page for adding one. Picking a player starts a session. Then it offers
  **Start new**, and **Continue** when that player has a save.
- **Whoever picked themselves stands on X's side of the score**, drawn by `jamma.avatar`,
  with their name, so the next kid to sit down can see whose game it is.
- **One board is one run.** It starts with the first move and ends when the board does.
  Against the robot it ends `won`, `lost` or `tied`. With a friend it ends `completed`:
  only one of the two picked themselves, so it counts as played, not as a win or a loss.
- **It saves after every move:** the board, whose turn it is, who it is against and the
  score so far. So a game can be carried on later, on that computer or another.
- **Stop** ends the session and goes back to "Who is playing?". So does half an hour with
  no key press, click or tap.
- **It says what a grown-up can adjust**, in `arcade.json`: how well the robot plays,
  "player's choice" until someone picks easy, normal or hard. Where a grown-up has picked,
  for everyone or for that player, that is the level and Settings say so. It asks `jamma.settings()` as each
  board begins and never waits for the answer. Settings link to
  `/grown-ups#tic-tac-toe`, the arcade's page for it.
- **It is light or dark with the rest of the arcade.** `jamma` puts the choice made on the
  lobby's shelf on the page, and the style sheet follows it, or the device when nobody has
  chosen.

Anywhere else there is no `/jamma.js`. The game then skips the menu and plays as before,
with nobody playing and nothing recorded.

The image serves every file with `Cache-Control: no-cache`, so a browser checks before it
reuses one and a new release reaches everyone the next time they open the game.

## What is where

| Path                   | What it is                                                      |
| ---------------------- | --------------------------------------------------------------- |
| `site/js/board.js`     | The nine squares, and when a line is made                       |
| `site/js/robot.js`     | The robot's three levels                                        |
| `site/js/game.js`      | The board on the page: turns, moves, the score                  |
| `site/js/progress.js`  | How a board ended, for the arcade, and reading a save back      |
| `site/js/settings.js`  | The robot's level: a player's choice, or a grown-up's           |
| `site/js/main.js`      | The screens, Settings, and everything said to the arcade        |

## Run it

```sh
python3 -m http.server -d site 8080
npm test
```

## Release it

Set the version in `site/js/version.js`. Merging to `main` is then the release: GitHub
Actions publishes `ghcr.io/regal-beagle-dev/tic-tac-toe:<version>` and tags the commit it
was built from. A merge that leaves the version alone publishes nothing.
