VERDICT: FIX (4 issues)

Fact-check MODE=full · 2026-12-08 · target: 2026-12-08-huang-tidak-ingat-138 (script.json, draft.md, post.json, claims.json)

| Claim | Verdict | What the source actually says | Source |
|---|---|---|---|
| h1/l8: "tidak ingat" 138×, "tidak tahu" 122× (hitungan komite) | OK | Committees / HFAC press release: "I do not recall" 138, "I don't know" 122. l8 attributes it to the committee count. h1 states it without attribution, which is acceptable because l8 follows within seconds. | foxbusiness.com (link in claims.json); opb.org 2026/12/05 |
| h2/l4: 1 Des, wawancara tertutup, di bawah sumpah, hampir 12 jam, 2 komite | OK | Fox: transcribed interview on Dec 1, "conducted the interview under oath", HFAC (Mast) + Select Cmte on CCP (Moolenaar). NPR/OPB: "nearly 12 hours", closed-door. | Fox; OPB |
| l7: 4 Des, transkrip 253 halaman | OK | Fox (dated Dec 4) and OPB both say 253 pages. | Fox; OPB |
| l9: total 260, "kira-kira tiap 3 menit" | FIX (labelling) | 138+122=260 is correct. "Hampir 12 jam" is under 720 min, so 720÷260≈2.8 min is an upper bound and "±3 menit" holds as an average. It is our own arithmetic, spread across the whole session including breaks and questions. It follows right after "Hitungan komite", so on screen it can read as the committee's figure. The visual label "±1 tiap 3 menit · hitungan kami" is right but leaves out "rata-rata". | own arithmetic |
| l5/l6: Megaspeed, pelanggan Nvidia di Singapura, dicurigai menyalurkan chip ke China; membantah | OK | OPB: Megaspeed "is under investigation for smuggling chips to China and denies wrongdoing". (Fox does not carry the denial. Cite OPB for it, not Fox.) | OPB |
| l10: "Ketua komite menyebutnya 'kebutaan yang disengaja' soal keamanan nasional" | FIX (attribution) | The quote comes jointly from the two chairs, Mast and Moolenaar: "Mr. Huang had a willful blindness to his role in our national security." It describes Huang's attitude to his own role, not "it" (the 260 answers). "Ketua komite" (singular) plus "-nya" reads as if one chair labelled the answers. | Fox |
| l11: Senat 3 Des, Huang tidak percaya Megaspeed menyalurkan chip ke China | OK | Fox: at the Dec 3 Senate hearing he said he did not believe Megaspeed was diverting chips to China. | Fox |
| l13: 6 Des, Jaksa Agung ditanya ada bukti pidana? "sama sekali tidak" | FIX (wording + caveat). Second source FOUND | CBS official transcript, Face the Nation, 6 Dec. Brennan read Nvidia's filing ("violation of U.S. law… export control rules") and asked "Has the U.S. concluded that they have done either of those things?" Blanche: "No, absolutely, positively not…" Then: "If we learn that anybody at Nvidia has committed a crime… they will be charged. But I don't have that information right now… That doesn't mean that we might not learn something tomorrow or next week or next month." CNBC headline, 6 Dec: "No evidence Huang, Nvidia committed a crime but investigation continues" (page did not load, headline only). The substance holds. The question was about "has the US concluded they broke the law", not literally "ada bukti", and the "for now" caveat is missing from the script and captions. | cbsnews.com/news/todd-blanche-attorney-general-face-the-nation-transcript-12-06-2026/ ; cnbc.com/2026/12/06/no-evidence-huang-nvidia-committed-crime-but-probe-continues-blanche.html ; JawaPos |
| l14: penyelidikan soal Megaspeed jalan terus | OK | CBS: Blanche won't "put them on the clock… it'll be concluded when the investigation is over". JawaPos: "akan terus menyelidiki". | CBS; JawaPos |
| l15: dokumen Megaspeed (via Reuters) mencatat proyek Indonesia US$340 juta | FIX (minor) | Reuters text (syndicated, The Standard HK): "a separate Indonesian project covers 625 systems under an arrangement worth approximately $340 million". Reuters "could not establish which transactions were fulfilled". Amounts include deposits, amendments and loans. CNBC Indonesia matches (625 sistem, US$340 juta, ±Rp6,2 T). The figure is now confirmed by 2 sources, but "approximately" and the not-fulfilled caveat are missing. The script makes no Alibaba link, which is good, because Reuters does not tie the Indonesian project explicitly to Apex. | thestandard.com.hk/world/article/350129/... ; cnbcindonesia.com (link in claims.json) |
| l1/l2: Huang CEO Nvidia; dipanggil balik (PART 2, 23 Nov) | OK | Matches the storyline timeline (8-K, TechCrunch). | storyline file |
| Disclaimer "Bukan ajakan jual/beli saham" | OK | Shown on screen from t=0 and in all captions. | storyline rule |
| Neutrality | OK, with the FIXes | Megaspeed's denial and Huang's Senate denial are included. The DOJ "no evidence" line is the turn. The CTA is about the viewer. The affair and Alice Huang are left out. l16 "Lupa bukan bukti" is balanced. | - |

## Replacement wording

**FIX 1, l13** (text + say):
- text: `6 Desember, Jaksa Agung AS ditanya: apakah Huang atau Nvidia terbukti melanggar hukum? Jawabnya: "sama sekali tidak." Setidaknya, untuk saat ini.`
- say: `Enam Desember, Jaksa Agung Amerika ditanya: apakah Hwang atau En-vidia terbukti melanggar hukum? Jawabnya: sama sekali tidak. Setidaknya, untuk saat ini.`
- Visual quote card: `Terbukti melanggar hukum? "Sama sekali tidak." · untuk saat ini` with source chip "6 Des · CBS".
- Captions/description (all 3 + pinned source 5): replace `6 Desember, Jaksa Agung AS Todd Blanche: tidak ada bukti Huang atau Nvidia berbuat pidana; penyelidikan soal Megaspeed berlanjut.` with `6 Desember, Jaksa Agung AS Todd Blanche di CBS: AS tidak menyimpulkan Huang atau Nvidia melanggar hukum, dan ia tidak punya informasi soal tindak pidana "saat ini"; penyelidikan soal Megaspeed berlanjut.` Add to the source list: `CBS News, transkrip Face the Nation 6 Des 2026: https://www.cbsnews.com/news/todd-blanche-attorney-general-face-the-nation-transcript-12-06-2026/`

**FIX 2, l10** (text + say):
- text: `Dua ketua komite bilang, Huang menunjukkan "kebutaan yang disengaja" soal perannya di keamanan nasional.`
- say: `Dua ketua komite bilang, Hwang menunjukkan, kebutaan yang disengaja, soal perannya di keamanan nasional.`
- Captions: `Ketua komite menyebutnya "kebutaan yang disengaja" soal keamanan nasional.` → `Dua ketua komite (Partai Republik) menyebut Huang menunjukkan "kebutaan yang disengaja" soal perannya di keamanan nasional.`

**FIX 3, l9 label** (visual + spoken):
- On-screen: `rata-rata ±1 tiap 3 menit · hitungan kami` (add "rata-rata"; keep it visible for the whole of l9).
- Optional say: `Total dua ratus enam puluh. Rata-rata. Tiap. Tiga menit.` (text: `Total 260. Rata-rata. Tiap. 3 menit.`)

**FIX 4, l15** (text + say + captions):
- text: `Dan dokumen Megaspeed yang dilihat Reuters mencatat proyek di Indonesia: sekitar 340 juta dolar.` / say: `…: sekitar tiga ratus empat puluh juta dolar.`
- Captions: `…mencatat proyek di Indonesia senilai US$340 juta.` → `…mencatat proyek di Indonesia senilai sekitar US$340 juta (Reuters tidak bisa memastikan transaksi mana yang terlaksana).` Add to sources: `Reuters via The Standard HK: https://www.thestandard.com.hk/world/article/350129/Megaspeeds-13-billion-in-AI-computing-deals-What-internal-records-reveal`

Housekeeping (not a FIX): source list item 1 (Fox) is fine. The Megaspeed denial should be credited to NPR/OPB only, which item 2 already does. claims.json lists Fox for l5/l6. Fox does not carry the denial.

## Applied (writer, 8 Des)
- FIX 1 l13: applied (text/say + quote card + all captions/description; CBS transcript added as source 6). ✅
- FIX 2 l10: applied (two chairs, about his role; captions updated). ✅
- FIX 3 l9: applied (spoken "Rata-rata. Tiap. 3 menit." + label "rata-rata ±1 tiap 3 menit · hitungan kami" in draft.md visual plan). ✅
- FIX 4 l15: applied ("sekitar 340 juta dolar"; caption caveat; Reuters/The Standard added as source 8). ✅
- Housekeeping: Megaspeed denial credited to NPR/OPB in claims.json. Word count kept at 215 (l2 "Sekarang, Kongres AS bertanya" dropped; l3/l5/l11 trimmed one word each).
