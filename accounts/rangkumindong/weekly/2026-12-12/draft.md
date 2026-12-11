# Rangkumin Seminggu #8 · 5–11 Des 2026 (draft)

**Posts:** Sat 12 Dec 2026, 08:00 WITA, **YouTube only** (standing rule 30 Nov; IG keeps the Saturday chapter-cut Short) · 16:9, 1920×1080 · **Voice:** male, Pratama · **Length:** 1.282 spoken words (say) after fact-check fixes. Weekly #7 ran 1.317 for ~8:30, so this should land at **about 8:20–8:40** (inside 6–10 min).
**Files:** `script.json` (9 chapters: intro, 6 bab, minggu depan, outro; no `hook_b`, per the 9 Nov rule; top-level `update_after_result` names the lines to swap) · `claims.json` (35 claims, sources, status) · `post.json` (platforms ["youtube"]) · `thumbnail-idea.md`
**Written Fri 11 Dec, ~05:30 WITA,** before the MPR plenary (starts 09:00 WIB). Markets end Thursday 10 Dec.

## ✅ RESULT APPLIED (11 Dec): variant A, musyawarah mufakat. Sugiono withdrew mid-session; MPR chose Amran without a vote. Oath confirmed (Suara 16:41 WIB, Kompas, JawaPos): w10 now "hari itu juga, ia dilantik"; captions updated; w10 re-voiced again. Ch01 re-voiced (w9–w10 only, +7,7 s), re-rendered, assembled: 500,4 s. Captions + pinned comment filled; title now "Amran Jadi Wapres".

## (original plan) UPDATE AFTER RESULT (chapter 1 only: lines w9, w10)
The plenary result is not known yet. Everything in BAB 1 up to w8 is true either way. **Only w9–w10 change**, then re-voice chapter 1 only (`weekly.py voice` for ch01), and replace "[UPDATE AFTER RESULT]" in `post.json` (caption, youtube_description, tiktok_caption, pinned_comment). Use the MPR's own announcement + one major outlet (ANTARA / detik / CNN Indonesia / Kompas). Keep both candidates' names equal size on screen in every variant; no party colours.

Default now in script.json (safe if nothing is known): w9 "Saat naskah ini ditulis, hasil sidangnya belum diumumkan." · w10 "Hasil resminya kami sematkan di komentar."

Variants (fill the brackets with verified figures only):
- **A · musyawarah mufakat:** w9 "Hasilnya: lewat musyawarah, MPR menetapkan [Nama] sebagai wakil presiden." · w10 "[Nama] dilantik [hari/tanggal, jika sudah]. Kursi wapres terisi lagi setelah [N] hari kosong." (12 Nov → 11 Dec = 29 days; recount if the inauguration date differs)
- **B · voting, 1 putaran:** w9 "Hasilnya: lewat voting, [Nama] terpilih dengan [X] suara. [Nama lain]: [Y] suara." · w10 as A.
- **C · voting 2 putaran / seri → Presiden:** w9 "Dua putaran voting, hasilnya [seri / X lawan Y]. [Sesuai tata tertib, Presiden memutuskan:] [Nama]." · w10 as A.
- **D · sidang diskors / ditunda:** w9 "Sidang Jumat [diskors / ditunda] ke [tanggal], kata MPR. Alasannya: [kata MPR]." · w10 "Kursi wapres masih kosong." **Also edit w1** ("MPR bersidang" stays true if it opened) and g0 ("Digelar Jumat" → "[Ditunda ke …]"), and i2 ("MPR memilih" → "MPR mulai memilih"). In that case re-voice intro + ch01 + ch07.
Also check: g0 "Hasilnya di Bab 1." still fits; the thumbnail (no candidate faces either way); the caption's first line.

## What changed vs weekly #7
- 6 bab of ~63–78 s built on the week's biggest stories and storyline follow-ups: **Wapres PART 8** (the plenary itself), **Kendari–Papua PART 2** (hoax suspects, displaced), **Listyo PART 7** (seizure list, the "two schemes" document), **Dompet** (tofu/tempeh strike, PHK, BSU cut), **Fed/rupiah/IHSG**, **Nvidia** (transcript, US$1 salary, Megaspeed Entity List → Indonesia).
- This week's dailies reused: Huang "tidak ingat" 138 kali (8 Dec) → BAB 6; Bitcoin/quantum (7 Dec), Banjir Bener Meriah (9 Dec), HS Kebumen (10 Dec) **left out** (no new development since the daily / weaker for a recap). Say if you want Bener Meriah swapped in for BAB 6.
- **Story hook** (Saturday: hook = story): a real scene, no Pak Budi: cold kitchens of West Java tofu makers on strike (Tue 8 Dec) → pivot to the week's biggest news (the VP vote). The tofu scene is paid off in BAB 4 ("Kembali ke dapur tahu tadi").
- One loop for the whole video: i4 "satu rapat minggu depan yang bisa sampai ke cicilanmu" → paid off in **g4–g6** (BI RDG 15–16 Dec, BI-Rate 6%, some analysts see 6,25%).
- Each bab has its "Tapi…" turn: w5 (not only who, but how), p6 (the displaced), l5 (the document), d6 (the BSU paid this year is smaller), m3 (why the rupiah didn't fall: priced in), n5 (this reaches Indonesia).
- Outro question invites opinions ("bantuan apa yang paling dibutuhkan?"), no position taken.

## Opening
- **A (story):** "Selasa pagi. Di dapur-dapur tahu Jawa Barat, tungkunya dibiarkan dingin." (11 words, scene mid-action, no context) → i2 strike reason + pivot to Friday's VP vote → i3 menu → tagline `rd` → i4 loop (one meeting next week).
- Frame 1 title card: **"TUNGKU TAHU / DIMATIKAN"** over a cold stove with a soy sack tagged "Rp12 ribu/kg"; at ~2 s a calendar chip "JUM 11 DES · MPR" slides in (i2).
- No `hook_b` (no B since 9 Nov).

## Chapters: angle and length
| # | Kicker · title | Angle / turn | Words (text/say) · est. | Sensitivity |
|---|---|---|---|---|
| 0 | INTRO · Minggu ini | Story hook (cold tofu stoves) → VP vote → menu → tagline → loop | ~81 say · ~35 s | normal |
| 1 | BAB 1 · MPR memilih wapres (PART 8) | Vacant since 12 Nov → 2 candidates → party signals (media) vs DPD claim 132 → **turn:** the how → musyawarah 10–30 min, closed ballot, 732, 1.464 ballots → tie → President; up to ~23.30 WIB → expert: open to challenge; last time 2001 → **result (UPDATE AFTER RESULT)** | ~171 say · ~73 s | **high** |
| 2 | BAB 2 · Hoaks Papua: siapa penyebarnya (PART 2) | Mon 7 Dec: 8 hoax suspects, 41 accounts; 2 DPO, 1 of them in PNG → one post 44k likes → riots: 78 reports, 17 suspects → toll unchanged 64 → **turn:** ~12.400 still displaced (governor), may rise → Komnas HAM: worse than 2019 → disclaimer | ~162 say · ~69 s | **very high** |
| 3 | BAB 3 · Kasus makar: isi sitaan (PART 7) | Seizure list (42 locations, 86 guns, >21k rounds, 119 phones…) → Cellebrite → 19 guns attributed to Listyo (police) → **turn:** the "two schemes" document + survey → "dibebaskan" hoax → lawyer (8 Dec): guns not confirmed with client, his guns at Mako Brimob → disclaimer | ~168 say · ~72 s | **high** |
| 4 | BAB 4 · Tahu-tempe, PHK, BSU | Jabar strike 8–10 Dec, DKI plans 14–16 Dec → soy ~12k vs ~8k, 95% imported → +10–20% (Gakoptindo) → PHK 80.801 (Kemnaker) vs ~89k (KSPI) → **turn:** BSU paid this year 600k (plan 900k) → Airlangga: not a cut, 300k/month, rest carried to 2027 → World Bank 5,3% | ~198 say · ~83 s | normal |
| 5 | BAB 5 · Fed naik, rupiah diam | Fed +0,25 to 4–4,25% → rupiah 18.389, slightly stronger → **turn:** priced in, the pressure came first (18.433) → near record, dot plot 4,6% → IHSG 6-day fall, rebound, foreign net sell → reserves 147,9 → disclaimer | ~183 say · ~77 s | normal |
| 6 | BAB 6 · Nvidia: 138 kali tidak ingat | 253-page transcript → 138 / 122 → AG Blanche: no evidence of a crime so far; probe on servers to China continues → US$1 salary, US$189 m forfeited → **turn:** late Nov: Megaspeed + 6 affiliates on the Entity List → server shipments to 4 countries incl. Indonesia held (FT) → Airlangga then: relatively safe → disclaimer | ~159 say · ~68 s | normal |
| 7 | MINGGU DEPAN · Catat tanggalnya | Promise check (Fed ✓, MPR ✓) → 12.12 Harbolnas → Jakarta tofu makers plan a halt 14–16 Dec → **payoff:** BI RDG 15–16 Dec, BI-Rate 6%, analysts see 6,25 possible | ~124 say · ~53 s | normal |
| 8 | OUTRO · Sampai Sabtu depan | Open question + subscribe | ~36 say · ~15 s | low |

## Script (subtitle text)
### INTRO · Minggu ini
- `i1` Selasa pagi. Di dapur-dapur tahu Jawa Barat, tungkunya dibiarkan dingin.
- `i2` Perajin mogok tiga hari: kedelai terlalu mahal. Tapi kabar terbesar minggu ini datang Jumat: MPR memilih wakil presiden baru.
- `i3` Plus: 8 tersangka hoaks Papua, isi sitaan kasus makar, PHK dan BSU, Fed naikkan bunga, dan bos Nvidia yang 138 kali tidak ingat.
- `rd` Rangkumin dong!
- `i4` Ini Rangkumin Seminggu, 5 sampai 11 Desember. Di akhir: satu rapat minggu depan yang bisa sampai ke cicilanmu.

### BAB 1 · MPR memilih wapres (PART 8)
- `w1` Kursi wakil presiden kosong sejak Gibran mundur, 12 November. Jumat, 11 Desember, MPR bersidang memilih penggantinya.
- `w2` Dua calon dari Presiden Prabowo. Nomor 1, Menteri Pertanian Andi Amran Sulaiman. Nomor 2, Sugiono.
- `w3` Menjelang sidang, menurut laporan media, Gerindra, Golkar, NasDem, PAN, dan PKB memberi sinyal untuk Sugiono.
- `w4` Di sisi lain, Wakil Ketua DPD Tamsil Linrung mengklaim 132 anggota DPD mendukung Amran.
- `w5` Tapi yang ramai dibahas bukan cuma siapa. Melainkan caranya.
- `w6` Kata MPR: musyawarah dulu, 10 sampai 30 menit. Kalau buntu, voting tertutup. 732 anggota, 1.464 surat suara untuk dua putaran.
- `w7` Kalau masih seri setelah putaran kedua, Presiden yang memutuskan. Skenario terpanjang, kata MPR, sampai sekitar pukul 23.30 WIB.
- `w8` Seorang pakar hukum menilai jalur musyawarah rawan digugat. Terakhir kali MPR memilih wapres: 2001.
- `w9` Hasilnya: Sugiono mundur di tengah sidang. Lewat mufakat, tanpa voting, MPR memilih Amran. **(updated 11 Dec, re-voiced)**
- `w10` Kata MPR, Amran menjabat sampai 2029. Di sidang yang sama, hari itu juga, ia dilantik. **(updated 11 Dec evening, re-voiced: oath confirmed)**

### BAB 2 · Hoaks Papua: siapa penyebarnya (PART 2)
- `p1` Minggu lalu, satu hoaks, 18 mahasiswa tewas, menyebar dari Kendari sampai Papua. Minggu ini, polisi menunjuk penyebarnya.
- `p2` Senin, kata Polri: 8 tersangka penyebar hoaks, dan 41 akun media sosial. Dua pemilik akun lain masih dicari. Satu, kata polisi, ada di Papua Nugini.
- `p3` Salah satu unggahan hoaksnya, menurut polisi, disukai lebih dari 44 ribu kali.
- `p4` Untuk kerusuhannya sendiri: 78 laporan polisi, 17 tersangka, di Papua, Papua Barat Daya, dan Sulawesi Tenggara.
- `p5` Angka korban dari Polri belum berubah sejak 4 Desember: 64 orang meninggal. 62 di Papua, 2 di Kendari.
- `p6` Tapi yang belum selesai: pengungsi. Rabu, Gubernur Papua Mathius Fakhiri menyebut sekitar 12.400 warga masih mengungsi di Tanah Papua.
- `p7` Menurut dia, jumlahnya bisa bertambah. Dia meminta pemerintah pusat ikut membiayai pemulihan.
- `p8` Komnas HAM menilai, kerusuhan tahun ini lebih buruk dari peristiwa 2019.
- `p9` Ingat: tersangka belum tentu bersalah. Dan angka korban serta pengungsi masih bisa berubah.

### BAB 3 · Kasus makar: isi sitaan (PART 7)
- `l1` Listyo Sigit sudah diberhentikan dari Polri. Minggu ini, Bareskrim membuka daftar barang yang disita di kasus dugaan makar.
- `l2` Dari 42 lokasi: 86 senjata api, lebih dari 21 ribu butir peluru, 119 ponsel, 23 laptop, dan 14 kendaraan.
- `l3` Plus 3 set Cellebrite, alat forensik digital yang bisa membuka data dan pesan di ponsel.
- `l4` Menurut polisi, 19 dari senjata api itu dikaitkan dengan Listyo.
- `l5` Tapi yang paling disorot justru satu dokumen. Kata Bareskrim, di laptop seorang saksi ada dua skema penggantian presiden: presiden mangkat, atau pemakzulan.
- `l6` Polisi juga menyebut ada survei pesanan, 14 sampai 24 Juli, dengan pertanyaan: bagaimana kalau pilpres digelar sekarang?
- `l7` Sementara itu, beredar kabar Listyo dinyatakan tidak bersalah dan akan dibebaskan. Cek fakta ANTARA: itu hoaks.
- `l8` Dari pihak Listyo: Selasa, kuasa hukumnya bilang penyidik belum mengonfirmasi senjata sitaan itu ke kliennya. Menurut dia, senjata Listyo semua ada di Mako Brimob.
- `l9` Ingat: semua ini keterangan penyidik, bukan putusan pengadilan. Tersangka belum tentu bersalah.

### BAB 4 · Tahu-tempe, PHK, BSU
- `d1` Kembali ke dapur tahu tadi. Selasa sampai Kamis, 8 sampai 10 Desember, perajin tahu-tempe di Jawa Barat mogok produksi. Di Jakarta, perajin berencana menyusul, 14 sampai 16 Desember.
- `d2` Pemicunya kedelai: sekitar Rp12 ribu per kilo di perajin. Sebelumnya sekitar Rp8 ribu. Dan sekitar 95 persen kedelai kita impor.
- `d3` Kata Gakoptindo, setelah mogok, harga tahu-tempe bisa naik 10 sampai 20 persen.
- `d4` Kabar kedua: PHK. Data Kemnaker: 80.801 pekerja kena PHK, Januari sampai November. Terbanyak di Jawa Barat: 16.764.
- `d5` Hitungan serikat buruh KSPI lebih tinggi: sekitar 89 ribu, dan bisa mendekati 100 ribu sampai akhir tahun.
- `d6` Tapi bantuan yang cair tahun ini lebih kecil. Bantuan subsidi upah, BSU, kini Rp600 ribu sekali bayar. Rencana awalnya Rp900 ribu.
- `d7` Kata Menko Airlangga, ini bukan pemotongan: tetap Rp300 ribu per bulan, sisanya digeser ke 2027. Jumlah penerimanya belum disebut.
- `d8` Gambaran besarnya: Bank Dunia memperkirakan ekonomi kita tumbuh 5,3 persen tahun ini. Sedikit di bawah target APBN, 5,4.

### BAB 5 · Fed naik, rupiah diam
- `m1` Kamis dini hari, waktu Indonesia, bank sentral AS menaikkan bunga 0,25 poin, jadi 4 sampai 4,25 persen. Kenaikan kedua tahun ini.
- `m2` Biasanya, bunga AS naik bikin rupiah tertekan. Tapi Kamis sore, rupiah ditutup Rp18.389. Malah menguat tipis.
- `m3` Kenapa? Menurut analis, kenaikan ini sudah ditebak pasar jauh-jauh hari. Tekanannya datang duluan: minggu lalu rupiah sempat ditutup Rp18.433.
- `m4` Tapi rupiah masih di dekat rekor terlemah. Dan proyeksi tengah pejabat Fed untuk akhir 2027 naik jadi 4,6 persen.
- `m5` Saham? Rabu, IHSG ditutup 5.262, turun enam hari beruntun. Kamis, naik 0,95 persen ke 5.312.
- `m6` Tapi hari itu investor asing masih jual bersih sekitar Rp262 miliar.
- `m7` Bantalannya: kata BI, cadangan devisa akhir November naik jadi 147,9 miliar dolar. Cukup untuk 5,2 bulan impor.
- `m8` Bukan ajakan jual beli saham atau valas.

### BAB 6 · Nvidia: 138 kali tidak ingat
- `n1` Minggu lalu, Jensen Huang di depan Kongres AS. Jumat lalu, transkripnya dibuka: 253 halaman.
- `n2` Menurut dua komite DPR AS, Huang menjawab 'saya tidak ingat' 138 kali, dan 'saya tidak tahu' 122 kali.
- `n3` Minggu, Jaksa Agung AS Todd Blanche bilang: sejauh ini tidak ada bukti Huang atau Nvidia melakukan kejahatan. Penyelidikan soal server yang sampai ke China masih berjalan.
- `n4` Lalu Nvidia mengumumkan: gaji pokok Huang dipotong jadi 1 dolar setahun. Dan dia melepas saham yang belum cair, senilai 189 juta dolar.
- `n5` Tapi ini yang nyambung ke kita. Akhir November, AS memasukkan distributor Singapura Megaspeed dan enam afiliasinya ke daftar hitam ekspor.
- `n6` Lalu, menurut Financial Times, Nvidia meminta mitra seperti Dell dan Supermicro menahan pengiriman server AI ke empat negara. Termasuk Indonesia.
- `n7` Waktu itu, kata Menko Airlangga, posisi Indonesia relatif aman. Nvidia belum berkomentar soal Indonesia.
- `n8` Bukan ajakan jual beli saham.

### MINGGU DEPAN · Catat tanggalnya
- `g0` Cek janji minggu lalu. Fed? Naik 0,25 poin, sesuai perkiraan pasar. Paripurna MPR? Digelar Jumat. Hasilnya di Bab 1.
- `g1` Oke, minggu depan. Catat tanggalnya.
- `g2` Hari ini, 12.12: puncak Harbolnas, yang jalan sampai Rabu, 16 Desember. Target pemerintah sekitar Rp40 triliun.
- `g3` Senin sampai Rabu, 14 sampai 16 Desember: giliran perajin tahu-tempe Jakarta berencana berhenti produksi.
- `g4` Dan ini rapat yang kami janjikan. Selasa dan Rabu, 15 dan 16 Desember: Rapat Dewan Gubernur Bank Indonesia.
- `g5` BI-Rate sekarang 6 persen. Setelah Fed naik, sebagian analis melihat peluang naik ke 6,25.
- `g6` Kalau BI-Rate naik, bunga kredit dan cicilan bisa ikut naik. Hasilnya biasanya diumumkan di hari kedua.

### OUTRO · Sampai Sabtu depan
- `o1` Minggu ini: tahu-tempe mogok, PHK bertambah, BSU yang cair tahun ini lebih kecil. Menurut kamu, bantuan apa yang paling dibutuhkan sekarang? Tulis di komentar.
- `o2` Subscribe Rangkumin Dong. Rangkumin Seminggu, tiap Sabtu pagi!

## RECHECK before render (Fri 11 Dec evening / Sat morning)
1. **MPR result (w9–w10, g0, caption, pinned comment):** see UPDATE AFTER RESULT above. If the plenary was suspended or postponed, use variant D and also edit i2, w1, g0.
2. **Tofu/tempeh (i1, d1, g3):** DONE (factcheck): Jabar strike confirmed 8–10 Dec; Jakarta planned 14–16 Dec. Recheck Sat morning that the Jakarta plan still stands.
3. **Papua (p5–p7):** newer official toll or displaced figure from Polri / the governor; keep p9 in every case. Never put the toll on the thumbnail.
4. **Listyo (l4, l8):** DONE (factcheck): l4 confirmed by Metro TV; l8 now the lawyer's 8 Dec response.
5. **Nvidia (n5–n7):** DONE (factcheck): re-dated to late November (Entity List 23 Nov, FT 26 Nov, Airlangga 25 Nov).
6. **Fed (m1, m4):** DONE (Kontan, Chase).
7. **Rupiah (m2):** Fri 11 Dec close; if it sets a new record low (> 18.433), add it to m4 and refresh the thumbnail note.
8. **RUU Perampasan Aset:** dropped (already passed 19 Nov, factcheck #2); g3 is now the Jakarta tofu halt 14–16 Dec.

## Notes for the fact-checker
- **BAB 1** is written to be true whatever the result. Party support is "memberi sinyal, menurut laporan media" (not formal decisions); Tamsil Linrung's 132 is a claim. Both candidates are always named in the official order (No. 1 Amran, No. 2 Sugiono). w8 "Terakhir kali MPR memilih wapres: 2001" refers to Hamzah Haz (MPR special session, July 2001); please confirm.
- **BAB 2:** very high sensitivity. Only official figures, each attributed; no ethnic or regional labels; TNI's naming of a separatist figure as the hoax source (E1462) deliberately not used; one-sided and not a police finding. "Tersangka belum tentu bersalah" is in p9.
- **BAB 3:** every item is an investigators' statement ("kata Bareskrim", "menurut polisi"); l9 states it is not a court ruling. Rounds differ by source (21.832 vs 21.932) → "lebih dari 21 ribu". Jokowi's 5 Dec statement left out (article body not read).
- **d2:** producer soy price ~Rp12.000 (Liputan6: Rp11.800–12.350 in Java; iNews Rp12.400) vs ~Rp8.000 before. Retail soy is higher (Rp16–20 ribu); the line says "di perajin".
- **d6–d7:** balanced per factcheck #3: "yang cair tahun ini lebih kecil" (Rp600 ribu vs plan Rp900 ribu) + Airlangga's 8 Dec denial ("bukan pemotongan", rest carried to 2027).
- **m3:** "sudah ditebak pasar" attributed to analysts (Infobank / Kontan), not to BI.
- **m4:** "proyeksi tengah" = dot-plot median.
- **n2:** counts are the committees' count, attributed. **n3:** Blanche on CBS (Fortune + JawaPos); the continuing probe is about servers reaching China, not Nvidia itself.
- **g6:** "biasanya diumumkan di hari kedua" is the usual BI practice; confirm or cut the second sentence.
- **Badges:** Wapres PART 8 (weekly #7 used PART 7). Listyo PART 7 (weekly #7 used PART 6; the P7/P8 dailies were only offered). Papua PART 2 (5 Dec cut was P1). No badge on Nvidia (the daily numbering is inconsistent: 8 Dec posted as PART 3, 4 Dec offered as P4) or rupiah.
- **Disclosure:** captions carry "riset & naskah dibantu AI, termasuk Claude buatan Anthropic" as before. No Anthropic content in the script (the ANT lock-up on 15 Dec was left out on purpose).

## Visual plan (for the chapter-builders)
- **Ch 0:** title card "RANGKUMIN SEMINGGU / 5–11 DES". i1: **"TUNGKU TAHU / DIMATIKAN"**: tofu kitchen, cold stove (no flame), stacked empty molds, calendar chip "SEL 8 DES". i2: soy sack "Rp12 ribu/kg" + "MOGOK 3 HARI" stamp; then the MPR dome sticker with calendar "JUM 11 DES" (the pivot). i3: 5 stickers pop in rhythm: phone "HOAKS · 8 tersangka", evidence box "sitaan", payslip "PHK · BSU", Fed building "+0,25", chip "138×". Tagline. i4: calendar chip "15–16 DES ?" with a small credit-card icon (loop).
- **Ch 1 (PART 8):** reuse the wapres timeline (12 Nov empty chair → 11 Des). w1: empty VP chair, chip "kosong sejak 12 Nov". w2: two equal grey name cards, big **1** Amran ("Mentan") and **2** Sugiono. w3: five neutral grey party chips with dotted arrows to card 2, tag "sinyal · menurut laporan media" (no party colours/logos). w4: DPD chip "132 anggota DPD → No. 1 · klaim Tamsil Linrung". w5: the cards slide aside; big "CARANYA?" (the turn). w6: flow "1. MUSYAWARAH (10–30 menit) → 2. VOTING TERTUTUP", 732 dots, ballot stack "1.464 · 2 putaran", 10 booths. w7: "seri? → Presiden memutuskan" + clock "s.d. ±23.30 WIB". w8: gavel "rawan digugat · kata pakar" + history chip "terakhir: 2001". **w9–w10 (UPDATE AFTER RESULT):** default: card "HASIL: belum diumumkan saat naskah ditulis"; result variants: the winning card gets a "TERPILIH" stamp, the other stays the same size; vote counts as two equal bars if voting. No faces, no party colours.
- **Ch 2 (PART 2):** calm palette (slate/ink, no accent red on people). p1: last week's phone "18 tewas" with "HOAKS" stamp; arrows Kendari → Papua. p2: chip "SEN 7 DES"; 8 grey silhouettes (generic) "tersangka penyebar hoaks · kata Polri" + 41 small account icons; separately 2 outlined silhouettes "DPO", one moves to a pin on the PNG border "1 DPO". p3: heart counter rolling to "44 ribu+" with tag "menurut polisi". p4: three map pins "Papua 6 · Papua Barat Daya 8 · Sultra 3 = 17 tersangka", clipboard "78 laporan". p5: chip "64 meninggal (62 Papua · 2 Kendari) · Polri, 4 Des". p6: tent icons fill the Papua map "±12.400 mengungsi · Gubernur Papua, Rab 9 Des" (the turn). p7: arrow up "bisa bertambah" + "minta bantuan pusat". p8: quote chip "lebih buruk dari 2019 · Komnas HAM". p9: disclaimer chip. No victim faces, no crowd/fire footage, no ethnic/religious symbols.
- **Ch 3 (PART 7):** reuse the case board. l1: "PTDH" file from PART 6 slides away; evidence table appears. l2: counters pop one by one on an evidence table: "42 lokasi · 86 senjata api · 21 ribu+ peluru · 119 ponsel · 23 laptop · 14 kendaraan", tag "daftar Bareskrim". l3: forensic box sticker "Cellebrite ×3" with a phone being unlocked. l4: chip "19 senjata → dikaitkan ke Listyo · menurut polisi". l5: laptop with a document "2 skema: mangkat · pemakzulan · kata Bareskrim" (the turn). l6: survey clipboard "14–24 Jul · 'bagaimana kalau pilpres sekarang?'". l7: Facebook-style card "Listyo dibebaskan" + stamp "HOAKS · cek fakta ANTARA". l8: chip "kuasa hukum: belum dikonfirmasi · senjata Listyo di Mako Brimob · Sel 8 Des". l9: disclaimer chip "keterangan penyidik, bukan putusan pengadilan" stays from l2.
- **Ch 4:** back to the tofu kitchen from i1 (callback). d1: Java map: Jabar "SEL–KAM 8–10 DES · MOGOK", Jakarta "14–16 DES · rencana". d2: price tag flips "Rp8 ribu → Rp12 ribu /kg kedelai", globe chip "95% impor". d3: tofu & tempe with up arrow "+10–20%? · Gakoptindo". d4: Indonesia map with bars by province, Jabar highlighted "16.764"; total "80.801 · Jan–Nov · Kemnaker". d5: second bar "±89 ribu · KSPI" + dotted line to "100 ribu?". d6: banknote stack "cair 2026: Rp600 ribu" next to a faded "rencana awal Rp900 ribu" (the turn). d7: quote chip "bukan pemotongan · Airlangga", calendar "Rp300 ribu/bulan" with an arrow "sisanya → 2027", chip "jumlah penerima: belum disebut". d8: gauge "5,3% (Bank Dunia) vs target 5,4%".
- **Ch 5:** m1: Fed building sticker, step chart "3,75–4,00 → 4,00–4,25%". m2: rupiah line (spot closes only) with point "Kam 10 Des 18.389" and a small green "menguat tipis". m3: earlier point "Kam 3 Des 18.433 (rekor)" highlighted, chip "sudah ditebak pasar · kata analis" (the turn). m4: dot-plot sticker "akhir 2027: 4,6%". m5: IHSG bars, six red days to "Rab 9 Des 5.262" then green "Kam 10 Des 5.312 (+0,95%)". m6: chip "asing jual bersih ±Rp262 M". m7: vault "cadangan devisa US$147,9 M · 5,2 bulan impor · BI". m8 disclaimer (on screen whole chapter).
- **Ch 6:** n1: transcript stack "253 halaman". n2: two counters "tidak ingat 138×" · "tidak tahu 122×", tag "hitungan komite DPR AS". n3: quote card "belum ada bukti pidana Huang/Nvidia · Jaksa Agung AS Todd Blanche" + "penyelidikan server ke China berjalan". n4: payslip "gaji pokok US$1/tahun" + chip "lepas saham US$189 juta". n5: chip "AKHIR NOV"; SE Asia map; Singapore pin "Megaspeed + 6 afiliasi (SG, MY, TH) → Entity List AS" (the turn). n6: server box with a hold sign over 4 countries, Indonesia highlighted, tag "menurut Financial Times". n7: quote chip "posisi RI relatif aman · Menko Airlangga (25 Nov)". n8 disclaimer. No Nvidia/Dell/Supermicro logos.
- **Ch 7:** calendar strip 12–18 Des. g0: ticks "✓ Fed +0,25" · "✓ paripurna MPR Jum 11 Des → Bab 1". g2: "SAB 12.12 · puncak Harbolnas · s.d. 16 Des · target ±Rp40 T". g3: tofu sticker "SEN–RAB 14–16 DES · perajin tahu-tempe Jakarta berencana stop produksi" (callback to ch 4). g4: **payoff**: "SEL–RAB 15–16 DES · RDG Bank Indonesia" (highlight). g5: gauge "BI-Rate 6% → 6,25%?" tag "sebagian analis". g6: credit card + house icon "cicilan?" and chip "hasil: biasanya hari ke-2".
- **Ch 8:** comment bubble "bantuan apa yang paling dibutuhkan?" + subscribe button + end card "Sumber di komentar".

**Real people:** name tags only (equal size) for all political, police and business figures; no faces of victims or crowds; no candidate faces on the VP chapter. Huang cut-out optional (licensed, credited). No party colours, no company logos.

## Captions
Exactly as in `post.json` (YouTube only: title, description, tags, pinned sources comment; `caption` = description, `tiktok_caption` kept for schema parity). Result placeholders filled 11 Dec.
- YouTube title: "Rangkumin Seminggu 5–11 Des 2026: MPR Pilih Wapres, Tahu-Tempe Mogok, Tersangka Hoaks Papua" (91 chars). After the result, consider "…: [Nama] Jadi Wapres, Tahu-Tempe Mogok, Hoaks Papua" (keep ≤100 chars, neutral wording "terpilih"/"jadi").
- Hashtags: #rangkumanberita #beritamingguini #wapres #MPR #Papua #tahutempe #PHK #rupiah #Nvidia #rangkumindong
- `weekly.py assemble` appends the chapter list to the YouTube description.

## Saturday Short (IG chapter cut)
Strongest standalone chapter: **ch 4 (Tahu-tempe, PHK, BSU, ~78 s)**: wallet topic, not yet a daily, clear turn (help shrinking), low sensitivity; trim d8 to land ≤75 s. Alternative: **ch 1 (wapres)** once the result is in, but it is high sensitivity and every outlet will have it on Saturday. Ch 3 and 6 repeat dailies/weeklies.

## Trial Reel B
Not applicable (weekly, YouTube only; no B since 9 Nov).

## Fact-check FIXes applied (11 Dec, factcheck.md VERDICT FIX, 7 issues)
1. Tofu strike: Jabar 8–10 Dec (done); Jakarta planned 14–16 Dec → i1, d1, caption.
2. RUU Perampasan Aset already passed 19 Nov → g3 dropped, replaced by the Jakarta tofu halt 14–16 Dec; caption + pinned comment updated.
3. BSU balanced: d6 "yang cair tahun ini lebih kecil", d7 Airlangga 8 Dec "bukan pemotongan, sisanya digeser ke 2027"; o1 + caption.
4. p2: Monday 7 Dec; 8 suspects + 41 accounts; 2 DPO, one in PNG (not one of the 8); caption.
5. n5–n7: re-dated to late November (Entity List 23 Nov, FT 26 Nov, Airlangga 25 Nov: "Waktu itu"); caption.
6. l8: lawyer Soesilo Aribowo, Tue 8 Dec: guns not confirmed with his client; "senjata Listyo semua di Mako Brimob".
7. n3: "Penyelidikan soal server yang sampai ke China masih berjalan."
Durations after fixes: all bab 68–83 s (ch 4 longest, ~83 s); total ~8:30.

## Open: d7 wording (not changed, would need re-voice of ch04)
d7 says "sisanya digeser ke 2027" as firm. Coordinator notes sources say "rencananya / mungkin sebagian tahun depan". Suggested: "…tetap Rp300 ribu per bulan, sisanya rencananya cair 2027." Spoken-word change, so left as is.
