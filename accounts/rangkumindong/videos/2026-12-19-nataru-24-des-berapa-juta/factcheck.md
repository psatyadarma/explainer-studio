VERDICT: FIX (3 issues)

Checked 19 Dec 2026 (MODE=full). WebFetch blocked (permission prompt timed out) for: Kontan, ANTARA Jatim, CNBC Indonesia, ANTARA BNPB, Katadata cuti-bersama, Setneg. Each figure was confirmed instead on other pages that I opened (listed below).

| Claim | Verdict | What the source says | Source |
|---|---|---|---|
| t2 / captions: puncak arus balik Minggu 3 Jan 2027, 18,97 juta (perkiraan Kemenhub) | OK | "puncak arus kepulangan diperkirakan terjadi pada 3 Januari 2027 dengan potensi mencapai 18,97 juta orang" (Menhub Dudy Purwagandhi, 9 Dec). Databoks gives the same figure from Kemenhub's 30/11 release (second return peak: 5 Jan, 17,71 juta). RMOL (16 Dec, Raker Komisi V) gives the same. 3 Jan 2027 is a Sunday. | https://koran-jakarta.com/2026-12-09/kemenhub-24-desember-jadi-puncak-arus-keberangkatan-nataru-2026 · https://databoks.katadata.co.id/transportasi-logistik/statistik/6b17c75a07ec6/prediksi-arus-perjalanan-libur-nataru-20262027-puncaknya-h-1-natal · https://rmol.id/read/2026/12/16/732041/puncak-arus-nataru-24-desember-begini-antisipasi-pemerintah |
| h1, p1: peak departure Kamis 24 Des, 20,95 juta | OK on number / FIX on wording | "Puncak keberangkatan diprediksi berlangsung pada 24 Desember 2026 dengan potensi pergerakan mencapai 20,95 juta orang." This is the highest departure day. Databoks also lists 18 Dec at 17,96 juta. **p1 states it without "perkiraan", and so does h1** (sensitivity rule: always perkiraan). | Koran Jakarta, Databoks, RMOL (above) |
| p2: total 127,78 juta (Kemenhub survey with BPS, Komdigi, academics) | OK | "127,78 juta orang" (Kemenhub survey with BPS, Komdigi, academics and practitioners; Databoks also names LAPI ITB) | Koran Jakarta, Databoks |
| p2: ≈ seperenam | OK | 20,95 / 127,78 = 16,4 % (1 in 6,1). The sources comment says ≈16 %, which is consistent. | arithmetic |
| b1: 24 Des cuti bersama, 25 Des Natal, 26–27 weekend | OK | Katadata: 24 Des 2026 (Kamis) "Cuti bersama Natal", 25 Des (Jumat) "Libur nasional Natal", 26 Des Saturday weekend only. Weekdays confirmed with a calendar check. | https://katadata.co.id/lifestyle/varia/6b0d0d626b15e/jadwal-libur-natal-2026-dan-tahun-baru-2027-lengkap |
| b2: "Empat hari libur berturut-turut" | FIX | Cuti bersama is binding for ASN. For private workers it depends on company policy (Katadata: leave approval "tergantung kebijakan internal masing-masing perusahaan/instansi"). As written, the line says everyone gets 4 days. | Katadata (above) |
| b2: "Banyak yang berangkat di hari pertama" | OK | Supported by Kemenhub naming 24 Dec as the peak departure day. | Koran Jakarta |
| b4: BNPB status awas, 70 kabupaten/kota | OK | Katadata: 70 kab/kota in 14 provinces, presented by Kepala BNPB Kristomei Sianturi (7 Dec), for December 2026. The weekly factcheck quotes ANTARA 16 Dec: "status awas kepada 70 kabupaten dan kota menjelang libur Natal dan Tahun Baru". | https://katadata.co.id/lifestyle/varia/6b19228426eb2/daftar-70-kabupatenkota-rawan-bencana-saat-libur-nataru-menurut-bnpb · https://pojoksatu.id/sumut/70-daerah-masuk-zona-awas-bencana-jelang-nataru-2026-2027-sumatera-utara-salah-satunya |
| Captions (IG/YT/TikTok): "menjelang puncak hujan Natal dan tahun baru" | FIX | None of the sources says "puncak hujan". ANTARA says "menjelang libur Natal dan Tahun Baru". Katadata describes awas as BMKG's highest monthly-rainfall level (>500 mm/bulan). Pojoksatu says only "musim penghujan". | as above |
| YT description / pinned: "Versi lengkap: Rangkumin Seminggu #9 di YouTube." | UNVERIFIED | The draft says the weekly is not on YouTube yet. Keep this line only once the weekly is live, and add the link then. | draft.md |

## Exact replacements

**FIX 1 — p1 (and h1) missing "perkiraan"**
- p1 text: `Dan jawaban pertanyaan tadi. Kamis, 24 Desember: diperkirakan 20,95 juta orang. Dalam. Satu. Hari.`
- p1 say: `Dan jawaban pertanyaan tadi. Kamis, dua puluh empat Desember: diperkirakan dua puluh koma sembilan lima juta orang. Dalam. Satu. Hari.`
- h1: `Kamis depan, diprediksi jadi satu hari paling padat di jalan.`

**FIX 2 — b2 overstates who gets 4 days off**
- b2 text/say: `Buat banyak orang, empat hari libur berturut-turut. Banyak yang berangkat di hari pertama.`
- Caption bullet: `• Kenapa Kamis? 24 Des cuti bersama, 25 Des Natal, lalu Sabtu-Minggu: buat banyak orang, 4 hari libur berturut-turut. ...`

**FIX 3 — captions (IG, YouTube description, TikTok)**
- Replace `menjelang puncak hujan Natal dan tahun baru.` with `menjelang libur Natal dan Tahun Baru.`

Suggested (not a FIX): add Databoks as a source for 18,97 juta, because its primary links could not be re-opened today: https://databoks.katadata.co.id/transportasi-logistik/statistik/6b17c75a07ec6/prediksi-arus-perjalanan-libur-nataru-20262027-puncaknya-h-1-natal
