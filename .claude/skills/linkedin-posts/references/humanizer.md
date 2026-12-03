# The humanize pass

The user asked for a humanizer on their posts right after reading a draft. Readers on LinkedIn now spot machine-written posts in the first two lines and scroll past, and a recruiter who spots one stops trusting the rest of the profile. So every post goes through this pass after it is written and before the user sees it.

The aim is narrow: the post should read like this user wrote it on a good day. It is not to make the text clever, longer or more casual.

## How to run it

1. **Use an installed humanizer skill if there is one.** Look in the skills list for `humanizer`, `humanize-writing` or a similar name and run it on the post text. Then carry on from step 2 with its output, because that skill does not know this user's voice or the rules below.
2. **Scan the file.** The script flags the patterns a person misses when rereading their own draft:

   ```bash
   python3 .claude/skills/linkedin-posts/scripts/ai_tells.py linkedin/post-NN-name.json
   ```

   A flag is a line to reread, not an order to change it. A real contrast ("the meeting reports the past, the report already has it") can stay; the same shape used three times in one post cannot.
3. **Rewrite only the flagged lines**, and any others that fail the test below. Leave the rest alone.
4. **Check nothing else moved.** Every figure, year, source name, link and hashtag is the same as before. The post did not get longer. Run the `load_post` check from SKILL.md.
5. **Read it once more as a site manager would** and ask what still sounds like a brochure. Fix that, then stop. Two rounds are enough; a third starts to sand off the user's own voice.

**The test for a line:** would this user say it across a table to another planner? If they would never say it aloud, it does not belong in the post.

## What gives a post away

Written from the patterns catalogued in Wikipedia's "Signs of AI writing" and from what LinkedIn readers complain about. In rough order of how fast readers notice them:

| Pattern | Looks like | Do instead |
|---|---|---|
| The fake contrast | "It is not about tons. It is about cranes." "X isn't Y. It's Z." | Say the true thing directly: "Count the cranes as well as the tons." |
| The staged reveal | "The result? Nothing moved." "Here is the thing:" "The truth:" | Put the answer in a plain sentence. |
| Stacked fragments | "No crews. No access. No plan." One short line after another down the page. | Join them into one sentence that a person would speak. |
| The quotable closer | A last line that restates the post as a slogan. | End on the question, or on the last real point. |
| Threes everywhere | Three adjectives, three bullets, three parallel clauses, every time. | Use the number of items that are true: two, four, one. |
| Announcing | "Why this matters:" "Let us break it down." "Here are five lessons." | Start the point. A plain label for a list is fine. |
| Inflated words | crucial, pivotal, robust, seamless, leverage, unlock, landscape, journey, game changer, transformative, holistic, delve, foster, elevate, empower, streamline | The plain word: important, use, find, work, change. |
| Dressed-up verbs | "serves as", "stands as", "acts as", "boasts" | "is", "has". |
| The -ing tail | "…, highlighting the need for better planning." | Stop the sentence earlier, or start a new one with a subject. |
| Vague authority | "studies show", "experts agree", "it is widely known" | The named source and year, or cut it. |
| Padding | "It is important to note that", "in order to", "at the end of the day", "when it comes to" | Delete. |
| Em dashes | "the schedule — and the people — pay" | A comma, a full stop or brackets. |
| Every line the same shape | Bullets of equal length that all start the same way; sentences all 8 to 10 words. | Let one bullet be long and the next short. |
| Decoration | Emoji bullets, bold lead-ins, Title Case headings. | Plain text and `•`. |
| Bait endings | "Agree?" "Thoughts?" "What do you think?" | A question a practitioner answers with a fact from their own site. |

## What makes it sound like this user

- **One detail only a practitioner would know** beats any amount of polish: a unit, a day of the week, the name of the report, what the crew was waiting for. Draw it from what the user has told you or from the demo data. Never invent an experience for them.
- **A plain opinion with its reason.** "I do not trust a recovery schedule without a histogram, because…" reads as a person. A balanced summary of both sides reads as a machine.
- **Their own words.** When the user has described something in chat, reuse their phrasing in the post, with the spelling fixed.
- **Uneven rhythm.** A long sentence that carries the explanation, then a short one.
- **Limits said out loud.** "I could not find a UAE figure" and "this is fictional data" are things people say and models tend to smooth away.

## What the pass must not do

- **No invented experience.** Do not add "last year on my project…" or any first-person fact to sound human. First-person claims must be true, and new ones are listed for the user to confirm.
- **No change to facts.** Figures, sources, years, names and links come out exactly as they went in.
- **No slang, idioms or jokes** the user would not use. Their English is plain and direct. Keep it that way; do not add typos either.
- **No longer posts.** If the rewrite is longer than the draft, cut something.
- **No touching the hook or the closing question without reason.** Those two lines earn the reach. Change them only when they are the problem.

## Posts that are already approved

Approval covers the words the user read. If the pass changes an approved post, show the changed lines (before and after) and wait for a new "approved" before the scheduled time. If no answer comes, the post goes out as it was approved.

## When showing the result

Show the finished text as usual. Add one line saying it has been through the humanize pass, and name any first-person line that needs the user's check. Do not list every edit; the user reads on a phone.
