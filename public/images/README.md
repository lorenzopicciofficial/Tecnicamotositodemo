# Images

Photos (`.jpg`) are archive images from the team's current website: low resolution (max 1024 px)
and not yet cleared for public use. Replace them with the original files when available.
`team/andrea-zappa.svg` is still a placeholder. Brand and partner logos come from the team's site
(see docs/CONTENT_SOURCES.md).

| Folder | Used by | Recommended format |
|---|---|---|
| `hero/` | Hero background | 2400×1350 or larger, 16:9, subject on the right |
| `team/` | Team section (`primary` 4:5, `secondary` 4:3), staff portraits 4:5 | 1600×2000 / 1600×1200 / 1200×1500 |
| `championships/` | Program cards, 16:10 | 1600×1000 |
| `racing/` | Next round and race highlight backgrounds, 16:9 | 2400×1350 |
| `riders/` | Rider portraits, 4:5 (cards are typographic until set) | 1200×1500 |
| `services/` | Race with us section, 4:3 | 2000×1400 |
| `news/` | News cards, 3:2 | 1200×800 |
| `partners/` | Partner logos, monochrome white on transparent | SVG, ~320×120 |
| `gallery/` | Gallery mosaic | Long side ≥ 2000px |
| `cta/` | Final CTA background | 2400×1350 |
| `brand/` | Official logo (to be added) | SVG |

## How to replace

1. Add the new file (JPG/WebP for photos, SVG for logos) to the matching folder.
2. Update `src`, `alt`, `width`, `height` in the related file under `data/` and remove `isPlaceholder`.
   Use `objectPosition` (e.g. `"65% 40%"`) to control the crop of racing photography.
3. Photos are optimised automatically by `next/image`; SVGs are served as-is.

Always write a descriptive `alt` text, and check image usage rights before publishing.
