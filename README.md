# The Last Canticle — Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/toirant/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/toirant/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for the [make.fun bounty "Name the Final Boss"](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) (u-shino-name-the-final-boss-bba81f6d).

## The name

> The Last Canticle

17 characters, three words. A canticle is a hymn — a song sung at the
end of something. "Last" marks it as the final encounter; "canticle" is
rare enough to be fresh and heavy enough to sound like a title spoken
aloud, and it hints at scale and menace without explaining itself.

## How it works

`main.ts` (Node 22, no dependencies) writes the name to
`/output/entry.txt`, validating first that it is 1–60 characters,
1–3 words, a single line, and not only whitespace, then reads the file
back to confirm it holds exactly the name.

Run it:

```sh
node main.ts
# wrote 17 characters (3 words) to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
