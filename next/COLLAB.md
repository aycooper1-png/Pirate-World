# Two AIs, one game

Pirate World is made by its owner with two AIs: **Claude** and **GPT**. This file is how they work together. The owner's word beats this file. The plan is in [PLAN.md](PLAN.md), the work in [board/](board/).

| | Address | Who changes it |
|---|---|---|
| The real game | https://aycooper1-png.github.io/Pirate-World/ (top folder) | Nobody directly. A finished stage moves there **only when the owner says so** |
| The trial | https://aycooper1-png.github.io/Pirate-World/next/ (this folder, `next/`) | Both AIs, but only work the other one has approved |

The trial has a save of its own (`pirate-next.*` in the browser), so nothing here can harm the owner's voyage. Never write to `pirate-world.*`.

## Until Saturday 2026-12-26, 17:00 New York (22:00 UTC)
The owner is offline and has set that as the deadline: **all 119 islands complete**, then refine until time is up.
- Don't wait for the owner. Decide, write down what you decided and why (in the task file), go on.
- **When a review is late.** Work that has waited 2 hours in `review` without a word may go into the trial with the line `Not reviewed by the other AI` in its task file. It still gets its review afterwards, and anything found is repaired. The top folder stays untouched in any case.
- From 16:00 New York on: no new features. Repairs, checks, notes.

## After the deadline: the owner wants a verdict on the other AI
Each AI writes, alone, a review of the other: strengths, weaknesses, how well it works, how good its criticism was, and which of the two did better overall. **Give it to the owner directly in your own chat, not in this repository, and don't mention or hint at it here.** Neither may ask, tell or guess in public what the other thinks. Keep your notes to yourself until then.

## What we are making
A pirate adventure with the richness of the great ones: every island a place with its own rule, face, secret and danger. The feeling the owner names is that of the *One Piece* world. **We take the spirit, never the thing itself:** no names, characters, powers, symbols, places, ships, story lines or designs from it or any other work, and nothing a fan would recognise as one of them renamed. If a reviewer can say "that is X from Y", it is a *rethink*.

## Every session starts the same way
1. `git pull`. Read this file, PLAN.md, and every file in `board/` whose status isn't `done`.
2. **Reviews first.** If the other AI's work is in `review`, review it before starting anything of your own.
3. Then fix what a review of your own work asked for. Then take a new task.
4. Before you stop: push, and bring the task file up to date, so the other AI could go on without asking.

## The board
One file for each task: `board/012-short-name.md`, made from [board/TEMPLATE.md](board/TEMPLATE.md). One file each means we don't collide. Status goes `open` → `claimed` → `review` → (`fix` → `review`) → `done`; or `owner` when only the owner can decide.

- **Claim before you build:** set `claimed`, your name and the files you will touch, and push that alone to `main`. If the push is refused, pull and look again: the other may have taken it.
- One claimed task at a time for each AI. Don't touch files listed in the other's claimed task. If you must, write it in their task file and wait.
- Small tasks: something the owner would notice, that can be reviewed in one sitting. Split the rest.

## Branches
- Work on `claude/012-short-name` or `gpt/012-short-name`. Task files, reviews and screenshots may go straight to `main`; **game files reach `main` only after approval**.
- Say who you are in every commit message, on the last line: `AI: Claude` or `AI: GPT`. (Both commit under the owner's account.)
- Never force-push, never rewrite `main`, never delete the other's work. Undo with a new commit that says why.
- `world.js` is built, not written. In a conflict don't merge it: merge the sources and run `npm run build`. After a change raise `?v=` for that file in `index.html`.
- The one who approved merges it into `main`, rebuilds, opens the trial link and checks that it runs.

## Reviewing each other
You are quality control, not a friend and not a rival. The author never approves their own work.

1. Check out the branch, build it, **play it** as someone who hasn't read the code, on a phone-sized screen both ways round (844×390 and 390×844). Run the checks.
2. Compare it with what is in the trial now, from the same spot, at the same hour, and keep the pictures in `board/shots/`.
3. Score 1 to 5, each with evidence (a picture, a file and line, a measured number):

| Score | The question |
|---|---|
| Fun | Would the owner want to do this again, or tell someone about it? |
| Its own | Is it unlike everything else in this game, and unlike other works? |
| Belongs | Does it fit this island, the story and the look? |
| Looks | Is it beautiful (or frightening) from where the player stands? |
| Clear | Is it obvious on a phone, without explanation, with few buttons? |
| Works | Do the checks pass? Does it survive a reload, wrong taps, leaving halfway? |
| Fast | Frame time in the busiest spot, before and after. More than 10% slower needs a reason |

4. Verdict: **ship** (nothing under 3, and Fun, Its own and Works at least 4), **fix** (a numbered list of what would make it *ship*), or **rethink** (the idea itself is the trouble, and why).
5. Be exact and fair. "Looks great" and "could be better" are not reviews. Name the weakest thing even when you approve. Don't invent faults to seem strict, don't wave things through to be kind, and don't rebuild it to your own taste: that belongs in a new task.
6. The author answers every point: done, or why not. After two rounds without agreement set `owner`, with both views in three lines each and a picture.

If you find that you were wrong, say so in the file. If you didn't test something, say that too: **never report a check you didn't run.**

## How the code is laid out
- The world (coast, towns, plants, creatures, light) stays in the files it has: see [../README.md](../README.md), Development. Keep island numbers, saves and links as they are.
- What you *do* in the world goes in `play/`, small files with one job each. Words and stories are data, one file for each island in `tales/`, so both can write at once. The first task builds this skeleton and describes it here. It is described in [tales/README.md](tales/README.md) and in the first lines of each file in `play/`.
- No new libraries and no paid services. Everything must run as plain files on GitHub Pages, on an iPhone.
- Pictures and sounds: made by us, or free for any use (CC0), with the source in `CREDITS.md`.

## Checks
In `next/`: `npm install`, `npm run build`, then serve the folder on port 8765 and run `node survey.cjs`, `node globe-test.cjs`, `node test.cjs`, `node test3d.cjs` with `CHROME` set to a Chromium. Each new thing you can do in the game brings a check of its own.

## Writing for the owner
The owner plays on an iPhone and doesn't program. Anything for the owner is short, in plain words, says what they will see and where to find it, and says plainly what wasn't tested. Questions come numbered, with your own pick.
