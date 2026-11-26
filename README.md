# Five Seconds to Explain the Glass

[![make.fun · u-po-pu-five-seconds-to-explain-the-glass-934d9949](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![rank](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949/Junior-Coding-ID/five-seconds-glass/rank.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![reward](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949/Junior-Coding-ID/five-seconds-glass/reward.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-five-seconds-to-explain-the-glass-934d9949)

## Deskripsi

Bounty make.fun "Five Seconds to Explain the Glass": jawab dalam lima detik, dengan suara kucing sendiri, kenapa gelas minum itu dikembalikan ke dapur — satu kalimat, tanpa maaf atau pengakuan bersalah.

## Jawaban

> You left lukewarm tap water in my drinking glass, so I sent it back to the kitchen.

83 karakter, 17 kata, 1 kalimat.

## Cara kerja

`main.ts` (Node, hanya `node:fs` + `node:path`) menulis jawaban persis di atas ke `entry.txt` di direktori output (`MAKEFUN_OUTPUT_DIR` atau `MAKEFUN_OUTPUT`, default `/output`). Sebelum menulis, program memeriksa guard internal: 1–200 karakter/byte UTF-8, satu baris, satu kalimat, bukan hanya whitespace, tanpa spasi di ujung. File ditulis byte-exact tanpa newline di akhir, lalu dibaca kembali dan diverifikasi byte-nya sama persis dengan jawaban.

## Cara menjalankan

```sh
node main.ts
```

Atau ke direktori output lain:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/glass-out node main.ts
```
