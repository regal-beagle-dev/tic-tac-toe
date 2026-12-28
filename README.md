# Tic-Tac-Toe

The arcade's first game: beat the robot, or play a friend on the same computer.

## In the arcade

At `/play/tic-tac-toe/` it loads the arcade's script, `jamma`, from `/jamma.js`, and uses it
the way [the arcade's contract](https://github.com/regal-beagle-dev/arcade/blob/main/docs/api.md)
tells every game to:

- It opens on **"Who is playing?"**, and picking a name starts a session. Then it offers
  **Start new**, and **Continue** when that player has a save. Their name is on the score
  while they play, so the next kid to sit down can see whose game it is.
- **One board is one run.** It starts with the first move and ends when the board does.
  Against the robot it ends `won`, `lost` or `tied`. With a friend it ends `completed`:
  only one of the two picked themselves, so it counts as played, not as a win or a loss.
- **It saves after every move:** the board, whose turn it is, who it is against and the
  score so far. So a game can be carried on later, on that computer or another.
- **Stop** ends the session and goes back to "Who is playing?". So does half an hour with
  no key press, click or tap.

Anywhere else there is no `/jamma.js`. The game then skips the menu and plays as before,
with nobody playing and nothing recorded.

The image serves every file with `Cache-Control: no-cache`, so a browser checks before it
reuses one and a new release reaches everyone the next time they open the game.

## Run it

```sh
python3 -m http.server -d site 8080
npm test
```

## Release it

Set the version in `site/js/version.js`. Merging to `main` is then the release: GitHub
Actions publishes `ghcr.io/regal-beagle-dev/tic-tac-toe:<version>` and tags the commit it
was built from. A merge that leaves the version alone publishes nothing.
