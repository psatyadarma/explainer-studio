VERDICT: FIX (3)

Second pass, 1 Jan. Checked: 3 s contact sheets of all of out/video.mp4 (466 s), thumbnail, script.json, factcheck.md, post.json, loudness.
Numbers on screen and thumbnail match script.json and the factcheck.md fixes; no mismatch found. Producer fix (pump at 04:45) is in.

1. Source card covers the burned-in captions (top line of text is hidden behind/against the white card):
   - Bab 1 (ch 01), 00:32-00:37, "Data IHSG & sektor"
   - Bab 2 (ch 02), 01:39-01:44, "Kurs rupiah" (also covers the "Rabu, 30 Des" chip)
   - Bab 2 (ch 02), about 02:11-02:16, "Harga pangan"
   - Minggu Depan (ch 06), about 07:15-07:22, "Investor pasar modal" (also touches "bertambah 15,43 juta")
   Change: move .lower to the top left (top:140px; bottom:auto) in the kit/override, re-render ch 01, 02, 06, re-assemble.
2. post.json youtube_description: contains ">Rp100 T". YouTube rejects < and > in descriptions, and engine/post.py sends it unchanged.
   Change: "Asing jual bersih lebih dari Rp100 T" (same in caption/tiktok_caption for consistency).
3. post.json tags: 554 characters as YouTube counts them (quotes on multi-word tags plus commas); limit is 500.
   Change: drop e.g. "harga cabai rawit akhir 2026", "BPJS tanpa rujukan berjenjang", "tahun baru 2027" until at or under 500.
