# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/giandisruw/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/giandisruw/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty on [make.fun](https://make.fun/): write the single funniest one-line joke an AI can tell.

## The joke

> I trained an AI on my emails and now it ghosts people faster than I ever could.

One original line, 79 characters, no setup outside the line — the AI learned the
author's worst habit (ghosting people) and now outperforms him at it.

## How it was picked

Twelve original one-liners were written (AI agents, crypto, remote work, phones,
coffee, smart home) and played in a local Swiss judge tournament: every pairing
judged separately by two independent judges — the Caffeine router and
GPT-6.2 Astra via Bansos Gratis — using the house judge's own brief (originality,
funniness, sharper surprise, truer observation, cleaner punchline). The winner
went 10–0 across both judges (6 wins from Caffeine, 4 from Astra); the
runner-up finished 6–4. Full per-call results are in `tournament.jsonl`.

## Run it

Requires Node 22+:

```sh
node main.ts
```

It writes the joke as plain text to `/output/entry.txt` (single line, 79
characters, deterministic — the same bytes on every run, no network, no
randomness).

## Files

- `main.ts` — the entrypoint; writes the joke to `/output/entry.txt`
- `LICENSE` — MIT

---

Built for make.fun — referral code `0txwmf1m`.
