# Tic-Tac-Toe

The arcade's first game: beat the robot, or play a friend on the same computer. Plain
JavaScript modules and one page, with no build step and nothing to install, shipped as a
small container of static files.

## Read first

- `README.md` says how the game plays, and "What is where" says what each file is for.
  Keep it true: a change to how the game plays changes its paragraph too.
- The contract, `../arcade/docs/api.md`, in the arcade repository
  (`regal-beagle-dev/arcade`), checked out beside this one. The game reaches the arcade
  only through `jamma`, the script it loads from `/jamma.js`, and only in the ways that
  page gives.
- `../arcade/CLAUDE.md`: which repository is which, and how a release is pinned.

## Rules

- **The contract changes first.** If the game needs something `jamma` doesn't have, stop
  and say so. It is added to the contract page, then to the lobby, and only then used
  here.
- **The game has to play on any arcade, and on none.** Ask for anything newer only if it
  is there. With no `/jamma.js` at all it skips the menu of players and records nothing.
- **It is a game of its own.** Nothing is taken from an existing game: no names,
  characters, art, music or levels.
- **The repository and its image are public.** No real names, photographs or recordings
  of anybody go in them.
- **Never point a test, or a browser you drive, at the real arcade.** Everything it is
  sent is kept for good.
- **Build what was asked for**, and nothing for later.
- Don't change another repository to make this one work, except the one line that pins a
  release, below.

## How it is written

- `site/` is exactly what ships. There are no dependencies, and no step between a file
  and the browser.
- One thing to a file, named for it. What the game does is worked out apart from what is
  drawn, in plain functions that have tests.
- Comments are plain words saying what something is and why. Write them the way the ones
  already there are written.
- A test's name is a sentence about what the game does. A rule that changes has its test
  changed or added with it.

## See it and check it

```sh
npm test                               # Node's own test runner. CI runs the same.
python3 -m http.server -d site 8080    # the game by itself, with no arcade
```

Look at what you changed, in a browser, on a short screen as well as a tall one. Tests
don't see a card that no longer fits. Say what you checked and what you didn't.

## Getting a change to the arcade

1. **Branch** off `main` as `crr/<what-it-does>`. Commit as you go, one thing to a
   commit: a subject that starts with what the commit does, and a body that says why.
2. **Set the version** in `site/js/version.js`, in the pull request that should ship:
   the middle number for something new to see or play, the last for a fix.
3. **Push the branch and open a pull request.** CI runs `npm test`. The owner merges it.
   Don't merge it yourself.
4. **Merging is the release.** The `image` workflow publishes
   `ghcr.io/regal-beagle-dev/tic-tac-toe:<version>` and tags the commit. Watch it finish:
   `gh run list --repo regal-beagle-dev/tic-tac-toe --workflow image --branch main --limit 1`.
5. **Pin it.** Nothing reaches the arcade until the arcade repository names the new
   version, as `tag:` in `deploy/games/tic-tac-toe/values.yaml`. `../arcade/CLAUDE.md` says how
   that pull request is made and who merges it. Merging that one is the deploy.
6. **The owner checks the rollout**, with the commands in `../arcade/README.md`. An agent
   has no way in to the cluster.

A release isn't done until step 5 is merged. When handing work back, finish with
numbered steps and the exact commands: what to merge, then what to look at.
