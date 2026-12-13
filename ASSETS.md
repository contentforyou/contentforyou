# Assets: replace each file with the real one, same name

Every file in `assets/` is a SAMPLE. Put the real file in `assets/` with the **same name** and the site picks it up. Nothing else needs to change.

## Logo and icons (real files, from the project's logo folder)

| File | What it is | Made from |
|------|-----------|-----------|
| `cfy-logo-dark.png` | Logo for Morning (light) mode | ContentForYou_Logo_Transparent_DarkText.png, trimmed, 120 px high |
| `cfy-logo-white.png` | Logo for Night (dark) mode | ContentForYou_Logo_Transparent_WhiteText.png, trimmed, 120 px high |
| `cfy-icon.png` | Footer icon | ContentForYou_Icon_Transparent.png, 512 x 512 |
| `favicon.png` | Browser tab icon | same icon, 128 x 128 |
| `apple-touch-icon.png` | iPhone home-screen icon | same icon on the light background, 180 x 180 |
| `logo-anim.webm` | Opening logo animation, played once per visit on a plain light screen before the intro film | ContentForYou_Logo_Motion_Transparent_DarkText.webm, cropped to the logo, see-through (VP9 with alpha). Safari and iPhones cannot show see-through WebM, so they get `cfy-logo-dark.png` with a reveal instead |

## Intro film (sample)

| File | What it is |
|------|-----------|
| `intro.mp4` | The intro film, full screen behind the headline. Plays muted on a loop; "Sound on" restarts it with sound. Made from intro/sample intro.mp4 (848 x 478, 1:11) |
| `intro-poster.jpg` | Still shown while the film loads, and for visitors who prefer reduced motion |

To replace it: a 16:9 MP4 (H.264, AAC sound), 1920 x 1080, under about 15 MB, with the same names. Because it fills the whole screen, the current 848 x 478 file looks soft on large screens.

## Work (9 vertical ads, from Set 01 and SET 02)

| Slug | Title on the page | Source file |
|------|------|------|
| `jewel-frog` | The Frog Prince | Set 01/Main Edit.mp4 |
| `jewel-befana` | La Befana | Set 01/Magical-Italian-folklore-luxury-jeweller.mp4 |
| `jewel-ugc` | The Necklace | Set 01/UGC/Authentic-UGC-style-selfie-video-filmed.mp4 |
| `nails-office` | Office Drama | SET 02/Cinematic-realistic-office-comedy-drama.mp4 |
| `nails-cafe` | Bookshop Café | SET 02/Cosy-realistic-lifestyle-nail-art-comme.mp4 |
| `nails-ballroom` | The Ballroom | SET 02/Elegant-romantic-realistic-nail-art-co.mp4 |
| `nails-paris` | A Day in Paris | SET 02/Realistic-natural-lifestyle-nail-art-co.mp4 |
| `xmas-nails` | Christmas Nails | SET 02/lv_0_20261204080122.mp4 |
| `xmas-baking` | Christmas Baking | SET 02/lv_0_20261206105301.mp4 |

Each clip is `work-<slug>.mp4` (720 x 1280, H.264 with sound, 1 to 4 MB) and `work-<slug>.jpg` (a still from the clip, 720 x 1280).
Titles, descriptions and filter groups are in the `CLIPS` list in `index.html` (search for `var CLIPS`). To add a clip, add a line there and put its two files in `assets/`.

## Studio

| File | What it is | Format |
|------|-----------|--------|
| `founder.jpg` | Founder photo (sample, shown as a circle) | JPG, square, 600 x 600 |

The founder name is in `index.html`: search for `[Founder name]`.
