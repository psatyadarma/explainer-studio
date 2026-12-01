VERDICT: PASS
1. Sync (qa_sync.py --lead 0.05, matches SUB_LEAD in index.html): PASS. Median -68 ms, 94% of 186 words in [-200,+100] ms, 0% >150 ms late. Worst lines: h1 -126, h2 -121, l3 -108, l1 -102, l7 -100 ms.
2. Visuals: PASS after re-render (stills at 76-86 s checked: ticks are normal size, no overlap). Minor, no change needed: l11 holds 13.650 for about 7.7 s; l12 frame is mostly empty.
3. Numbers: PASS. 90 juta, 26 Nov, 28 Nov, 34 juta, 2023, 77, 33 dari 38 and 13.650 match script.json and post.json. HYFLOCK is spelled consistently. Vaksincom is spelled consistently.
4. Audio: PASS. -14.4 LUFS, true peak -1.7 dBTP.
5. Format: PASS. 1080x1920, 30 fps, 89.70 s video and 89.67 s audio. Length is right at the 90 s ceiling.
6. Must-haves: PASS. Disclaimer chip on every frame, end card with @rangkumindong, sources and status, tagline present. There are no real-person photos (Pak Budi is an illustration, labelled "ilustrasi"). Market disclaimer not needed.
7. Pronunciation (STT only, not a human listen): the transcript heard Hai-flok as "High Vock", Vaksin-kom as "Vaxinkom", O Te Pe as "OTP", Hendarsam as "Hendarsa" and the tagline "Rangkumin dong!" as "Bangkumin dong!". Vaksin-kom and O Te Pe look fine. Hai-flok and "Rangkumin" need a human ear.

RE-CHECK (after producer fix): sync PASS (same, --lead 0.05), loudness -14.4 LUFS / -1.7 dBTP, 1080x1920 at 30 fps, 89.70 s video vs 89.67 s audio.
Closed: fix 1 (tick scale) is fixed. Fix 2 withdrawn: "Bangkumin" is STT noise on the fixed tagline mp3, also heard on the posted 30 Nov video. "High Vock" is accepted as an English reading of HYFLOCK.
