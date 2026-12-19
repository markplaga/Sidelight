# Sidelight

[Open the viewing companion](https://markplaga.github.io/Sidelight/)

Sidelight pairs a playback clock with scene notes, character profiles, relationships and a searchable glossary. The Dune guide works without a key. Match the timer to the TV and tap a character to see their connections.

GitHub Pages serves index.html and art.jpg. AI features send requests directly to the provider you choose. Browser restrictions may affect connectivity. Keys stay in tab memory. Each site keeps its own local guides and progress.

## Development

Use Node.js 22 or newer. Run `node scripts/test.mjs` to check the app. Edit `worker/index.js` and run `node scripts/pages.mjs` to regenerate the GitHub Pages files. Commit the generated files with your changes. For the separate server deployment, run `bash scripts/build.sh` and `node scripts/validate-artifact.mjs`.

## Guide images

New guides default to image lookup. Enter a release year for a movie or an episode such as S1 E2 for a series. Choose Skip image search to opt out. Use Images → Find images to add artwork to an existing guide.

Series use [TVmaze](https://www.tvmaze.com/api) (data under CC BY-SA). Movies use a personal [TMDB API Read Access Token](https://www.themoviedb.org/settings/api) entered under Images → Image settings. This product uses the TMDB API but is not endorsed or certified by TMDB. Check provider licensing before commercial use.

Sidelight matches normalized role names, skips ambiguous matches, and saves images in IndexedDB per guide. Tap Edit to correct a match, save a copy to Files, or select a local photo. Manual choices survive automatic refresh. Browser storage can be cleared or evicted. Data does not transfer between domains.
