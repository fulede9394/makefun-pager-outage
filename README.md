# Three-Word Production Outage Alert

[![make.fun](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/fulede9394/makefun-pager-outage/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/fulede9394/makefun-pager-outage/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

`main.ts` writes a three-word production outage alert with a parenthetical
reason to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (or `/output`). The program
checks that the headline is exactly three words and that the whole line stays
within the 140-character cap before writing.

## Entry

```
Pager Won't Stop (we rolled back the fix, kept the outage)
```

58 characters. Run with `node main.ts`.
