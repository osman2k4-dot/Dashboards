// Card for post-39: cost overrun by project type, from Appendix A of "How Big Things Get Done".
// Render: node .claude/skills/linkedin-posts/scripts/render_cards.js linkedin/cards/week-2026-12-14.js linkedin/assets/week-2026-12-14
//
// Figures: mean cost overrun, % of projects in the tail (overrun of 50 % or more), mean overrun in the tail.
// Confirmed against secondary copies of the table on 3 Dec 2026: nuclear power, hydroelectric dams, buildings,
// rail, airports, tunnels, wind power, solar power. From recollection of the book, to be checked by the user
// against their copy before the post is approved: oil and gas, bridges, roads, pipelines.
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
        `<div class="src" style="margin-top:16px">Source: Flyvbjerg &amp; Gardner, How Big Things Get Done (2023), Appendix A. Real terms, from the final approved budget.</div></div>` +
        kit.box('The average hides the tail', 'About <b>1 in 5</b> oil and gas projects goes over by 50 % or more. Those average <b>121 % over</b>.'),
      tag: '#ProjectControls',
    }),
  };
};
