// Renders the crane productivity walkthrough (demo-crane-productivity.html, fictional data)
// frame by frame, 1920x1080 at 30 fps.
//
//   NODE_MODULES=<folder with chart.js and chartjs-plugin-datalabels> OUT_DIR=<frames folder> \
//     node linkedin/video-scripts/make_crane_video.js
//   ffmpeg -y -framerate 30 -i <frames>/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 \
//     -movflags +faststart linkedin/assets/video/crane-productivity.mp4
//
// STILL=<seconds,seconds,...> writes only those moments (to check the captions before a full run).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..', '..');
const NM = process.env.NODE_MODULES, OUT = process.env.OUT_DIR, FPS = 30;
const LIB = { 'chart.js@4.4.1': 'chart.js/dist/chart.umd.js',
              'chartjs-plugin-datalabels@2.2.0': 'chartjs-plugin-datalabels/dist/chartjs-plugin-datalabels.min.js' };

// What is on screen, second by second. `at` is the element the page scrolls to;
// `mark` lists what gets a yellow frame; <b> in a caption is highlighted.
const SCENES = [
  { t: 0,    at: 'top',       mark: ['.hero-card.gf .metric-foot div:nth-child(1)', '.hero-card.bf .metric-foot div:nth-child(1)'],
    cap: 'Which area is doing better?', sub: 'The green field area (GF) erected <b>122 t</b> so far this month. The brown field area (BF), <b>81 t</b>.' },
  { t: 5.5,  at: 'top',       mark: ['.hero-card.gf .metric-foot div:nth-child(2)', '.hero-card.bf .metric-foot div:nth-child(2)'],
    cap: 'Now count the cranes.', sub: 'GF used <b>60 crane-days</b>. BF used <b>27</b>.' },
  { t: 9.5,  at: 'top',       mark: ['.hero-card.gf .metric-val', '.hero-card.bf .metric-val'],
    cap: '<b>2.0 t</b> against <b>3.0 t</b> per crane-day.', sub: 'Each crane in BF lifts about 50 % more.' },
  { t: 14,   at: '#craneTon', mark: [],
    cap: 'The daily report shows tons per day.', sub: 'On tons, GF is ahead on <b>10 days out of 13</b>.' },
  { t: 19,   at: '#craneProd', mark: [],
    cap: 'Divide by the cranes on site.', sub: 'Per crane, BF is ahead on <b>10 days out of 13</b>.' },
  { t: 23.5, at: '#craneProd', mark: [{ chart: 'craneProd', set: 1, i: 5 }],
    cap: '7 July: <b>11.5 t</b> per crane.', sub: 'One heavy lift. Not a normal day.' },
  { t: 27,   at: '#craneProd', mark: [{ chart: 'craneProd', set: 1, i: 12 }],
    cap: '15 July: two cranes on site, <b>zero tons</b>.', sub: 'The tonnage report hides an idle day. This view shows it.' },
  { t: 31,   at: '#monthProd', mark: [],
    cap: 'Month after month, one question:', sub: 'is every crane <b>earning its place</b>?' },
  { t: 35.5, end: true },
];
const TOTAL = 41;

const CSS = `
html{scroll-behavior:auto!important}
#vcap{position:fixed;left:44px;right:44px;bottom:26px;z-index:50;background:#fff;border-radius:18px;padding:16px 28px 18px;
  box-shadow:0 10px 34px rgba(20,32,46,.22),0 0 0 1.5px rgba(20,49,95,.10);font-family:Inter,system-ui,sans-serif;color:#14202E}
#vcap .c{font-size:31px;font-weight:800;line-height:1.2;letter-spacing:-.01em}
#vcap .s{font-size:23px;font-weight:500;line-height:1.3;margin-top:5px;color:#33404F}
#vcap b{background:linear-gradient(transparent 58%,#F6D84C 58%);font-weight:800;color:#14202E;padding:0 2px}
#vcap .tag{position:absolute;right:22px;top:-13px;background:#14315F;color:#fff;font-size:13px;font-weight:700;letter-spacing:.06em;
  padding:4px 12px;border-radius:999px;text-transform:uppercase}
.vmark{position:fixed;z-index:40;border:4px solid #F2B705;border-radius:14px;box-shadow:0 0 0 6px rgba(246,216,76,.35);pointer-events:none}
.vmark.dot{border-radius:50%}
#vend{position:fixed;inset:0;z-index:60;background:#F5F7FB;display:flex;flex-direction:column;align-items:center;justify-content:center;
  font-family:Inter,system-ui,sans-serif;color:#14202E;text-align:center}
#vend .k{font-size:17px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#1F6FBF}
#vend .f{font-size:76px;font-weight:800;letter-spacing:-.02em;margin:14px 0 6px}
#vend .f b{background:linear-gradient(transparent 60%,#F6D84C 60%);padding:0 8px}
#vend .p{font-size:27px;font-weight:500;color:#33404F;max-width:900px;line-height:1.35}
#vend .w{margin-top:26px;font-size:21px;font-weight:600;color:#14315F;background:#fff;border-radius:14px;padding:14px 26px;
  box-shadow:0 0 0 1.5px rgba(20,49,95,.12)}
#vend .a{position:absolute;bottom:44px;left:0;right:0;font-size:19px;color:#4A5563}
#vend .a strong{color:#14202E;font-weight:800}
`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  await page.route('**cdn.jsdelivr.net/**', r => {
    const k = Object.keys(LIB).find(x => r.request().url().includes(x));
    return k ? r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(path.join(NM, LIB[k])) }) : r.abort();
  });
  await page.goto('file://' + path.join(REPO, 'demo-crane-productivity.html'));
  await page.waitForTimeout(1500);
  await page.addStyleTag({ content: CSS });
  await page.evaluate(scenes => {
    const cap = document.createElement('div'); cap.id = 'vcap';
    cap.innerHTML = '<div class="tag">Demo · fictional data</div><div class="c"></div><div class="s"></div>';
    document.body.appendChild(cap);
    const end = document.createElement('div'); end.id = 'vend'; end.style.opacity = 0;
    end.innerHTML = `<div class="k">The measure</div><div class="f"><b>Tons ÷ crane-days</b></div>
      <div class="p">Your daily report and your equipment log already hold both numbers.</div>
      <div class="w">The same division works for welders, scaffolders and cable pullers.</div>
      <div class="a"><strong>Muhammad Usman, PMP</strong> · Project Controls Manager · 18 years in construction<br>
      Demo on fictional data · osman2k4-dot.github.io/Dashboards</div>`;
    document.body.appendChild(end);
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const yOf = at => at === 'top' ? 0 : Math.max(0, document.querySelector(at).closest('.card').getBoundingClientRect().top + window.scrollY - 26);
    const rectOf = m => {
      if (typeof m === 'string') { const r = document.querySelector(m).getBoundingClientRect(); return { x: r.left - 10, y: r.top - 8, w: r.width + 20, h: r.height + 16 }; }
      const cv = document.getElementById(m.chart), c = Chart.getChart(cv), p = c.getDatasetMeta(m.set).data[m.i], r = cv.getBoundingClientRect();
      return { x: r.left + p.x - 22, y: r.top + p.y - 22, w: 44, h: 44, dot: true };
    };
    window.__frame = t => {
      let i = 0; while (i + 1 < scenes.length && scenes[i + 1].t <= t) i++;
      const s = scenes[i], prev = scenes[Math.max(0, i - 1)], dt = t - s.t;
      document.querySelectorAll('.vmark').forEach(e => e.remove());
      if (s.end) { end.style.opacity = Math.min(1, dt / 0.5); cap.style.opacity = Math.max(0, 1 - dt / 0.3); return; }
      end.style.opacity = 0;
      const y0 = yOf(prev.at), y1 = yOf(s.at);
      window.scrollTo(0, y0 + (y1 - y0) * ease(Math.min(1, dt / 1.1)));
      const next = scenes[i + 1], out = next ? Math.min(1, (next.t - t) / 0.25) : 1;      // fade out before the next caption
      cap.style.opacity = Math.min(1, i === 0 ? 1 : dt / 0.3, out);
      cap.querySelector('.c').innerHTML = s.cap; cap.querySelector('.s').innerHTML = s.sub;
      const moving = y0 !== y1 && dt < 1.1;
      if (!moving && dt > (i === 0 ? 1.2 : 0.5)) for (const m of s.mark) {
        const r = rectOf(m), e = document.createElement('div'); e.className = 'vmark' + (r.dot ? ' dot' : '');
        e.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;opacity:${Math.min(1, (dt - (i === 0 ? 1.2 : 0.5)) / 0.25, out)}`;
        document.body.appendChild(e);
      }
    };
  }, SCENES);

  fs.mkdirSync(OUT, { recursive: true });
  if (process.env.STILL) {
    for (const t of process.env.STILL.split(',').map(Number)) {
      await page.evaluate(x => window.__frame(x), t);
      await page.screenshot({ path: path.join(OUT, `still-${String(t).replace('.', '_')}.jpg`), type: 'jpeg', quality: 90 });
    }
  } else {
    for (let n = 0; n < TOTAL * FPS; n++) {
      await page.evaluate(x => window.__frame(x), n / FPS);
      await page.screenshot({ path: path.join(OUT, `f${String(n).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 93 });
      if (n % 150 === 0) console.log('frame', n);
    }
  }
  await browser.close();
})();
