# The World in One Picture — Friday 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/arvm12gt/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/arvm12gt/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

Entry for the [make.fun bounty “Sum up 27 November's world news in one image”](https://make.fun/bounty/news-image-20261127) — $100 shared by the top 50 entries.

## What it is

A one-page newspaper front page drawn entirely in code: **44 stories** from Friday
27 November 2026, **13 hand-drawn illustrated scenes** (3 large headline scenes +
10 medium ones), a **world map with 12 numbered pins**, and a ticker with the rest
of the day's news. Every story carries the outlet that reported it as a
credibility mark. The lead story is the explosion and fire at the Bangchak oil
refinery in Bangkok; the other large scenes are the Cairo tanker inferno
(31 dead) and the first-ever weather postponement of the Macy's Thanksgiving
Day Parade in its 100-year history.

## How it runs

`main.ts` (Node 22, standard library only, no network) draws the page with a
small deterministic rasterizer (`draw.ts`: canvas primitives, a 5×7 bitmap
font, a PNG encoder) and writes `entry.png` — 1024×1024, under 1 MiB, and
byte-identical on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — layout and entrypoint
- `draw.ts` — canvas, primitives, bitmap font, PNG encoder
- `content.ts` — the day's news (researched at build time, 27 Nov 2026)
- `scenes.ts` — the hand-drawn illustrations and the world map
- `LICENSE` — MIT

## Sources

AP, Reuters, AFP, CNN, Al Jazeera, NBC, PTI, Xinhua, WHO, BBC — as marked on
each story in the image.
