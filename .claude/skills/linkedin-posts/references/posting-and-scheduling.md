# Posting and scheduling

## The pieces

- **Workflow:** `.github/workflows/linkedin-post.yml`, started by hand (`workflow_dispatch`). Inputs: `text`, `post_file`, `visibility` (`PUBLIC` or `CONNECTIONS`), `dry_run`, `upload_only`.
- **Script:** `.github/scripts/linkedin_post.py`. It escapes the text for LinkedIn, turns `#word` into hashtags, uploads images or a video, waits for a video to finish processing, then publishes.
- **Secret:** `LINKEDIN_ACCESS_TOKEN` in the repository's Actions secrets. The author is read from the token.
- **Branch:** post files and the workflow live on the session's working branch; run the workflow on that branch (`ref`). Check `git branch --show-current` and `linkedin/PLAN.md` for the branch in use.

Use `gh api` (REST) from Bash; this is how the posts have run since 30 November 2026, when the GitHub MCP tools were retired. `gh` porcelain commands such as `gh run list` fail in this environment.

```bash
# latest runs
gh api "repos/osman2k4-dot/Dashboards/actions/workflows/linkedin-post.yml/runs?per_page=5" --jq '.workflow_runs[] | "\(.id) \(.run_number) \(.conclusion) \(.created_at)"'
# trigger once
gh api -X POST repos/osman2k4-dot/Dashboards/actions/workflows/linkedin-post.yml/dispatches -f ref=<branch> -f 'inputs[post_file]=linkedin/post-NN-name.json' -f 'inputs[visibility]=PUBLIC' -f 'inputs[dry_run]=false' -f 'inputs[upload_only]=false'
# the job of a run, then its log
gh api repos/osman2k4-dot/Dashboards/actions/runs/<run_id>/jobs --jq '.jobs[0].id'
gh api repos/osman2k4-dot/Dashboards/actions/jobs/<job_id>/logs | tail -25
```

The run list does not show a run's inputs. The job log does: it prints `POST_FILE:` and `DRY_RUN:` near the top.

## Before a post can be published

The post file and its images must be committed and pushed to the branch the workflow runs on. A run uses what is on GitHub, not what is in the working tree.

Two safe ways to test:

- `dry_run: true` checks the token and prints the request. Nothing is uploaded or posted.
- `upload_only: true` uploads the images or video and stops. Use it the first time a new kind of media is posted, so a failure shows up days before the scheduled time and not at it.

## Scheduling a post

Only after the user has approved that post.

Create a one-off scheduled task that fires into this session (`mcp__claude-code-remote__create_trigger` with `run_once_at`, `initiation: "human_request"`). Write the time as local UAE time with the zone in brackets so nobody has to convert it:

```
run_once_at: 2026-12-07T12:30:00[Asia/Dubai]
name: LinkedIn post Mon 7 Dec 12:30 UAE: <short name>
```

Store this prompt, filling in the file and the branch:

```
Scheduled LinkedIn post (the user approved it on <date>). Do exactly this and nothing more:
1. List recent runs of `linkedin-post.yml` on repo `osman2k4-dot/Dashboards` with `gh api`; if a run created today already published this post file (its job log shows this POST_FILE with DRY_RUN false and a `Posted to LinkedIn:` line), do not trigger again, just report it.
2. Otherwise trigger the workflow ONCE with `gh api -X POST …/dispatches` on ref `<branch>` with inputs: post_file = `linkedin/post-NN-name.json`, visibility = `PUBLIC`, dry_run = `false`, upload_only = `false`.
3. Wait for the run to finish, read the job log, and report to the user in two or three lines: the LinkedIn post link from the log (or the error if it failed), and a reminder to reply to comments in the first hour.
Do not publish any other post. If the run fails, do not retry more than once, and say what failed.
```

For a video post add: "This post uploads a video, so the run can take a few minutes while LinkedIn processes it."

To move a post, update the task (`update_trigger` with a new `run_once_at` and name); do not delete and recreate it. After scheduling, record the task and time in `linkedin/PLAN.md` and confirm the list of dates to the user.

## Backup tasks

On 9 December 2026 a scheduled task reached the session two days late and the post was missed. Since 13 December a post can have a backup, when the user wants one.

- The backup lives in a **separate standby session** that has this repository attached. Its id and title are in `linkedin/PLAN.md`. Create one with `create_session` (`source_url` the repository, `source_revision` the working branch) if it no longer exists, and test it with a dry run before relying on it.
- A task that starts a fresh session on each firing does not work: that session has no GitHub access to the repository and no way to attach it (tested 13 December).
- The backup task is a one-off task with `persistent_session_id` set to the standby session, **30 minutes after the post**. Its prompt: stop if today is not the post's date; list today's runs and read their job logs; if any run shows this `POST_FILE` with `DRY_RUN: false`, do nothing and report; otherwise check once more after 45 seconds, trigger the workflow once, report the link, and tell the user (push notification) and the main session (`send_message`). It never retries and never edits files.
- The main task gets one more step: if it arrives within five minutes before or ten minutes after the backup time, it waits until that window has passed before it lists the runs. Its first step already stops it from publishing a post that has a run today.
- When either one reports, the main session records the link in `linkedin/PLAN.md`.

## When a scheduled task fires

1. Read the notification (`ReadNotifications`).
2. List the latest runs of `linkedin-post.yml`. If today already has a run for this post file, report that run and stop. A worker restart once delivered a task late; this check is what prevents a double post.
3. Trigger the workflow once with the inputs in the task.
4. Wait about 45 seconds (75 for a video) with a background `sleep`, then list the run, get its job id, and read the end of the job log with `gh api`.
5. The log line `Posted to LinkedIn: https://www.linkedin.com/feed/update/…` is the link. Send it to the user with the time it went live, the reminder about the first hour, and what is next.
6. Add the link to the posted list in `linkedin/PLAN.md`.

If the run failed, read the log and say what failed in plain words. Retry once at most. A `401` means the token has expired.

## The access token

LinkedIn member tokens last 60 days. The current one expires around **9 January 2027**. Remind the user a week before. Renewal is the user's to do:

1. Open the LinkedIn developer portal, the app, then the token generator under the OAuth tools.
2. Tick `openid`, `profile` and `w_member_social`, and request a token.
3. In the GitHub repository: Settings, Secrets and variables, Actions, `LINKEDIN_ACCESS_TOKEN`, Update, paste, save.
4. Run the workflow with `dry_run: true` to confirm it works.

The token must never be pasted into the chat.

## What the workflow cannot do yet

- **Polls.** The script has no poll content type. Either add it (LinkedIn's Posts API accepts a `poll` content block) and test it with a connections-only post, or ask the user to post the poll by hand.
- **First comment, edits, deletes.** Not built.
- **Documents (PDF carousels).** Not built.

## Timing and reach, as researched in November 2026

- 8:30 was too early; most studies find engagement highest from late morning into the afternoon. The agreed 12:30 slot is lunch in the UAE, late morning in Saudi Arabia and the start of the day in the UK. Friday is a half day in the UAE, hence 11:00.
- Weekends and public holidays are weak. UAE National Day falls around 2 to 3 December.
- LinkedIn shows a video uploaded to the post far more widely than a link to one, which is why the workflow uploads the MP4 itself.
- The early posts reached few people, mostly outside the user's network. Replying to comments in the first hour, commenting on others' posts and growing the network matter more than the hour of posting.
