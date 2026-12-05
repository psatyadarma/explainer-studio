VERDICT: FIX (3 issues)

Full check, 5 Des 2026. Sources opened by the FC: detik d-8783192, detik d-8783121, CNN 4/12 (total 64), CNN 5/12 (10:20 WIB), Liputan6 8348633. Blocked this run (permission not answered): KalderaNews, detik d-8779423 (Nduga).

| Claim | Verdict | What the source says | Source |
|---|---|---|---|
| h1 dorm "terbakar" Selasa malam 1 Des | OK (weekly FC) | Neutral wording on the disputed "dibakar"; not re-opened | liputan6 8346714 / antaranews 5896687 |
| h2/l1 "18 mahasiswa tewas" = hoaks, kata polisi | OK | Kadiv Humas: "informasi yang belum terverifikasi ... 18 mahasiswa yang meninggal"; Kapolda Sultra denied it; detik: Polda Sultra denied it | liputan6 8348633, detik d-8783192 |
| l1 "Di Kendari, 2 orang meninggal" | OK (note) | Polri 4/12: Kota Kendari 2. Liputan6 5/12 cites a Komisi III delegation saying Kendari deaths "bertambah menjadi tiga". The official Polri figure is still 2; keep it attributed to Polri and re-check before render | detik d-8783121, CNN 4/12, liputan6 8348633 |
| l3 "Kata polisi dan Menko Polkam, hoaks itu memicu serangan" | FIX (UNVERIFIED part) | Police side: OK (Kadiv Humas: "Satu berita tidak benar menyebabkan duka tidak hanya di Papua"). Menko Polkam: the only cited source is KalderaNews (weak, could not be opened); Liputan6 has no Menko Polkam statement; a search found nothing | liputan6 8348633; kalderanews (blocked) |
| l4 62 Papua, 39 Wamena, Kadiv Humas, Jumat | OK | "62 warga yang meninggal dunia"; Wamena 39; Irjen Johnny Eddizon Isir, 4/12, data 15.47 WIT | detik d-8783121 |
| l5 lebih dari 11 ribu mengungsi | OK | 11.111 (Wamena ~8.722) | detik d-8783121, CNN 5/12 |
| l6 total 64 incl. Kendari | OK | "Totalnya 64 korban yang meninggal dunia hingga saat ini"; CNN 5/12 10:20 WIB: no newer figure | CNN 4/12, CNN 5/12 |
| l7 "2 tersangka penyebar hoaks itu" | FIX | Only RV (X) posted the "18 dead" claim (Pasal 263/264, false news). JF (Threads) is charged with incitement (Pasal 246/247): calls for daily protests, not the 18 claim | detik d-8783192 |
| Caption: Nduga 4 / Jayapura 6 | UNVERIFIED this run | detik Nduga page blocked; CNN 5/12 breakdown confirms Jayapura 6 and Nduga 4 as tallies (not the cause) | CNN 5/12 |
| Caption: TERSANGKA bullet | OK | "terkait penyebaran hoaks dan ajakan provokatif di Threads dan X", Karo Penmas Brigjen Trunoyudo | detik d-8783192 |
| Captions/end card: Rangkumin Seminggu #7 | FIX | Weekly #7 is NOT posted (held). Every reference must go | coordinator |

## FIX wording

1. **l7** (script.json text/say, draft.md):
   - text: `Jumat, Bareskrim menetapkan 2 tersangka terkait hoaks dan hasutan itu.`
   - say: `Jumat, Bareskrim menetapkan dua tersangka terkait hoaks dan hasutan itu.`
   - Reason: "penyebar hoaks" (the detik headline) is accurate for RV only. JF is charged with incitement, so calling both "penyebar hoaks" mislabels one suspect's alleged offence. Also change the pinned/YT source 4 label to `(2 tersangka terkait hoaks 18 mahasiswa dan hasutan)`.

2. **Weekly #7 references** (post.json + draft.md):
   - caption and tiktok_caption: `Semua angka dari Polri dan sesuai kata masing-masing pihak. Versi lengkap ada di Rangkumin Seminggu #7 (YouTube, Sabtu pagi). Sumber di komentar.` → `Semua angka dari Polri dan sesuai kata masing-masing pihak. Sumber di komentar.`
   - youtube_description: same sentence → `Semua angka dari Polri dan sesuai kata masing-masing pihak.`
   - youtube_description and pinned_comment: delete the line `Rangkumin Seminggu #7, 28 Nov–4 Des (video lengkap, BAB 2 di 01:49): [LINK YOUTUBE WEEKLY]`.
   - tags: remove `Rangkumin Seminggu`.
   - Visual plan l8 end card: delete `+ "Versi lengkap: Rangkumin Seminggu #7"`. In the draft's open points, drop the "Weekly YouTube link" item.

3. **l3 Menko Polkam** (only a weak source, and it could not be opened):
   - l3: `Kata polisi, hoaks itu memicu serangan di sana.`
   - captions PAPUA bullet: `menurut polisi dan Menko Polkam, hoaks itu memicu…` → `menurut polisi, hoaks itu memicu…`
   - Visual l2–l3 label: `kata polisi`. Drop source 8 (KalderaNews) from the lists.
   - Keep "dan Menko Polkam" only if the writer re-opens a primary or major-outlet source with the Menko Polkam's quote.

Re-check before render: Polri Kendari figure (2 vs the 3 reported by Komisi III via Liputan6), the 62/64 totals, 11.111, and any new suspects.
