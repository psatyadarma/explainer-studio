VERDICT: FIX (3)

Checked: contact sheet every 5 s (99 frames) + spot frames, full script, post.json, build/week.js, per-chapter loudness, motion scan for held visuals.

PASS items
- Hook in first 15 s: story open (cold dapur tahu, mogok) then MPR teaser at ~8 s, signature at ~20 s. OK.
- Flow intro, 6 chapters, "Catat tanggalnya" (week ahead), outro with comment CTA: OK. Chapter 8 (14.3 s) is above the 10 s minimum.
- Pacing: no upper-frame visual static for more than 5 s; chapters 48-77 s, none an outlier.
- Audio: chapters -14.2 to -15.0 LUFS integrated (max spread 0.8 LU), whole video -14.1 LUFS, TP -2.1 dBTP. No level jumps.
- Colours, type, kicker pills, progress bar and chapter badges consistent. Video 1920x1080 30 fps, 492.65 s.
- YouTube chapters: 00:00 first, 9 chapters, all at or over 10 s. Stamps are rounded up by 0.05-0.35 s (00:31, 02:38, 03:45, 06:08). Harmless nit.

FIX list
1. Ch 02 and ch 06 (lower third): top-left offset differs from the other top-left chapters. ch02 index.html `.lower {top:124px}`, ch06 `top:112px`, while ch01, ch05 and ch07 use `top:132px`. Change both to `top:132px` so the source chip does not jump between chapters. Check ch06 still clears the "Komite DPR AS"-style pills beside it.
2. Ch 03 and ch 04 (lower third): the two chapters that kept the bottom position disagree. ch03 `#stage .lower {bottom:260px}` (normal size), ch04 `bottom:310px; nowrap; font-size:32px; small inline 28px`. Pick one bottom-left spec (suggest `bottom:260px`, ch03's size and style) and apply it to both, or move ch04 to the top-left `132px` if its headline there allows. Then the viewer sees only two lower-third positions: top-left 132 px (ch01/02/05/06/07) and bottom-left 260 px (ch03/04), each used for a stated reason. Ch08 has none, which is fine.
3. After the MPR result re-voice of ch01 (w9/w10): the ch01 duration will change, so every later chapter start moves. Regenerate build/week.js, build/youtube-chapters.txt, and the "BAB:" block in post.json youtube_description (use floor to the second, not rounding up) before posting. Also replace the four "[UPDATE AFTER RESULT]" placeholders in post.json (caption, youtube_description, tiktok_caption, pinned_comment) and check g0 in ch07, as planned.

Nits (no action required)
- "Tapi ..." opens 6 sentences across ch01/03/05/06; one or two could become "Namun" or a plain statement if a chapter is re-voiced anyway.
- Frame at ~7:10 shows the "Catat tanggalnya" title card faded while ch07's first card is already building; looks like an intentional cross-fade.
