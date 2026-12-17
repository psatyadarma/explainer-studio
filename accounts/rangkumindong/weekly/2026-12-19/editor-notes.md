# Editor notes: Rangkumin Seminggu #9 (12–18 Des 2026)

VERDICT: READY

Reviewed: out/video.mp4 (8:17.9, 1920x1080@30), contact sheet every 5 s (100 frames) plus spot frames at transitions and count-ups, script.json, post.json, build/youtube-chapters.txt.
Not flagged on purpose: ch01 b4/b5 use Thu 17 Dec closes; Friday closes are swapped in at ~16:30.

## Checks
- Hook: question on screen and in the VO from 0:00 ("Berapa juta orang berangkat bareng?"), BI news by 0:10, teaser list by 0:15, tagline + "Angka mudik → bab terakhir" at 0:25. The answer pays off at 7:45–7:55. OK.
- Flow: intro → BAB 1–6 → MINGGU DEPAN (opens with "Cek janji minggu lalu") → outro (question, subscribe, Selamat Natal). Each chapter opens on a ~1 s title card. OK.
- Transitions: clean slide/fade at every boundary checked (0:30, 1:36, 2:41, 3:51, 4:58, 6:02, 7:02, 8:02). Half-cut frames at 4:05, 4:50 and 7:10 in the sheet are mid-slide, not defects.
- Pacing: freezedetect found no static hold of 6 s or more. Chapter lengths are 60–70 s (BAB 3 is longest at 69.6 s, justified by the most detail). Intro 29.9 s, outro 15.8 s.
- On-screen numbers match the VO once count-ups finish (checked 42 lokasi at 3:03, 127,78 juta at 7:58, 1.074 at 5:12).
- Look: same palette, type, header chips, "Rangkumin Dong" bug and progress bar throughout. Legal chips ("keterangan penyidik/polisi & BNN · bukan putusan pengadilan") are on all of BAB 3 and BAB 4. No suspect faces.
- Audio: chapter loudness is between −15.1 and −14.2 LUFS (spread under 1 LU), true peak at or below −1.46 dBTP. Full video is −14.2 LUFS / −1.83 dBTP. No silence over 1.2 s.
- YouTube chapters: 00:00 first, 9 chapters, all 10 s or longer, and the times match week.js starts (29.9→00:30, 96.6→01:37, 161.6→02:42, 231.2→03:51, 297.8→04:58, 362.0→06:02, 422.0→07:02, 481.9→08:02).

## Optional polish (not blocking)
1. 0:25 / 0:28, INTRO, plus post.json caption, youtube_description and tiktok_caption: "Angka mudik → bab terakhir" / "Jawabannya di bab terakhir". The answer is in MINGGU DEPAN (7:45), but the last chapter in the YouTube list is "Sampai Sabtu depan". Change: post.json text to "Jawabannya di segmen Minggu Depan". VO/on-screen can stay as is; changing them is optional and needs a re-render of ch00.
2. 6:00, BAB 6 title card: "2 undang-/undang" breaks at the hyphen. Change: in chapters/06 use a non-breaking hyphen (U+2011) or `white-space: nowrap` on "undang-undang".
3. Script-wide: five chapters in a row turn on a line that starts with "Tapi" (b4, a5, k3, m5, u5; b3b too). Change for next week: vary the pivot ("Yang menarik:", "Masalahnya:", "Di sisi lain:"). No re-render needed this week.
