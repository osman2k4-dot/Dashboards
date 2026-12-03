// Card for post-39: cost overrun by project type, from Appendix A of "How Big Things Get Done".
// Render: node .claude/skills/linkedin-posts/scripts/render_cards.js linkedin/cards/week-2026-12-14.js linkedin/assets/week-2026-12-14
//
// Figures: mean cost overrun, % of projects in the tail (overrun of 50 % or more), mean overrun in the tail.
// Every figure on the card was confirmed on 3 Dec 2026 against secondary copies of the table found by search
// (the book itself could not be opened): nuclear power 120/55/204, hydroelectric dams 75/37/186,
// buildings 62/39/206, rail 39/28/116, airports 39/43/88, tunnels 37/28/103, oil and gas 34 (mean only),
// wind power 13, energy transmission 8/4/166, solar power 1.
// Left off until the user confirms them from their copy: bridges 26, roads 16, pipelines 14,
// and the oil and gas tail figures (19 % in the tail, 121 % mean in the tail).
const ROWS = [
  ['Nuclear power', 120],
  ['Hydroelectric dams', 75],
  ['Buildings', 62],
  ['Rail', 39],
  ['Airports', 39],
  ['Tunnels', 37],
  ['Oil and gas', 34, true],
  ['Wind power', 13],
  ['Energy transmission', 8],
  ['Solar power', 1],
];
const MAX = 120;

module.exports = kit => {
  const css = `<style>
.ov{display:grid;grid-template-columns:270px 1fr;column-gap:20px;row-gap:15px;align-items:center}
.ov .lb{font-size:27px;font-weight:600;white-space:nowrap}
.ov .br{display:flex;align-items:center;gap:14px}
.ov .br i{display:block;height:34px;border-radius:5px;background:#14315F;min-width:6px}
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
        `<div><div class="cap" style="text-transform:none;letter-spacing:0;font-size:24px;margin-bottom:16px">Average cost overrun by type of project (10 of the 25 types)</div>` +
        `<div class="ov">${rows}</div>` +
        `<div class="src" style="margin-top:16px">Source: Flyvbjerg &amp; Gardner, How Big Things Get Done (2023), Appendix A. Real terms, from the final approved budget.</div></div>` +
        kit.box('The average hides the tail', 'About <b>2 in 5</b> building projects go over by 50 % or more. Those average <b>206 % over</b>.'),
      tag: '#ProjectControls',
    }),
  };
};
