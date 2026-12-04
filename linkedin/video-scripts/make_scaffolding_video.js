// Renders the scaffolding walkthrough (demo-scaffolding.html, fictional data), Overview tab only,
// frame by frame, 1920x1080 at 30 fps. The other tabs are not shown.
//
//   OUT_DIR=<frames folder> node linkedin/video-scripts/make_scaffolding_video.js
//   ffmpeg -y -framerate 30 -i <frames>/f%05d.jpg -c:v libx264 -preset slow -pix_fmt yuv420p -crf 18 \
//     -movflags +faststart linkedin/assets/video/scaffolding-productivity.mp4
//
// STILL=<seconds,seconds,...> writes only those moments (to check the captions before a full run).
//
// Figures in the captions, from the page's own DATA (20 days, 27 Jun to 16 Jul):
//   green field: erected 8,125 m3, dismantled 6,008 m3, 817 scaffolder-days erecting + 605 dismantling
//   brown field: erected 9,997 m3, dismantled 3,386 m3, 791 scaffolder-days erecting + 196 dismantling
//   erection / all scaffolder-days: 8,125 / 1,422 = 5.7 and 9,997 / 987 = 10.1 ("about 10": the daily
//   headcount adds up to 1,000, which gives 10.0)
//   erection / erecting scaffolder-days: 9.9 and 12.6 (the two productivity cards)
//   standing: 9,997 - 3,386 = 6,611 m3 more in brown field; 16 July green field: 184 m3 up, 768 m3 down, 85 men
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..', '..');
const OUT = process.env.OUT_DIR, FPS = 30;

// What is on screen, second by second. `at` is 'top' or the number of the panel the page scrolls to
// (0 green field chart, 1 brown field chart, 2 productivity table); `dy` stops that many pixels short, so the
// panel above stays in view. `mark` lists what gets a yellow frame:
// {card: n} a KPI card, {bar: [panel, day]} one day's bar, {cell: [row, column]} a cell of the table.
const SCENES = [
  { t: 0,    at: 'top', mark: [{ card: 1 }, { card: 5 }],
    cap: 'Which scaffolding crew is doing better?', sub: 'In 20 days the green field erected <b>8,125 m³</b>. The brown field, <b>9,997 m³</b>.' },
  { t: 5.5,  at: 'top', mark: [{ card: 1 }, { card: 5 }],
    cap: 'Divide by all the scaffolders on site.', sub: 'Green field: <b>5.7 m³</b> per scaffolder-day. Brown field: about <b>10</b>.' },
  { t: 10.5, at: 'top', mark: [{ card: 3 }, { card: 7 }],
    cap: 'But every scaffold has to come down.', sub: 'Green field dismantled <b>6,008 m³</b>. Brown field, <b>3,386 m³</b>.' },
  { t: 15.5, at: 0,     mark: [],
    cap: 'Green field, day by day.', sub: 'Bottom of each bar: erected. Top of each bar: <b>dismantled</b>.' },
  { t: 20,   at: 0,     mark: [{ bar: [0, 19] }],
    cap: '16 July: <b>184 m³</b> up, <b>768 m³</b> down.', sub: '85 scaffolders on site, most of them dismantling.' },
  { t: 24.5, at: 1,     mark: [],
    cap: 'Brown field: much less came down.', sub: 'About <b>6,600 m³</b> more is standing than 20 days ago.' },
  { t: 29,   at: 2, dy: 330, mark: [{ cell: [1, 3] }, { cell: [1, 9] }],
    cap: 'Split the crew the same way.', sub: 'Green field: <b>817</b> scaffolder-days erecting, <b>605</b> dismantling.' },
  { t: 33.5, at: 'top', mark: [{ card: 4 }, { card: 8 }],
    cap: '<b>9.9</b> against <b>12.6</b> m³ per scaffolder-day.', sub: 'Count only the scaffolders who were erecting. The gap is much smaller.' },
  { t: 38.5, end: true },
];
const TOTAL = 44;

const CSS = `
html{scroll-behavior:auto!important}
body{padding-bottom:560px!important}
#vcap{position:fixed;left:44px;right:44px;bottom:26px;z-index:50;background:#fff;border-radius:18px;padding:16px 28px 18px;
  box-shadow:0 10px 34px rgba(20,32,46,.22),0 0 0 1.5px rgba(20,49,95,.10);font-family:Inter,system-ui,sans-serif;color:#14202E}
#vcap .c{font-size:31px;font-weight:800;line-height:1.2;letter-spacing:-.01em}
#vcap .s{font-size:23px;font-weight:500;line-height:1.3;margin-top:5px;color:#33404F}
#vcap b{background:linear-gradient(transparent 58%,#F6D84C 58%);font-weight:800;color:#14202E;padding:0 2px}
#vcap .tag{position:absolute;right:22px;top:-13px;background:#14315F;color:#fff;font-size:13px;font-weight:700;letter-spacing:.06em;
  padding:4px 12px;border-radius:999px;text-transform:uppercase}
.vmark{position:fixed;z-index:40;border:4px solid #F2B705;border-radius:14px;box-shadow:0 0 0 6px rgba(246,216,76,.35);pointer-events:none}
#vend{position:fixed;inset:0;z-index:60;background:#F5F7FB;display:flex;flex-direction:column;align-items:center;justify-content:center;
  font-family:Inter,system-ui,sans-serif;color:#14202E;text-align:center}
#vend .k{font-size:17px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#1F6FBF}
#vend .f{font-size:76px;font-weight:800;letter-spacing:-.02em;margin:14px 0 6px}
#vend .f b{background:linear-gradient(transparent 60%,#F6D84C 60%);padding:0 8px}
#vend .p{font-size:27px;font-weight:500;color:#33404F;max-width:940px;line-height:1.35}
#vend .w{margin-top:26px;font-size:21px;font-weight:600;color:#14315F;background:#fff;border-radius:14px;padding:14px 26px;
  box-shadow:0 0 0 1.5px rgba(20,49,95,.12)}
#vend .a{position:absolute;bottom:44px;left:0;right:0;font-size:19px;color:#4A5563}
#vend .a strong{color:#14202E;font-weight:800}
`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  await page.goto('file://' + path.join(REPO, 'demo-scaffolding.html'));
  await page.waitForTimeout(1200);
  await page.addStyleTag({ content: CSS });
  await page.evaluate(scenes => {
    // The floating "Load JSON" button is a tool for the page's owner, not part of the dashboard.
    [...document.querySelectorAll('body > button')].forEach(b => { if (/Load JSON/.test(b.textContent)) b.style.display = 'none'; });
    const cap = document.createElement('div'); cap.id = 'vcap';
    cap.innerHTML = '<div class="tag">Demo · fictional data</div><div class="c"></div><div class="s"></div>';
    document.body.appendChild(cap);
    const end = document.createElement('div'); end.id = 'vend'; end.style.opacity = 0;
    end.innerHTML = `<div class="k">The measure</div><div class="f"><b>m³ up and m³ down</b></div>
      <div class="p">Count the scaffolders for each one, and the productivity number is fair to the crew.</div>
      <div class="w">Erected minus dismantled = what is still standing on site.</div>
      <div class="a"><strong>Muhammad Usman, PMP</strong> · Project Controls Manager · 18 years in construction<br>
      Demo on fictional data · osman2k4-dot.github.io/Dashboards</div>`;
    document.body.appendChild(end);
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const panels = () => document.querySelectorAll('#view .panel');
    const yOf = s => s.at === 'top' ? 0 : Math.max(0, panels()[s.at].getBoundingClientRect().top + window.scrollY - 26 - (s.dy || 0));
    const pad = (r, px, py) => ({ x: r.left - px, y: r.top - py, w: r.right - r.left + 2 * px, h: r.bottom - r.top + 2 * py });
    const rectOf = m => {
      if (m.card) return pad(document.querySelector(`#view .cards .card:nth-child(${m.card})`).getBoundingClientRect(), 3, 3);
      if (m.cell) return pad(panels()[2].querySelector(`tbody tr:nth-child(${m.cell[0]}) td:nth-child(${m.cell[1]})`).getBoundingClientRect(), 2, 2);
      // One day's bar: three rects per day (erection, modification, dismantling), in that order.
      const rs = panels()[m.bar[0]].querySelectorAll('svg rect'), i = m.bar[1] * 3;
      const a = rs[i].getBoundingClientRect(), b = rs[i + 2].getBoundingClientRect();
      return pad({ left: Math.min(a.left, b.left), right: Math.max(a.right, b.right), top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom) }, 10, 10);
    };
    window.__frame = t => {
      let i = 0; while (i + 1 < scenes.length && scenes[i + 1].t <= t) i++;
      const s = scenes[i], prev = scenes[Math.max(0, i - 1)], dt = t - s.t;
      document.querySelectorAll('.vmark').forEach(e => e.remove());
      if (s.end) { end.style.opacity = Math.min(1, dt / 0.5); cap.style.opacity = Math.max(0, 1 - dt / 0.3); return; }
      end.style.opacity = 0;
      const y0 = yOf(prev), y1 = yOf(s);
      window.scrollTo(0, y0 + (y1 - y0) * ease(Math.min(1, dt / 1.1)));
      const next = scenes[i + 1], out = next ? Math.min(1, (next.t - t) / 0.25) : 1;      // fade out before the next caption
      cap.style.opacity = Math.min(1, i === 0 ? 1 : dt / 0.3, out);
      cap.querySelector('.c').innerHTML = s.cap; cap.querySelector('.s').innerHTML = s.sub;
      const moving = y0 !== y1 && dt < 1.1, wait = i === 0 ? 1.2 : (y0 !== y1 ? 1.2 : 0.5);
      if (!moving && dt > wait) for (const m of s.mark) {
        const r = rectOf(m), e = document.createElement('div'); e.className = 'vmark';
        e.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;opacity:${Math.min(1, (dt - wait) / 0.25, out)}`;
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
