# LinkedIn plan and status

Last updated: 17 Dec 2026. Working branch: `claude/kind-galileo-d2dwb7`. Posting times (UAE): Monday to Thursday 12:30, Friday 11:00.

Handover, 11 Dec 2026: the cloud session that ran this work was deleted by mistake that day. A new session took over on the same branch and starts from this file. Scheduled tasks fire into one session, so a task made by the old session cannot reach the new one; every post has to be scheduled again from the session that is running now.

## Posted

| Date | Post file | Link |
|---|---|---|
| 10 to 11 Nov | post-03 piping 4D, post-05 P6 baseline with AI | see the workflow run logs |
| Mon 16 Nov | post-14 AI system overview | see the workflow run log |
| Tue 17 Nov | post-15 baseline engine | see the workflow run log |
| Wed 18 Nov | post-16 loading and curves | https://www.linkedin.com/feed/update/urn:li:share:7528676133001883648/ |
| Thu 19 Nov | post-17 audit and float | https://www.linkedin.com/feed/update/urn:li:ugcPost:7529038581454233600/ |
| Fri 20 Nov | post-18 records, mail, contracts | https://www.linkedin.com/feed/update/urn:li:share:7529400970385096704/ |
| Mon 23 Nov | post-21 "92 % complete" | https://www.linkedin.com/feed/update/urn:li:share:7530548562540007424/ |
| Tue 24 Nov | post-22 4D video, area vs system | https://www.linkedin.com/feed/update/urn:li:ugcPost:7530910882118258688/ |
| Wed 25 Nov | post-23 who owns the float | https://www.linkedin.com/feed/update/urn:li:share:7531273336409083904/ |
| Thu 26 Nov | post-24 two plans | https://www.linkedin.com/feed/update/urn:li:share:7531635613066792960/ |
| Fri 27 Nov | post-25 AI and the planner | https://www.linkedin.com/feed/update/urn:li:share:7531975506020200448/ |
| Tue 1 Dec | post-29 still late | https://www.linkedin.com/feed/update/urn:li:share:7533447672867811330/ |
| Wed 2 Dec | post-27 National Day | https://www.linkedin.com/feed/update/urn:li:share:7533787310652362752/ |
| Fri 4 Dec | post-26 recovery schedule | https://www.linkedin.com/feed/update/urn:li:share:7534512240549593088/ |
| Mon 7 Dec | post-30 How Big Things Get Done | https://www.linkedin.com/feed/update/urn:li:share:7535622019745374208/ |
| Fri 11 Dec | post-39 cost overrun table | https://www.linkedin.com/feed/update/urn:li:share:7537048877116497920/ |
| Mon 14 Dec | post-38 crane productivity (video) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7538158647571476480/ |

## Scheduled

| Date and time (UAE) | Post file | Scheduled task (main session) | Backup task (standby session) |
|---|---|---|---|
| Fri 18 Dec, 11:00 | post-40 scaffolding (video) | `trig_01KRgoGJwTYMwADQsfPoD2ZT` | 11:30, `trig_01JyVA55uK1f9TMzT1AQb1UU` |

Scheduled on 13 Dec from the new session, after the user said "proceed for all posts". Each task fires into the session that made it and refuses to publish if it arrives on a later day than its date. A dry run for post-38 on 13 Dec (run 24) passed: the token is valid and the workflow can be started from this session.

Backups, approved by the user on 13 Dec for these three posts: 30 minutes after each post a second task fires into a separate standby session, `session_01VJg2qCU6JkC3zup3kbUARQ`, titled "LinkedIn backup (keep, do not delete)". It has this repository attached and does nothing until a backup task arrives. The backup publishes the post only if today has no run for that post file, then tells the user and the main session. A main task that arrives within five minutes before or ten minutes after its backup time waits until that window has passed, so the two cannot publish together. The standby session passed its own dry run on 13 Dec (run 25). If the user deletes the standby session, the backups are gone: check that it still exists before relying on them. For posts after 18 Dec, ask the user whether they want backups again. How it is set up is in the skill's `references/posting-and-scheduling.md`.

Checked on 11 Dec after the handover: every LinkedIn task the old session made has fired and is switched off, the last one being the 11 Dec post. None is waiting. The workflow has no run on 9 Dec, so post-38 was not published.

The user approved posts 26 and 30 on 30 Nov, with post-29 (posted Tue 1 Dec) and post-27 (posted Wed 2 Dec). They approved post-38 on 3 Dec, after the humanize pass, and asked for the public demo page to be updated so it matches the video.

## December plan

Status key: **ready** = text and card done, waiting for approval; **text** = text drafted, card or video still to make; **later** = cannot be written yet. Nothing below is scheduled until the user approves it.

| Date (UAE time) | Post | File | Status |
|---|---|---|---|
| Tue 1 Dec, 12:30 | More planners, more specifications, still late | post-29 | posted |
| Wed 2 Dec, 11:00 | UAE National Day | post-27 | posted (text only) |
| Fri 4 Dec, 11:00 | Recovery schedule: who pays for it? | post-26 | posted |
| Mon 7 Dec, 12:30 | How Big Things Get Done: five lessons | post-30 | posted |
| Wed 9 Dec, 12:30 | Crane productivity: tons per crane-day (portfolio demo, video) | post-38 | NOT POSTED on 9 Dec: the scheduled task fired on time but reached the old session only on Fri 11 Dec, about 46 hours late, so nothing was published. Moved to Mon 14 Dec, see below. It replaced the poll: the user asked on 3 Dec for a portfolio piece that leaders and peers can use in their own work |
| Fri 11 Dec, 11:00 | Cost overrun by type of project: the table in Appendix A of How Big Things Get Done | post-39 | posted. On 4 Dec the user asked to change the 11 Dec post and chose to move this one here from 18 Dec. Its text says "on Monday" for the 7 Dec book post, so fix that line if either date moves |
| Mon 14 Dec, 12:30 | Crane productivity: tons per crane-day (portfolio demo, video) | post-38 | posted at 12:30 by the main task, which arrived on time (run 26). Its backup task was left to fire at 13:00; it should find the run and do nothing |
| Wed 16 Dec, 12:30 | An IFC drawing with ten holds is not IFC | post-32 | NOT POSTED on 16 Dec. Both the main task (12:30) and its backup (13:00) fired on time but reached their sessions only on Thu 17 Dec at 06:13 UAE, about 17 hours late and at the same moment, so neither published (each refuses on a later day). The workflow has no run on 16 Dec. Still approved; waiting for the user to pick a new date. Moved here from Mon 14 Dec and approved on 13 Dec. Two lines were reworded in the humanize pass and the card was made that day (`linkedin/assets/week-2026-12-14/02-ifc-with-holds.png`, a sketch of one drawing stamped IFC with ten holds; no figures on it). The user read "What I count instead" and did not change it |
| no date yet | 4D video 2: one test pack, from the list to 3D | post-33 (.txt) | text; video to make. It lost its Wed 16 Dec slot to post-32 on 13 Dec and needs a new date from the user |
| Fri 18 Dec, 11:00 | Scaffolding: what went up and what came down (portfolio demo, video) | post-40 | scheduled. Approved on 13 Dec after the user asked for two statements to be removed (see open points). The user asked for the post on 4 Dec. Video `linkedin/assets/video/scaffolding-productivity.mp4` (44 s, Overview tab only), made with `linkedin/video-scripts/make_scaffolding_video.js` |
| Mon 21 Dec, 12:30 | Forecast with the rate you achieved | post-35 | text |
| Wed 23 Dec, 12:30 | Advice to a planner starting in 2027 | post-36 | text |
| Tue 29 Dec, 12:30 | 2026: what I built and what I learned | post-37 | text |

No posts on 25 December or 1 January.

On 13 Dec the user asked for next week's posts. They were shown posts 38, 32 and 40 in full with the card and the two videos, and answered "Remove fact from Scaffolding and proceed for all posts". That approved the three dates above. Post-33 was planned for Wed 16 Dec and gave its slot to post-32.

## Open points

- Late delivery of scheduled tasks: the Wed 9 Dec task (post-38) was queued on time but reached this session two days later, after the session's worker had restarted several times. A task that fires into this session only works while the session wakes up. Proposed to the user on 11 Dec: a second, backup task 30 minutes after each post that publishes only if no run for that file happened that day. The user said yes on 13 Dec; the three posts of 14 to 18 Dec each have a backup in a standby session (see Scheduled). A task that starts a fresh session each time was tried first and cannot be used: such a session has no access to this repository. On 16 Dec the backup did not help: the main task and the backup both reached their sessions 17 hours late, at the same moment, so a delay on the platform side hits both. A schedule that runs on GitHub itself (a `schedule:` trigger in a workflow on `main`) would not depend on any session; proposed to the user on 17 Dec.

- Scaffolding demo page, public copy: the change to Unit A to Unit H (7 Dec) is on the working branch only. `main` has the page as it was before, and the public demo link in post-40 is served from `main` as far as this record shows (the public site cannot be opened from the session). On 13 Dec the user asked for the pull request: https://github.com/osman2k4-dot/Dashboards/pull/7 (working branch into `main`, checked in headless Chromium: no page errors, Unit A to Unit H shown, no numbered unit labels left). The user merges it in GitHub, as they did with the one before; it has to be merged before post-40 goes out on Fri 18 Dec. After the merge, bring `main` back into the working branch before the next commit.

- Post-40 (scaffolding, Fri 18 Dec): the figures come from the demo page's own data (20 days). Green field erected 8,125 m³ and dismantled 6,008 m³ with 817 scaffolder-days erecting and 605 dismantling; brown field erected 9,997 m³ and dismantled 3,386 m³ with 791 and 196. Erection divided by all scaffolder-days gives 5.7 and about 10 (10.1 on the split man-days, 10.0 on the daily headcount, so the post says "about 10"); erection divided by the erecting scaffolder-days gives 9.9 and 12.6. The split between erecting and dismantling is by volume share on mixed days, and the post says so. On 13 Dec the user asked to remove the two statements of fact that had been listed for their check: the line about what a daily sheet usually gives and the line about inspection. Both are out. The post still says the dashboard splits each crew between erecting and dismantling by volume. The video captions never had either line.
- Unit numbers on the public demos: on 7 Dec the user asked for "Unit A and B" on `demo-scaffolding.html`. The page now shows Unit A and Unit B (green field) and Unit C to Unit H (brown field) in its data, labels, layout pictures and activity text; totals are unchanged and the video (Overview tab only) still matches. Five other demo pages still carry the old unit numbers (steel structure, E&I, civil works, piping progress map, 4D progress model): asked the user on 7 Dec whether to mask them the same way. Do not write the old numbers in this file or in commit messages.

- Post-28 (progress meeting) was dropped from 11 Dec at the user's request on 4 Dec. The file and its card stay in the repository as an unused draft; the user never confirmed its five first-person points.

- Post-39 figures: on 3 Dec the user sent screenshots of Appendix A from their Kindle edition (page 191 of 286). Every figure in the post and on the card was checked against them and matches. The appendix has three columns, all about cost: (A) mean overrun, (B) share of projects over by 50 % or more, (C) mean overrun of those; overrun is in real terms. The footnote behind the asterisk was not in the screenshots: the post's lines about inflation and the final approved budget rest on secondary summaries of that footnote, so ask the user to confirm it. Do not derive figures from the columns (for buildings, B times C is larger than A). The screenshots are the user's copy of a book and stay out of the repository. On 3 Dec the user asked for the book reference and a line on the data: the post now says the database began in the 1990s with 258 transport projects and held more than 16,000 projects from over 20 fields in 136 countries when the book came out in 2023 (from reviews quoting the book; no source gives the year range of the projects themselves).

- On 3 Dec the user asked for a humanizer on the posts. Every post text now goes through the humanize pass in the skill before it is shown (`references/humanizer.md`, `scripts/ai_tells.py`). They also asked to see the posts one by one for approval up to Fri 11 Dec; post-26 was shown, post-30 and post-28 are still to show.

- The user has approved posts 29, 27, 26 and 30. On 3 Dec they first asked to post 30 that day, then said not to and to follow the planned schedule, so it stays on Mon 7 Dec. Keep to the planned dates unless the user moves one. Post-38 (9 Dec) was approved on 3 Dec. On 13 Dec they approved posts 32 and 40. Posts 33, 35, 36 and 37 still wait for approval. The lines written as the user's own practice (posts 28, 32, 35, 37) need their check.
- Figures in posts 26 and 29 came from search summaries; the original reports could not be opened from the session. Two publication years in post 26 (Bowen 2013, Lingard 2010) were given from memory.
- The LinkedIn access token expires around 9 January 2027. Remind the user in the first week of January.
- No analytics have been seen. Ask for screenshots before deciding whether to make more videos or more cards.
- Older drafts never posted: post-04, 06, 07, 08, 09, 10, 11, 12, 13 and the post-19 note. The user found the early style too generic; reuse the ideas, not the text.
- Three cards published in the week of 23 Nov say "18 years in EPC" in the footer. They cannot be changed; all later cards say "18 years in construction".
