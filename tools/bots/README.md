# SmallWorks bot animation

The site serves the checked-in assets directly. To rebuild the glass bots, run `npm ci` and `npm run build` in this directory with Node 22 or newer. Commit the resulting `assets/bots.js` with any source edits.

The character colours and Cloud and Star shapes come from the iOS app gallery. Sprout comes from open-bot-avatar. The build injects morph.js into story.js and patches the pinned renderer in memory to blend two volume textures. Check both scroll directions, the three selector buttons and reduced motion after changing the renderer. The splash markup and wave are in the site root's index.html and assets/wave.js.
