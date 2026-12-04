# Section soundtrack assets

The site has a native HTML audio control with a separate looping track for each section. It uses locally hosted files; there is no embedded third-party player and no remote soundtrack hotlinking.

Add only audio files that you own or are explicitly licensed/authorized to host. Keep the exact filenames below:

- `main-title.mp3` — homepage
- `archive.mp3` — encyclopedia index and subject dossiers
- `characters.mp3` — character archive
- `orbit-map.mp3` — orbit map
- `episodes.mp3` — episode guides
- `physics.mp3` — physics and concepts
- `relationships.mp3` — relationship maps
- `gallery.mp3` — visual archive

The player preserves the sound preference and volume between pages, loops the current section's track and includes a tap-to-resume path for browsers that block autoplay. No silent or placeholder audio is shipped. Until a track file is added, its control reports that the track is not installed.

Files are loaded relative to `audio-player.js`, so the paths work under the repository's GitHub Pages project URL as well as a custom domain.
