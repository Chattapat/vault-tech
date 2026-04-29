#!/usr/bin/env node
/**
 * Generate pixel-art SVGs from compact grid definitions.
 *
 * Each design is a string array of equal-length rows. Characters map to
 * a colour key in PALETTE; "." or " " is transparent. Output goes to
 * /public/pixel/<name>.svg as a 1:1 pixel grid.
 *
 * Run: node scripts/build-pixel-art.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.resolve(__dirname, '../public/pixel')

const PALETTE = {
  // greens (bull, AI equities)
  L: '#5FFFB0', // light
  G: '#00FF88', // mid (token: bull)
  D: '#00A65A', // dark
  N: '#006B3A', // darkest

  // reds (bear, themes-etfs)
  l: '#FF9999', // light red
  R: '#FF4444', // mid (token: bear)
  r: '#C92020', // dark
  p: '#7A0000', // darkest

  // ambers
  Y: '#FFB000', // mid
  y: '#FFD86B', // light
  o: '#A86A00', // dark

  // cyans
  C: '#00E5FF', // mid
  c: '#7FF0FF', // light
  i: '#0088B0', // dark

  // magentas
  M: '#FF3DCD', // mid
  m: '#FF99E0', // light
  e: '#9A1A7A', // dark

  // neutrals
  W: '#EDEDED',
  w: '#A3A3A3',
  K: '#0A0A0A', // black
  s: '#2A2A2A', // shadow
}

function gridToSvg(grid) {
  const h = grid.length
  const w = grid[0].length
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges">${rects.join('')}</svg>\n`
}

// ----------------------------------------------------------------------
// Logo "V" mark — chunky pixel V with sheen highlight
// ----------------------------------------------------------------------
const LOGO_MARK = [
  '................',
  'GGG..........GGG',
  'LGG..........GGN',
  '.LGG........GGN.',
  '.LGG........GGN.',
  '..LGG......GGN..',
  '..LGG......GGN..',
  '...LGG....GGN...',
  '...LGG....GGN...',
  '....LGG..GGN....',
  '....LGG..GGN....',
  '.....LGGGGN.....',
  '.....LGGGGN.....',
  '......LGGN......',
  '......LGGN......',
  '................',
]

const LOGO_MARK_32 = [
  '................................',
  '................................',
  '..GGGG....................GGGG..',
  '..LGGG....................GGGN..',
  '..LGGG....................GGGN..',
  '..LGGG....................GGGN..',
  '...LGGG..................GGGN...',
  '...LGGG..................GGGN...',
  '...LGGG..................GGGN...',
  '....LGGG................GGGN....',
  '....LGGG................GGGN....',
  '....LGGG................GGGN....',
  '.....LGGG..............GGGN.....',
  '.....LGGG..............GGGN.....',
  '......LGGG............GGGN......',
  '......LGGG............GGGN......',
  '......LGGG............GGGN......',
  '.......LGGG..........GGGN.......',
  '.......LGGG..........GGGN.......',
  '........LGGG........GGGN........',
  '........LGGG........GGGN........',
  '.........LGGG......GGGN.........',
  '.........LGGG......GGGN.........',
  '..........LGGG....GGGN..........',
  '..........LGGGGGGGGGGN..........',
  '...........LGGGGGGGGN...........',
  '............LGGGGGGN............',
  '.............LGGGGN.............',
  '..............LGGN..............',
  '..............LGGN..............',
  '...............NN...............',
  '................................',
]

// ----------------------------------------------------------------------
// Category icons — 16×16 — each in the category's accent palette
// ----------------------------------------------------------------------

const ICON_AI_EQUITIES = [
  '................',
  '............LL..',
  '............LG..',
  '.........LL.LG..',
  '.........LG.GG..',
  '......LL.GG.GD..',
  '......LG.GG.GD..',
  '...LL.GG.GG.GD..',
  '...LG.GG.GD.GD..',
  '...GG.GD.GD.GD..',
  '...GD.GD.GD.GD..',
  '..NNNNNNNNNNNNN.',
  '..N.N.N.N.N.N.N.',
  '..NNNNNNNNNNNNN.',
  '...N..N..N..N...',
  '................',
]

const ICON_EARNINGS = [
  '................',
  '..yyyyyyyyy.....',
  '..yYYYYYYYy.....',
  '..yYooooYYy.....',
  '..yYYYYYYYy....y',
  '..yYoYoYoYy...yy',
  '..yYYYYYYYy..ooy',
  '..yYoYoYoYy..oyo',
  '..yYYYYYYYy..yoo',
  '..yyyyyyyyy...yy',
  '...............y',
  '................',
  '................',
  '................',
  '................',
  '................',
]

const ICON_SECTORS = [
  '................',
  '....cccccccc....',
  '....cCCCCCCi....',
  '....cCCCCCCi....',
  '....iiiiiiii....',
  '...ccccccccc....',
  '...cCCCCCCCi....',
  '...cCCCCCCCi....',
  '...iiiiiiiii....',
  '..ccccccccccc...',
  '..cCCCCCCCCCi...',
  '..cCCCCCCCCCi...',
  '..iiiiiiiiiii...',
  '................',
  '................',
  '................',
]

const ICON_MACRO = [
  '................',
  '....mmMMMMmm....',
  '..mmMeMMMeMmm...',
  '.mMMeMMMMMeMMm..',
  '.MMeMMMMMMMeMM..',
  '.MMMMMMMMMMMMM..',
  '.MeMMMMMMMMMeM..',
  '.MeMMMMMMMMMeM..',
  '.MMMMMMMMMMMMM..',
  '.MeMMMMMMMMMeM..',
  '.MMeMMMMMMMeMM..',
  '.mMMeMMMMMeMMm..',
  '..mmMeMMMeMmm...',
  '....mmMMMMmm....',
  '................',
  '................',
]

const ICON_THEMES_ETFS = [
  '................',
  '...l........l...',
  '....l......l....',
  '....RRRRRRRR....',
  '....RrRRRRrR....',
  '....RrRrrRrR....',
  '....RrRrrRrR....',
  '....RrRrrRrR....',
  '....RrRrrRrR....',
  '....RrrrrrrR....',
  '....RRRRRRRR....',
  '....rrrrrrrr....',
  '.....rRRRRr.....',
  '......RRRR......',
  '................',
  '................',
]

// ----------------------------------------------------------------------
// Mascots — 32×32 with 3-tone shading and richer detail
// ----------------------------------------------------------------------

const MASCOT_BULL = [
  '................................',
  '................................',
  '....NN....................NN....',
  '....NN....................NN....',
  '....DDLL................LDD.....',
  '...NDDLL..............LLDDN.....',
  '...NDDLLLLLLLLLLLLLLLLLLDDN.....',
  '....DDGGGGGGGGGGGGGGGGGGGDD.....',
  '....DGGLLLLLLLLLLLLLLLLLLLDD....',
  '....DGGGGGGGGGGGGGGGGGGGGGDD....',
  '....DGKKGGGGGGGGGGGGGGGKKGDD....',
  '....DGKKGGGGGGGGGGGGGGGKKGDD....',
  '....DGGGGGGGGGGGGGGGGGGGGGDD....',
  '....DDGGGGGRRRRRRRRRRGGGGDD.....',
  '.....DDGGGRRRRRRRRRRRRGGGDD.....',
  '......DDGGRRRRRRRRRRRRGGDD......',
  '......DDGGGRRRRRRRRRRGGGDD......',
  '......DDGGGGGKKKKKKGGGGGDD......',
  '.......DDGGGGKKKKKKGGGGDD.......',
  '........DDGGGGGGGGGGGGDD........',
  '.........DDGGGGGGGGGGDD.........',
  '..........DDGGGGGGGGDD..........',
  '...........DDDDDDDDDD...........',
  '...........DGGGGGGGGD...........',
  '...........DGGGGGGGGD...........',
  '...........DGGGGGGGGD...........',
  '..........DDGGGGGGGGDD..........',
  '..........DD......DDDD..........',
  '..........NN.......NN...........',
  '..........NN.......NN...........',
  '................................',
  '................................',
]

const MASCOT_BEAR = [
  '................................',
  '................................',
  '...pppp................pppp.....',
  '..pprrpp..............pprrpp....',
  '..prRRrp..............prRRrp....',
  '..prRRrp..............prRRrp....',
  '..pprrpp..............pprrpp....',
  '...pRRRRRRRRRRRRRRRRRRRRRRp.....',
  '...rRRllllllllllllllllllllRr....',
  '...rRRRRRRRRRRRRRRRRRRRRRRRr....',
  '...rRRKKRRRRRRRRRRRRRRRKKRRr....',
  '...rRRKKRRRRRRRRRRRRRRRKKRRr....',
  '...rRRRRRRRRRRRRRRRRRRRRRRRr....',
  '....rRRRRRGGGGGGGGGGRRRRRRr.....',
  '.....rRRRGGGGGGGGGGGGRRRRr......',
  '......rRRGGGGGGGGGGGGRRRr.......',
  '......rRRRGGGGGGGGGGRRRRr.......',
  '......rRRRRRKKKKKKRRRRRRr.......',
  '.......rRRRRKKKKKKRRRRr.........',
  '........rRRRRRRRRRRRRr..........',
  '.........rRRRRRRRRRRr...........',
  '..........rRRRRRRRRr............',
  '...........rrrrrrrrr............',
  '...........rRRRRRRRr............',
  '...........rRRRRRRRr............',
  '...........rRRRRRRRr............',
  '..........rrRRRRRRRrr...........',
  '..........rr......rrr...........',
  '..........pp.......pp...........',
  '..........pp.......pp...........',
  '................................',
  '................................',
]

const MASCOT_LOST_BULL = [
  '................................',
  '................................',
  '....ss....................ss....',
  '....ss....................ss....',
  '....DDww................wDD.....',
  '...sDDww..............wwDDs.....',
  '...sDDwwwwwwwwwwwwwwwwwwDDs.....',
  '....DDwwwwwwwwwwwwwwwwwwwDD.....',
  '....DwwwwwwwwwwwwwwwwwwwwwDD....',
  '....DwwwwwwwwwwwwwwwwwwwwwwDD...',
  '....DwKsKwwwwwwwwwwwwwwsKsKwDD..',
  '....DwsKswwwwwwwwwwwwwwsKswwDD..',
  '....DwwwwwwwwwwwwwwwwwwwwwwwDD..',
  '....DDwwwwwsssssssssswwwwwDD....',
  '.....DDwwwsssssssssssswwwDD.....',
  '......DDwwsssssssssssswwDD......',
  '......DDwwwsssssssssswwwDD......',
  '......DDwwwwwsKsKsKsKwwwwDD.....',
  '.......DDwwwwsKsKsKsKwwwDD......',
  '........DDwwwwwwwwwwwwwwDD......',
  '.........DDwwwwwwwwwwwDD........',
  '..........DDwwwwwwwwwDD.........',
  '...........DDDDDDDDDD...........',
  '...........DwwwwwwwwD...........',
  '...........DwwwwwwwwD...........',
  '...........DwwwwwwwwD...........',
  '..........DDwwwwwwwwDD..........',
  '..........DD......DDDD..........',
  '..........ss.......ss...........',
  '..........ss.......ss...........',
  '................................',
  '................................',
]

const MASCOT_OWL = [
  '................................',
  '................................',
  '......yyyyyyyyyyyyyyyyyyyyyy....',
  '.....yyYYYYYYYYYYYYYYYYYYYYyy...',
  '....yYYYYYYYYYYYYYYYYYYYYYYYY...',
  '....yYYYYYYYYYYYYYYYYYYYYYYYY...',
  '....yYYYWWWWYYYYYYYYWWWWYYYYy...',
  '....yYYWWWWWWYYYYYYWWWWWWYYYy...',
  '....yYYWWKKWWYYYYYYWWKKWWYYYy...',
  '....yYYWWKKWWYYYYYYWWKKWWYYYy...',
  '....yYYWWWWWWYYYYYYWWWWWWYYYy...',
  '....yYYYWWWWYYYYYYYYWWWWYYYYy...',
  '....yYYYYYYYYYYooYYYYYYYYYYYy...',
  '....yYYYYYYYYooooYYYYYYYYYYYy...',
  '.....yYYYYYYYYooYYYYYYYYYYYy....',
  '.....yYYYYYYYYYYYYYYYYYYYYYy....',
  '......yYYYYYYYYYYYYYYYYYYYy.....',
  '.......yYYYYYYYYYYYYYYYYYy......',
  '........yYooooYYooooYYooooy.....',
  '........yooYYooYYooYYooYYoy.....',
  '........yooYYooYYooYYooYYoy.....',
  '........yooYYooYYooYYooYYoy.....',
  '........yYooooYYooooYYoooo......',
  '.........yYYYYYYYYYYYYYYYy......',
  '..........yyYYYYYYYYYYYYy.......',
  '............yYYYYYYYYYYy........',
  '............ooo......ooo........',
  '............ooo......ooo........',
  '............ooo......ooo........',
  '................................',
  '................................',
  '................................',
]

const MASCOT_CHIP = [
  '................................',
  '................................',
  '......CC......CC......CC........',
  '......CC......CC......CC........',
  '......CC......CC......CC........',
  '...iiiiiiiiiiiiiiiiiiii.........',
  '..iMMMMMMMMMMMMMMMMMMMMi........',
  '..iMmmmmmmmmmmmmmmmmmmMi........',
  '..iMmCCCCCCCCCCCCCCCCmMi........',
  '..iMmCKKKKKKKKKKKKKKCmMi........',
  '..iMmCKWWWWWWWWWWWWKCmMi....CC..',
  '..iMmCKWcccccccccccWKCmMi...CC..',
  '..iMmCKWcAcAcAcAcAcWKCmMi...CC..',
  '..iMmCKWcccccccccccWKCmMi...CC..',
  '..iMmCKWWWWWWWWWWWWKCmMi....CC..',
  '..iMmCKKKKKKKKKKKKKKCmMi........',
  '..iMmCCCCCCCCCCCCCCCCmMi........',
  '..iMmmmmmmmmmmmmmmmmmmMi........',
  '..iMMMMMMMMMMMMMMMMMMMMi........',
  '...iiiiiiiiiiiiiiiiiiii.........',
  '......CC......CC......CC........',
  '......CC......CC......CC........',
  '......CC......CC......CC........',
  '................................',
  '................................',
  '................................',
  '................................',
  '................................',
  '................................',
  '................................',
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
  'mascot-owl': MASCOT_OWL,
  'mascot-chip': MASCOT_CHIP,
}

await fs.mkdir(OUT, { recursive: true })

for (const [name, grid] of Object.entries(ASSETS)) {
  const svg = gridToSvg(grid)
  const file = path.join(OUT, `${name}.svg`)
  await fs.writeFile(file, svg, 'utf8')
  console.log(`✓ ${name}.svg (${grid[0].length}×${grid.length})`)
}

console.log(`\nGenerated ${Object.keys(ASSETS).length} assets in ${OUT}`)
