VERDICT: PASS (re-run after subtitle fix)

1. Sync: PASS (qa_sync.py --lead 0.05 = SUB_LEAD): median -81 ms (highlight slightly early), 94% of 187 words in [-200,+100] ms, 2% >150 ms late; worst h1 -128, h2 -106, l10 -104, l6 -100, l7 -98 ms. Tagline "Rangkumin dong!" (normal speed) shows in step at 9.4-10.8 s, no drift after it.
2. Visuals: PASS now (first render had a safe-zone issue, fixed; details, checked by eye with safezone.py stills at each line start incl. the cover). Cover and hook OK; no overlaps; "TAPI" wipe at ~64 s is a transition only. Right-hand button strip (x 930-1080, y 640-1640): all stickers/cards are clear, but the subtitle block is not: lines at l8, l9, l5, l6, l7 run to about x 1000-1050 (inside the strip), and 4-line blocks (l4, l6, l16, cta) have the last line at about y 1530-1550 (inside the bottom caption zone, y>1500).
3. Numbers: PASS. 90 kg/kilo, 3 positif, 4 sampel, 3 metode, 2 saksi, 1 Des, awal September, ~3 bulan match draft.md and post.json. h2 counter animates 0 to 90 kg (frame at 5.3 s shows 30 mid-count, 90 by 6 s).
4. Audio: PASS. -14.5 LUFS, true peak -1.7 dBTP.
5. Format: PASS. 1080x1920, 30 fps, 85.6 s video = 85.599 s audio; cover frame readable.
6. Must-haves: PASS. Attribution disclaimer on top, end card with handle + sources, tagline present. No photo stickers (AKP Sugiharto is an icon card), no market disclaimer needed, no PART badge.

Re-run after subtitle fix (same voice take, cached transcript): subtitle box measured on stills at the end of every line l1-cta: right edge max 880 px (limit 900), bottom max 1414 px (limit 1500), left min 102 px; h1, h2, rd checked by eye in safezone.py (same box). Sync re-check: PASS, same numbers as above. Loudness -14.5 LUFS / -1.7 dBTP, 85.6 s, unchanged. Cover frame readable. The earlier safe-zone FIX is resolved; no open fixes.
