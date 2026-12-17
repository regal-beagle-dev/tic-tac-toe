# Tic-Tac-Toe
Intentionally simple one-shot to seed initial arcade mini-project.

## Run it

```sh
python3 -m http.server -d site 8080
npm test
```

## Release it

Push a tag, and GitHub Actions publishes `ghcr.io/regal-beagle-dev/tic-tac-toe:<tag>`.

```sh
git tag v1.0.0 && git push origin v1.0.0
```
