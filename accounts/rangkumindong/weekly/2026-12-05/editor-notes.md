VERDICT: FIX (3)

Reviewed: out/video.mp4 (9:00.6, 1920x1080, 30 fps), contact sheet every 5 s plus boundary frames, script.json, post.json, build/youtube-chapters.txt, out/thumbnail.jpg.
Not flagged (known placeholder): Friday rupiah close in d3 and the thumbnail (18.433).

## Fixes

1. **06:45–06:52 · BAB 6 (Nvidia), line f3 · overlapping label**
   The "laporan Bloomberg" label sits on top of the server-rack icon, so "laporan" is printed across the rack and is hard to read.
   Change: in chapters/06 move the "laporan Bloomberg" label above the rack (or right-align it clear of the rack's right edge, with at least 16 px gap), then re-render the chapter.

2. **08:08–08:14 · MINGGU DEPAN, line g2 · truncated calendar header**
   The calendar header reads "SAMPAI SEN" because "SAMPAI SENIN" is clipped by the card width.
   Change: in chapters/07 make the header fit. Either shrink the header font or widen that calendar card, or shorten it to "S.D. SENIN". Re-render.

3. **04:13–04:22 · BAB 4 (Rupiah), lines d2–d3 · JISDOR card misplaced on the chart**
   The "Rabu · JISDOR Rp18.403" card stacks on top of the "Kamis lalu Rp18.364" card at the far left, over the wrong date. Rabu has no point or tick on the x-axis, so it reads as if 18.403 belonged to last Thursday. The left of the chart is also crowded with three overlapping cards.
   Change: in chapters/04 place the JISDOR card between "Senin" and "Kamis, 3 Des" (for example, a hollow marker or callout at a "Rabu" x-position labelled "kurs acuan BI, bukan penutupan") so it doesn't overlap the Kamis-lalu card. Re-render.

## Checked, OK
- Hook: the cold open "Senin pagi. Kursi Listyo kosong…" is on screen at 0:00, and the stakes plus the "two dates next week" promise are set by 0:36. The promise is paid off in g4–g6.
- Flow: intro → 6 chapters → "Catat tanggalnya" (with the "cek janji" check and the 9→11 Des correction) → outro. Every chapter opens with the same kicker/title card and the same lower-third badge, and the transitions are consistent.
- Pacing: chapters run 64–77 s, the intro 36 s, MINGGU DEPAN 60 s and the outro 13 s. No chapter is out of proportion. Freeze detection on the graphics area found no visual held longer than 6 s.
- Audio: per-chapter integrated loudness is −14.2 to −15.0 LUFS (spread 0.8 LU) and true peak is ≤ −1.5 dBTP. The full video measures −14.2 LUFS with an LRA of 2.5. No level jumps.
- Typography and colour are consistent throughout, and the progress bar and chapter badge are on every chapter.
- YouTube chapters: 00:00 first, 9 chapters, all ≥ 13 s. The timestamps match build/week.js starts (36.5, 106.2, 178.3, 242.5, 312.8, 390.0, 467.0, 527.2) after rounding. post.json and build/youtube-chapters.txt match.
- Weekdays check out: 30 Nov is Monday, 1 Dec Tuesday, 3 Dec Thursday, 7 Dec Monday, 10 Dec Thursday, 11 Dec Friday, 16 Dec Wednesday.

## Optional (not counted)
- Turning-point phrasing repeats. Every content chapter pivots on "Tapi …" (a7, b5, c6, d5, e8, f5), and "justru" appears five times (a7, c6, c7, d5, d7). If any lines get re-voiced anyway, vary two of them, for example c6 "Yang belum diputuskan: caranya." and d5 "Anehnya, harga di dalam negeri turun tipis."
- Thumbnail: "+ HOAKS KENDARI–PAPUA" and the 'Hoaks "18 tewas"' card say the same thing. Consider swapping that card for "Paspor & daging MBG: masih klaim".
