# Funniest Sign on a Haunted Server Room Door

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/ujang201/haunted-server-sign/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/ujang201/haunted-server-sign/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)

## The entry

> WARNING: Do not exorcise this server. The ghost is the only one who remembers the root password.

(96 characters, one line — the haunting stays because the ghost holds the only copy of the root password, and nobody dares to log him out.)

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock,
no network, no input. It writes the single-line sign above to
`$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is
unset), after enforcing the competition gate itself: UTF-8 text, 1–120
characters, not only whitespace, a single line.

Run it:

```sh
OUTPUT_DIR=/tmp/haunted-sign-out node main.ts
cat /tmp/haunted-sign-out/entry.txt
```

## About this entry

Built for the make.fun bounty
[Funniest Sign on a Haunted Server Room Door](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
by [@ujang201](https://make.fun/u/ujang201).

https://make.fun/r/wfjv7kgb
