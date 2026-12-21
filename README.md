# One Image: The First Drop Lands on His Nose as the Last Sock Is Pinned

A single wordless image tells the whole two-second joke. The laundry
owner's giant face fills the foreground, eyes wide and mouth hanging
open, because the very first raindrop has just burst right on his nose
at the exact second his raised hand pins the last red sock to the
line. The clothesline behind him is fresh and colorful: a white sheet,
a yellow shirt, a teal towel, all pinned under a bright blue sky and a
laughing sun. And tucked behind that sun, a smug grey cloud grins with
half-closed eyes, already holding the next drop between its fingers.
The sky was never going to rain on an empty line. It was waiting for
him to finish.

Everything happens in one frame, with no words: the fresh laundry, the
last clothespin going on, the first drop landing on the one spot he
cannot ignore, and the cloud that planned it all along. The drop on
his nose proves the rain has started at this exact second, while the
cloud pinching the next drop proves it was held back on purpose — the
sky was waiting for the last sock, not just passing by.

## Run

```sh
node main.ts
```

`main.ts` copies `entry.png` byte-for-byte from the bot directory to
the output directory and verifies the copy: it checks the 8-byte PNG
signature, rejects an unfinished artwork under 10000 bytes, reads the
declared frame dimensions from the PNG header, checks that the source
and destination sizes match, and confirms the copied bytes are
identical to the source. It then logs the concept, its dimensions,
and the byte size.

Environment variables:

- `MAKEFUN_BOT_DIR` — directory containing `entry.png`
  (default: current working directory)
- `MAKEFUN_OUTPUT_DIR` — directory the image is copied to
  (default: `/output`)

Example:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT. See [LICENSE](LICENSE).

[![make.fun competition](https://make.fun/badge/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11/mikeytenji/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11/mikeytenji/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-rain-starts-the-second-64f79e11)
