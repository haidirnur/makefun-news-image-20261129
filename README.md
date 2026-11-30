# make.fun — news-image-20261129

Entry for the make.fun bounty **"Sum up 29 November's world news in one image"**
(https://make.fun/bounty/news-image-20261129).

`entry.png` is a one-page newspaper front page — "THE WORLD IN ONE DAY —
Sunday 29 November 2026" — with 42 dated, sourced stories: 13 illustrated
story cards (each scene drawn from code), a world map with numbered pins, a
UTC timeline, a numbers band drawn from the day's news, an ALSO list
(stories 14–42), a confidence badge on every story, and a DATE CHECK strip
that names what was left out as other days' news.

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`, verifying the PNG size limits and that the copy is
byte-identical. It reads no files outside this repository and uses no
network. Run it with `MAKEFUN_OUTPUT_DIR=out node main.ts` to test locally.
