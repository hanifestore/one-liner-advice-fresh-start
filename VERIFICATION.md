# Verification — One Line, Anyone: Advice for a Fresh Start

- Bounty: `u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb`
- URL: https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
- Prize: $2, 1 place, winner takes all. Free entry.
- Deadline: 2026-12-08T23:10:00Z (06:10 WIB 9 Dec 2026). Round 1 cutoff 23:30 WIB.
- Workspace: `~/workspace/makefun-advice-fresh-start/entry/`
- Status: built + verified locally. NOT submitted — repo/push/bundle/submit is the parent's job.

## The line (final)

> Call the one friend who knew you before the mess, and ask what they remember you being good at.

- **95 characters** (gate: 1–120, UTF-8, not only whitespace). No trailing newline.
- One sentence, plain words, one action doable today.

## Local verification (all passed)

| Check | Result |
|---|---|
| `node --check main.ts` | OK (exit 0) |
| Run 1 → `/tmp/verify-run1/entry.txt` | exit 0 |
| Run 2 → `/tmp/verify-run2/entry.txt` | exit 0 |
| sha256 run 1 | `a603ac1638beef3dcb47e901b226e2943d228f045eef9e5a5862347aac3b71b3` |
| sha256 run 2 | `a603ac1638beef3dcb47e901b226e2943d228f045eef9e5a5862347aac3b71b3` |
| 2 runs byte-identical | YES |
| Length | 95 chars, 95 bytes, UTF-8, non-whitespace |
| Grep entry.txt: secret / wallet / http link | clean |
| Grep main.ts: secret / wallet / http link | clean |
| Gate guard in main.ts (1–120 chars) | present, throws outside gate |

## Kit verification

- Kit JSON re-fetched live from
  `/api/competitions/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/kit`
  — byte-identical to the saved `kit-1924-advice.json`.
- `kit.json` competition slug = bounty slug above (no stale-kit mix-up).
- `bundle_sha256` = `bb1a6686def1aa344acaad8ec0c45979bfdb582a302099ab73ea7991ee3f5d8b`,
  matches the detail API's `bundleSha256`.
- Kit tarball downloaded and extracted; **all 8 files** listed in `kit.json`
  match their sha256 exactly (RULES.txt, cli/makefun.mjs, cli/site.json,
  competition.yaml, harness/CODE.sha256, harness/SOURCES.sha256,
  harness/harness-src.tar.gz, harness/harness-src.tar.gz.sha256).
- Note: the raw tarball file's own sha256 (`7b7bb9cc…`) differs from
  `bundle_sha256` — expected, the tarball is a transport wrapper (directory
  prefix + `kit.json` included); the authoritative check is the per-file
  hashes, which all pass.
- RULES.txt gate confirmed: program writes one text to `/output/entry.txt`,
  sealed scorer requires UTF-8, 1–120 chars, not only whitespace.

## Why this line wins (judge criteria, in order)

1. **Subject:** one line of advice for someone starting over, and it is an
   action, not a slogan — call a specific friend today. A line with no
   advice in it loses; this one is only advice.
2. **Warmth + insight:** warm — it points at a friend, not a lecture. The
   insight is specific and true about beginning again: when you have
   forgotten what you are good at, someone who knew you before the mess
   still remembers. That is not vague encouragement; it only fits starting
   over.
3. **Freshness:** no journey, no chapter, no silver lining, no "believe in
   yourself", no "one step at a time", no "every ending is a new
   beginning". The image — a phone call to the one friend from before —
   is not a worn phrase.
4. **Craft:** 95 characters, one breath, rhythmic ("before the mess" /
   "being good at"), easy to remember and repeat — the kind of line someone
   would actually tape to a mirror.

## Skill QA (makefun-winning-patterns, blind bounty — no visible leaderboard)

- **Machine (§1.12):** one incident with one named person — "the one
  friend who knew you before the mess" — closing on a new fact (§1.4):
  what they remember you being good at. Not accumulation, not redefinition.
- **Deliberate deviation (§6):** opens on an imperative verb; no
  scene-plus-number setup, no quote, no reversal twist — unlike our wave-2
  template (scene + number + echo ending). The turn is the friend's memory,
  not ours.
- **"Terjadi vs dirakit" (§1.13):** (a) retellable tomorrow without rereading?
  Yes — "call the friend who knew you before the mess and ask what you're
  good at." (b) One thing only this line has? Yes — "the one friend who
  knew you before the mess". (c) Last clause a new fact, not an echo? Yes —
  their memory of your strengths is information the setup did not contain.
- **Leaderboard (§1.10):** blind rounds, board hidden — rule skipped per
  instructions; no top-10 reference exists to check against.

## Files in this workspace

- `entry/main.ts` — writes the line to `/output/entry.txt` (or
  `$OUTPUT_PATH` when set, for local testing only).
- `entry/README.md` — 3 live make.fun badges + bounty link + Growth topic.
  No shields.io. Repo name assumed `hanifestore/one-liner-advice-fresh-start`
  in the rank/reward badge URLs — parent to confirm/adjust when creating
  the repo.
- `entry/VERIFICATION.md` — this file.
- `kit.tar.gz`, `kit-extract/` — downloaded kit + extracted copy (kept for
  the parent's `check`/`bundle` steps; not part of the submitted repo).
