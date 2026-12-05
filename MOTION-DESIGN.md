# Meaningful Motion — v2.1.6

## Rendering rules

The Editorial renderer uses the same data and finished geometry for static images and animated frames. It records content regions, and draws animated charts into their own regions with geometry calculated from the actual final values. Completed frames are copied from the static renderer, avoiding drift. Rank rows reveal from last to first; each bar grows to its recorded proportion, then reveals the value. Series and collection lists reveal row by row. The final card alone has earned medals and the milestone track. No artificial XP or peer rankings are used.

| Graphic | Motion |
| --- | --- |
| Dated finishes | Four quarterly stacks for annual editions (other periods grouped appropriately); individual decorative layers assemble, with labels indicating actual counts |
| Logged time | Illustrative clock hands rotate and numeric duration counts up; the clock is decorative, not a literal reading time |
| Reading calendar | Active cells populate chronologically; inactive dates remain faint |
| Goal | Arc sweeps toward recorded goal percentage; amounts beyond 100% are labelled but the arc is capped |
| Reading hour | Hour rays extend in proportion to recorded session starts |
| Rankings | Row countdown, proportional bars and lollipop markers where appropriate, winner reveal |
| Rating distribution | Histogram columns grow from a common baseline; values appear afterward |
| Formats | Ring segments sweep in proportion to the recorded format counts |
| Same-day reading | 100-tile grid fills to the recorded percentage, including fractional tiles |
| Book lengths | Book heights scale to recorded pages; shortest book title is retained |
| Abandonment | Progress fill and bookmark move to the median recorded stopping point |
| TBR | Timeline draws between recorded dates |
| Cover galleries | Sequential image reveals, only prepared covers are used |
| Finale | Crest, earned achievement reveals and book-count milestone fill |

Six theme identities retain their palettes, typography, frames and vector illustrations. Theme-specific headline/text reveals use energetic directional movement for Arcade and Manga, centered reveals for Gilded and Monochrome, and restrained fades for Midnight and Journal. Data geometry is consistent across themes. Detailed standalone raster illustration assets and exact replication of earlier visual concept mockups are deferred.

## Playback and video

Cinematic timing defaults to 5–14 seconds per card; fixed 6, 10 and 15 seconds remain selectable. The motion intro ends within 2.3 seconds, leaving time to read. Reduced motion displays complete cards. Full-size reading pauses the player. Full Wrapped records all available cards (maximum 20); Highlight Reel selects up to eight from the available deck, keeping their order and re-numbering the standalone reel. If available, the opening and finale are included. Highlight Reel caps most cards at 6 seconds and the finale at 9 seconds. Three video presets: compact 540×960, standard 720×1280, high 1080×1920. Recording uses MediaRecorder in a visible tab. MP4 is preferred, with WebM fallback; the available encoder determines actual codec and file size. Audio cues are original synthesized tones, off by default and separately enabled for playback or export; no music, external audio files or audio uploads. The browser may not support every video/audio combination. Classic analytical cards retain their previous browser motion and video crossfades.

## Test scope

Twelve Node regression suites, including semantic geometry, numeric counters, highlight selection and variable-duration timeline checks. Isolated Chromium with simulated storage and main-thread import used the latest private Bookmory backup (223 finishes, 20 cards). Six themes × 20 cards × three proportions rendered successfully with simulated cover tiles; the 20 completed animation frames matched their static renderer. Fitted playback, pause/resume, reduced motion, Classic switching and cinematic timing passed; a short H.264 MP4 and accelerated eight-card Highlight Reel with sound encoded. The quality selector was tested and the accelerated highlight recording used 360×640 test resolution. No personal backup, generated personal reports or test recordings are packaged. See release notes for exact current-device limitations. Native Safari, live cover retrieval, full-duration mobile encoding, physical Kobo and complete Spanish localization remain unverified.
