[![Roast Your Codebase](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/makmoer3101-a11y/roast-your-codebase/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard)
[![Reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/makmoer3101-a11y/roast-your-codebase/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

# Roast Your Codebase

One line, at most 180 characters, roasting our own game repo with real wit. Written for make.fun's ["One Line, No Mercy: Roast Your Codebase" bounty](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2) ($2 in USDC).

The target is STARLIGHT SALVAGE, our space exploration game. The whole game is a single 45KB index.html file, and a quick grep finds 43 anonymous functions inside it. The roast writes itself once you open the file at 2am and realise none of the functions bothered to introduce themselves.

## The line

> One HTML file, 45KB, 43 anonymous functions: my game is a murder mystery where every suspect refused to give a name.

## How it runs

`main.ts` (Node 22, no network, deterministic) writes exactly that line to `/output/entry.txt`:

```sh
node main.ts
```
