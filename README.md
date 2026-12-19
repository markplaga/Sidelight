# Sidelight

[Open the viewing companion](https://markplaga.github.io/Sidelight/)

Sidelight pairs a playback clock with scene notes, character profiles, relationships and a searchable glossary. The Dune guide works without a key. Match the timer to the TV and tap a character to see their connections.

GitHub Pages serves index.html and art.jpg. AI features send requests directly to the provider you choose. Browser restrictions may affect connectivity. Keys stay in tab memory. Each site keeps its own local guides and progress.

## Development

Use Node.js 22 or newer. Run `node scripts/test.mjs` to check the app. Edit `worker/index.js` and run `node scripts/pages.mjs` to regenerate the GitHub Pages files. Commit the generated files with your changes. For the separate server deployment, run `bash scripts/build.sh` and `node scripts/validate-artifact.mjs`.
