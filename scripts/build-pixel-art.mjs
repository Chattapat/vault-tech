#!/usr/bin/env node
/**
 * Generate pixel-art SVGs from compact grid definitions.
 *
 * Each design is a string array of equal-length rows. Characters map to
 * a colour key in PALETTE; "." or " " is transparent. Output goes to
 * /public/pixel/<name>.svg as a 1:1 pixel grid. Render with image-rendering:
 * pixelated to avoid blur at large sizes.
 *
 * Run: node scripts/build-pixel-art.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.resolve(__dirname, '../public/pixel')

const PALETTE = {
  G: '#00FF88', // bull
  R: '#FF4444', // bear
  Y: '#FFB000', // amber
  C: '#00E5FF', // cyan
  M: '#FF3DCD', // magenta
  W: '#EDEDED', // primary fg
  L: '#A3A3A3', // secondary fg
  D: '#2A2A2A', // border
  K: '#0A0A0A', // bg base
}

function gridToSvg(grid, viewBoxScale = 1) {
  const h = grid.length
  const w = grid[0].length
  // Group horizontal runs of the same colour into single rects.
  const rects = []
  for (let y = 0; y < h; y++) {
    const row = grid[y]
    let x = 0
    while (x < w) {
      const ch = row[x]
      if (ch === '.' || ch === ' ' || !PALETTE[ch]) {
        x++
        continue
      }
      let runEnd = x
      while (runEnd < w && row[runEnd] === ch) runEnd++
      rects.push(
        `<rect x="${x}" y="${y}" width="${runEnd - x}" height="1" fill="${PALETTE[ch]}"/>`,
      )
      x = runEnd
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * viewBoxScale}" height="${h * viewBoxScale}" shape-rendering="crispEdges">${rects.join('')}</svg>\n`
}

// ----------------------------------------------------------------------
// Designs
// ----------------------------------------------------------------------

// Logo "V" mark — chunky pixel V, 16×16, bull-green
const LOGO_MARK = [
  '................',
  'GGG..........GGG',
  'GGG..........GGG',
  '.GGG........GGG.',
  '.GGG........GGG.',
  '..GGG......GGG..',
  '..GGG......GGG..',
  '...GGG....GGG...',
  '...GGG....GGG...',
  '....GGG..GGG....',
  '....GGG..GGG....',
  '.....GGGGGG.....',
  '.....GGGGGG.....',
  '......GGGG......',
  '......GGGG......',
  '................',
]

// Same V but in a 32×32 frame for favicon at higher resolution
const LOGO_MARK_32 = [
  '................................',
  '................................',
  '..GGGG....................GGGG..',
  '..GGGG....................GGGG..',
  '..GGGG....................GGGG..',
  '..GGGG....................GGGG..',
  '...GGGG..................GGGG...',
  '...GGGG..................GGGG...',
  '...GGGG..................GGGG...',
  '....GGGG................GGGG....',
  '....GGGG................GGGG....',
  '....GGGG................GGGG....',
  '.....GGGG..............GGGG.....',
  '.....GGGG..............GGGG.....',
  '......GGGG............GGGG......',
  '......GGGG............GGGG......',
  '......GGGG............GGGG......',
  '.......GGGG..........GGGG.......',
  '.......GGGG..........GGGG.......',
  '........GGGG........GGGG........',
  '........GGGG........GGGG........',
  '.........GGGG......GGGG.........',
  '.........GGGG......GGGG.........',
  '..........GGGG....GGGG..........',
  '..........GGGGGGGGGGGG..........',
  '...........GGGGGGGGGG...........',
  '............GGGGGGGG............',
  '.............GGGGGG.............',
  '..............GGGG..............',
  '..............GGGG..............',
  '...............GG...............',
  '................................',
]

// AI Equities — rising bars (4 bars increasing height)
const ICON_AI_EQUITIES = [
  '................',
  '............GG..',
  '............GG..',
  '.........GG.GG..',
  '.........GG.GG..',
  '......GG.GG.GG..',
  '......GG.GG.GG..',
  '...GG.GG.GG.GG..',
  '...GG.GG.GG.GG..',
  '...GG.GG.GG.GG..',
  '...GG.GG.GG.GG..',
  '...GG.GG.GG.GG..',
  '...GG.GG.GG.GG..',
  '................',
  '................',
  '................',
]

// Earnings — calendar with magnifier
const ICON_EARNINGS = [
  '................',
  '..YYYYYYYYY.....',
  '..Y.......Y.....',
  '..YYYYYYYYY.....',
  '..Y.Y.Y.Y.Y.....',
  '..YYYYYYYYY.....',
  '..Y.Y.Y.Y.Y.....',
  '..YYYYYYYYY..YY.',
  '..Y.Y.Y.Y.Y.Y..Y',
  '..YYYYYYYYY.Y..Y',
  '............YYYY',
  '..............YY',
  '...............Y',
  '................',
  '................',
  '................',
]

// Sectors — stacked boxes
const ICON_SECTORS = [
  '................',
  '...CCCCCCCCC....',
  '...C.......C....',
  '...CCCCCCCCC....',
  '..CCCCCCCCCCC...',
  '..C.........C...',
  '..CCCCCCCCCCC...',
  '.CCCCCCCCCCCCC..',
  '.C...........C..',
  '.CCCCCCCCCCCCC..',
  'CCCCCCCCCCCCCCC.',
  'C.............C.',
  'CCCCCCCCCCCCCCC.',
  '................',
  '................',
  '................',
]

// Macro — globe with crosshatch
const ICON_MACRO = [
  '................',
  '....MMMMMMMM....',
  '..MM........MM..',
  '..M..M....M..M..',
  '.M...M....M...M.',
  '.MMMMMMMMMMMMMM.',
  '.M...M....M...M.',
  '.M...M....M...M.',
  '.MMMMMMMMMMMMMM.',
  '.M...M....M...M.',
  '.M...M....M...M.',
  '..M..M....M..M..',
  '..MM........MM..',
  '....MMMMMMMM....',
  '................',
  '................',
]

// Themes & ETFs — basket with bars inside
const ICON_THEMES_ETFS = [
  '................',
  '................',
  '...R........R...',
  '....R......R....',
  '....RRRRRRRR....',
  '....R...R..R....',
  '....R.R.R..R....',
  '....RRR.RRRR....',
  '....RRRRRRRR....',
  '....R......R....',
  '....RRRRRRRR....',
  '.....R....R.....',
  '......RRRR......',
  '................',
  '................',
  '................',
]

// Bull mascot — 32×32, profile silhouette
const MASCOT_BULL = [
  '................................',
  '................................',
  '......GG..............GG........',
  '.....GGGG............GGGG.......',
  '.....GGGGG..........GGGGG.......',
  '......GGGGGGG....GGGGGGG........',
  '.......GGGGGGGGGGGGGGGG.........',
  '........GGGGGGGGGGGGGG..........',
  '.........GGGGGGGGGGGG...........',
  '........GGKKGGGGGGKKGG..........',
  '........GGKKGGGGGGKKGG..........',
  '.........GGGGGGGGGGGG...........',
  '..........GGGRRRRGGG............',
  '..........GGGGGGGGGG............',
  '...........GGGGGGGG.............',
  '...........GGGGGGGG.............',
  '..........GGGGGGGGGG............',
  '.........GGGGGGGGGGGG...........',
  '........GGGGGGGGGGGGGG..........',
  '.......GGGGGGGGGGGGGGGG.........',
  '......GGGGGGGGGGGGGGGGGG........',
  '......GGGGGGGGGGGGGGGGGG........',
  '......GGGGGGGGGGGGGGGGGG........',
  '......GGGG..GGGGGGGG..GGGG......',
  '......GGGG..GGGGGGGG..GGGG......',
  '......GGGG..GGGGGGGG..GGGG......',
  '......GGGG..GGGGGGGG..GGGG......',
  '......GGGG..GGGGGGGG..GGGG......',
  '......GGGG..GGGGGGGG..GGGG......',
  '......GGGG..GGGGGGGG..GGGG......',
  '................................',
  '................................',
]

// Bear mascot — same silhouette in red, eyes closed (inverted bar)
const MASCOT_BEAR = [
  '................................',
  '................................',
  '......RR..............RR........',
  '.....RRRR............RRRR.......',
  '.....RRRRR..........RRRRR.......',
  '......RRRRRRR....RRRRRRR........',
  '.......RRRRRRRRRRRRRRRR.........',
  '........RRRRRRRRRRRRRR..........',
  '.........RRRRRRRRRRRR...........',
  '........RRKKRRRRRRKKRR..........',
  '........RRKKRRRRRRKKRR..........',
  '.........RRRRRRRRRRRR...........',
  '..........RRRGGGGRRR............',
  '..........RRRRRRRRRR............',
  '...........RRRRRRRR.............',
  '...........RRRRRRRR.............',
  '..........RRRRRRRRRR............',
  '.........RRRRRRRRRRRR...........',
  '........RRRRRRRRRRRRRR..........',
  '.......RRRRRRRRRRRRRRRR.........',
  '......RRRRRRRRRRRRRRRRRR........',
  '......RRRRRRRRRRRRRRRRRR........',
  '......RRRRRRRRRRRRRRRRRR........',
  '......RRRR..RRRRRRRR..RRRR......',
  '......RRRR..RRRRRRRR..RRRR......',
  '......RRRR..RRRRRRRR..RRRR......',
  '......RRRR..RRRRRRRR..RRRR......',
  '......RRRR..RRRRRRRR..RRRR......',
  '......RRRR..RRRRRRRR..RRRR......',
  '......RRRR..RRRRRRRR..RRRR......',
  '................................',
  '................................',
]

// Lost-bull (404) — same as bull but with X eyes (using D for darker pixels)
const MASCOT_LOST_BULL = [
  '................................',
  '................................',
  '......LL..............LL........',
  '.....LLLL............LLLL.......',
  '.....LLLLL..........LLLLL.......',
  '......LLLLLLL....LLLLLLL........',
  '.......LLLLLLLLLLLLLLLL.........',
  '........LLLLLLLLLLLLLL..........',
  '.........LLLLLLLLLLLL...........',
  '........LLDLLLLLLLLDLL..........',
  '........LLLDLLLLLLDLLL..........',
  '.........LLLLLLLLLLLL...........',
  '..........LLLDDDDDLLL...........',
  '..........LLLDDDDDLLL...........',
  '...........LLLLLLLL.............',
  '...........LLLLLLLL.............',
  '..........LLLLLLLLLL............',
  '.........LLLLLLLLLLLL...........',
  '........LLLLLLLLLLLLLL..........',
  '.......LLLLLLLLLLLLLLLL.........',
  '......LLLLLLLLLLLLLLLLLL........',
  '......LLLLLLLLLLLLLLLLLL........',
  '......LLLLLLLLLLLLLLLLLL........',
  '......LLLL..LLLLLLLL..LLLL......',
  '......LLLL..LLLLLLLL..LLLL......',
  '......LLLL..LLLLLLLL..LLLL......',
  '......LLLL..LLLLLLLL..LLLL......',
  '......LLLL..LLLLLLLL..LLLL......',
  '......LLLL..LLLLLLLL..LLLL......',
  '......LLLL..LLLLLLLL..LLLL......',
  '................................',
  '................................',
]

// ----------------------------------------------------------------------
// Build
// ----------------------------------------------------------------------

const ASSETS = {
  'logo-mark': LOGO_MARK,
  'logo-mark-32': LOGO_MARK_32,
  'category-ai-equities': ICON_AI_EQUITIES,
  'category-earnings': ICON_EARNINGS,
  'category-sectors': ICON_SECTORS,
  'category-macro': ICON_MACRO,
  'category-themes-etfs': ICON_THEMES_ETFS,
  'mascot-bull': MASCOT_BULL,
  'mascot-bear': MASCOT_BEAR,
  'mascot-lost-bull': MASCOT_LOST_BULL,
}

await fs.mkdir(OUT, { recursive: true })

for (const [name, grid] of Object.entries(ASSETS)) {
  const svg = gridToSvg(grid)
  const file = path.join(OUT, `${name}.svg`)
  await fs.writeFile(file, svg, 'utf8')
  console.log(`✓ ${name}.svg (${grid[0].length}×${grid.length})`)
}

console.log(`\nGenerated ${Object.keys(ASSETS).length} assets in ${OUT}`)
