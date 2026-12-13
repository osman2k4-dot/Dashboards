// Cards for the week of 14 Dec 2026.
// 01: post-39, cost overrun by project type, from Appendix A of "How Big Things Get Done" (published 11 Dec; do not re-render).
// 02: post-32, an IFC drawing with ten holds. The sheet is a sketch, not a real drawing, and carries no figures.
// Render one card only: add its name as a third argument, for example 02-ifc-with-holds.
// Render: node .claude/skills/linkedin-posts/scripts/render_cards.js linkedin/cards/week-2026-12-14.js linkedin/assets/week-2026-12-14
//
// Figures: (A) mean cost overrun, (B) % of projects in the tail (overrun of 50 % or more), (C) mean overrun in the tail.
// Every figure on the card was checked on 3 Dec 2026 against screenshots of the table in the user's Kindle edition
// (Appendix A, "Base rates for cost risk", page 191 of 286). Rows used here, as A/B/C:
// nuclear power 120/55/204, hydroelectric dams 75/37/186, buildings 62/39/206, rail 39/28/116, airports 39/43/88,
// tunnels 37/28/103, oil and gas 34/19/121, bridges 26/21/107, roads 16/11/102, pipelines 14/9/110,
// wind power 13/7/97, solar power 1/2/50.
const ROWS = [
  ['Nuclear power', 120],
  ['Hydroelectric dams', 75],
  ['Buildings', 62],
  ['Rail', 39],
  ['Airports', 39],
  ['Tunnels', 37],
  ['Oil and gas', 34, true],
  ['Bridges', 26],
  ['Roads', 16],
  ['Pipelines', 14],
  ['Wind power', 13],
  ['Solar power', 1],
];
const MAX = 120;

// Card 02: one sketched drawing sheet, stamped IFC, with ten hold clouds. Positions are [x, y] of each cloud on a 920 x 470 sheet.
const HOLDS = [[40, 34], [214, 62], [390, 30], [564, 66], [734, 34], [58, 176], [230, 206], [404, 172], [574, 210], [738, 176]];
const sheet = () => {
  const line = '#B9C6D3', pipe = '#7DBDEB';
  const bg =
    // pipe rack, equipment and lines, drawn faint so the holds stand out
    `<g fill="none" stroke="${line}" stroke-width="3">` +
    `<path d="M30 120H890M30 150H890M30 262H890M30 292H890"/>` +
    `<path d="M130 40V330M310 40V330M490 40V330M670 40V330M850 40V330" stroke-dasharray="10 8"/>` +
    `<rect x="170" y="70" width="90" height="34"/><rect x="530" y="76" width="110" height="30"/><rect x="350" y="304" width="100" height="30"/>` +
    `</g>` +
    `<g fill="none" stroke="${pipe}" stroke-width="5"><path d="M30 135H420V222H720V135H890"/><path d="M90 277H300V320H640V277H890"/></g>` +
    `<g fill="#fff" stroke="${line}" stroke-width="3"><circle cx="215" cy="222" r="26"/><circle cx="575" cy="320" r="22"/><circle cx="800" cy="222" r="26"/></g>`;
  const holds = HOLDS.map(([x, y], i) =>
    `<g><rect x="${x}" y="${y}" width="150" height="58" rx="29" fill="#FFF1E3" stroke="#EC6F0A" stroke-width="4" stroke-dasharray="12 7"/>` +
    `<text x="${x + 75}" y="${y + 39}" text-anchor="middle" font-size="27" font-weight="800" fill="#B14F00">HOLD ${i + 1}</text></g>`).join('');
  const titleBlock =
    `<g><rect x="560" y="362" width="340" height="88" fill="#fff" stroke="#14202E" stroke-width="3"/>` +
    `<path d="M560 406H900M790 406V450" stroke="#14202E" stroke-width="2"/>` +
    `<text x="574" y="393" font-size="22" font-weight="700" fill="#14202E">Piping layout (sketch)</text>` +
    `<text x="574" y="437" font-size="21" font-weight="600" fill="#4A5563">Status: IFC</text>` +
    `<text x="804" y="437" font-size="21" font-weight="700" fill="#14202E">Rev 0</text></g>`;
  const stamp =
    `<g transform="rotate(-4 285 396)"><rect x="36" y="360" width="498" height="72" rx="8" fill="#fff" stroke="#14315F" stroke-width="5"/>` +
    `<text x="285" y="406" text-anchor="middle" font-size="28" font-weight="800" letter-spacing="1" fill="#14315F">ISSUED FOR CONSTRUCTION</text></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 470" width="920" height="470" style="display:block;font-family:Inter,system-ui,sans-serif">` +
    `<rect x="2" y="2" width="916" height="466" rx="10" fill="#FBFCFD" stroke="#14202E" stroke-width="4"/>` +
    `<rect x="16" y="16" width="888" height="438" fill="none" stroke="#14202E" stroke-width="1.5"/>` +
    bg + holds + titleBlock + stamp + `</svg>`;
};

module.exports = kit => {
  const css = `<style>
.ov{display:grid;grid-template-columns:270px 1fr;column-gap:20px;row-gap:9px;align-items:center}
.ov .lb{font-size:27px;font-weight:600;white-space:nowrap}
.ov .br{display:flex;align-items:center;gap:14px}
.ov .br i{display:block;height:30px;border-radius:5px;background:#14315F;min-width:6px}
.ov .br b{font-size:28px;font-weight:800;letter-spacing:-.01em;white-space:nowrap}
.ov .hot.lb{color:#B14F00;font-weight:800}
.ov .hot i{background:${kit.HOT}}
.ov .hot b{color:#B14F00}
</style>`;
  const rows = ROWS.map(([label, v, hot]) =>
    `<div class="lb${hot ? ' hot' : ''}">${label}</div><div class="br${hot ? ' hot' : ''}"><i style="width:${(v / MAX * 78).toFixed(1)}%"></i><b>+${v} %</b></div>`).join('');
  return {
    '01-cost-overrun-by-type': kit.card({
      kicker: 'The table at the back of How Big Things Get Done',
      title: `How far over budget?<br>${kit.mark('It depends what you build.')}`,
      body: css +
        `<div><div class="cap" style="text-transform:none;letter-spacing:0;font-size:24px;margin-bottom:16px">Average cost overrun by type of project (12 of the 25 types)</div>` +
        `<div class="ov">${rows}</div>` +
        `<div class="src" style="margin-top:16px">Source: Flyvbjerg &amp; Gardner, How Big Things Get Done (2023), Appendix A. Database of 16,000+ projects in 136 countries. Overrun in real terms.</div></div>` +
        kit.box('How to read the oil and gas row', '<b>34 %</b> over on average. <b>19 %</b> of projects went over by 50 % or more, and those averaged <b>121 % over</b>.'),
      tag: '#ProjectControls',
    }),
    '02-ifc-with-holds': kit.card({
      kicker: 'Notes from 18 years in construction',
      title: `Issued for construction,<br>${kit.mark('or issued for waiting?')}`,
      body:
        `<div><div class="cap" style="text-transform:none;letter-spacing:0;font-size:25px;margin-bottom:14px">One drawing on the register: stamped IFC, ten holds still open</div>` +
        sheet() +
        `<div class="src" style="margin-top:12px">Illustration, not a real drawing. On the progress report it counts as issued.</div></div>` +
        kit.box('Count this instead', 'Drawings with <b>zero holds</b>, against the drawings site needs in the next eight weeks.'),
      tag: '#ProjectControls',
    }),
  };
};
