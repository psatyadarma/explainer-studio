VERDICT: FIX (2 issues)

Fact-check MODE=full · run 2026-12-26 · target: 2026-12-26-arb-7-persen-bukan-35 · highest claim sensitivity: low (market: disclaimer present in disc, on screen and in captions)

| Line(s) | Claim | Verdict | What the source actually says | Source |
|---|---|---|---|---|
| h1, h2, b7, b8 | Sept plan: from 1 Jan 2027 ARB 35% (Rp11-200), 25% (>Rp200-5.000), 20% (>Rp5.000) | OK | Kep-00136/BEI/09-2026 (21 Sep): ARB 35/25/20% for those bands from 1 Jan 2027. b8 "Sampai Rp5.000" reads correctly as the next band. | https://katadata.co.id/finansial/bursa/6ab10d458e4d5/bei-ubah-aturan-auto-rejection-batas-arb-makin-lebar-jadi-35-mulai-2027 |
| b1, b2 | ARB = daily lower price limit per stock | OK | Definition consistent with Bisnis 19 Oct and IDN Times. | https://market.bisnis.com/read/20261019/7/2013651/bei-pangkas-batas-auto-rejection-bawah-arb-jadi-asimetris-7 |
| b3 | 16 Okt IHSG -11,57% sehari | OK | "ditutup turun 11,57% ke level 5.185,11" | https://market.bisnis.com/read/20261016/7/2013245/ihsg-ditutup-ambles-1157-ke-5185-usai-peringatan-msci |
| b3 | "Terdalam sejak 1998" | OK (2nd source added) | Bisnis 19 Okt: "penurunan harian terbesar sejak krisis moneter 1998", close to the 8 Jan 1998 record of 11,95%. JawaPos 19 Okt (independent outlet): deepest one-day drop "sejak krisis ... 8 Januari 1998 sebesar 11,95 persen". Also Okezone and Bisnis 16 Okt headlines. Wording "terdalam sejak 1998" is correct; do NOT upgrade it to "rekor" or "terdalam sepanjang sejarah" (1998 was deeper, 11,95%). Avoid CNBC research piece as a source: internally inconsistent (gives 11,32% and close 5.199,96). | https://www.jawapos.com/ekonomi/2610190036/ihsg-terjun-bebas-ke-5185-terburuk-sejak-krisis-moneter-1998 · https://market.bisnis.com/read/20261019/7/2013651/bei-pangkas-batas-auto-rejection-bawah-arb-jadi-asimetris-7 |
| Visual zone 3 | IHSG closes 5.863,77 → 5.185,10 | FIX | Close is 5.185,11; JawaPos: down 678,67 points, so previous close = 5.863,78. | https://www.jawapos.com/ekonomi/2610190036/ihsg-terjun-bebas-ke-5185-terburuk-sejak-krisis-moneter-1998 |
| b4, b6, caption | 19 Okt (3 days after Fri 16 Okt), 15% → 7%, valid to 31 Des 2026 | OK | Kep-00157/BEI/10-2026, ARB 15% → 7% for prices >Rp10, effective 19 Okt-31 Des 2026, then evaluated. | https://market.bisnis.com/read/20261019/7/2013651/bei-pangkas-batas-auto-rejection-bawah-arb-jadi-asimetris-7 |
| b5 + quote card | Jeffrey Hendrik: "biar tidak ada trading halt dan keputusan panik" | FIX | Title correct (Dirut BEI). "Trading halt" is detik's own framing, not his words. His quote: "Untuk mencegah investor mengambil keputusan dalam kondisi ketidakpastian yang tinggi, ketakutan, kepanikan." | https://finance.detik.com/bursa-dan-valas/d-8713663/bos-bursa-buka-bukaan-alasan-pangkas-batas-arb |
| t1 | "Minggu ini, bursa berubah pikiran" | OK | Decision Rabu 23 Des 2026 (Kep-00186/BEI/12-2026, Bisnis); CNBC published 23 Des 22:34; IDN Times 24 Des. Wed 23 Des is in the same week as the post date (Sat 26 Des). | https://market.bisnis.com/read/20261224/7/2031925/ihsg-sepekan-melemah-004-net-sell-asing-tercatat-rp6978-miliar · https://www.cnbcindonesia.com/market/20261223223255-17-796957/bei-perpanjang-aturan-arb-saham-hingga-juni-2027-ini-rinciannya |
| p1, p2, caption, title | From 1 Jan 2027 ARB stays 7%, to 30 Jun 2027, stocks above Rp14; ARA unchanged | OK | IDN Times: 7% for Utama/Pengembangan/Ekonomi Baru, 1 Jan-30 Jun 2027; Rp11-14 ARB Rp1. CNBC: 7% for Rp15 and up. ARA listed as 35/25/20%, same as the Sept plan, so "batas naik tetap" holds (neither article states it explicitly). | https://www.idntimes.com/business/economy/bei-perpanjang-ketentuan-batas-arb-saham-hingga-juni-2027-00-gshdq-1nzfs0 |
| t2 | Last trading day Rab 30 Des; reopens Sen 4 Jan | OK | Ajaib: closed 31 Des and 1 Jan, reopens 4 Jan 2027 (5 Jan closed, Isra Mikraj). Kontan URL could not be opened (permission request timed out); Ajaib alone confirms. | https://ajaib.co.id/belajar/berita/jadwal-libur-bursa-desember-2026 |
| disc, caption, pinned | "Bukan ajakan jual/beli saham" spoken + on screen + captions; CTA asks opinion on the rule | OK | Present in script, visual plan, caption, YT description, pinned comment. Captions match script. | n/a |

## FIX 1: b5 (attribution)
Script b5 text: `Kata Dirut BEI Jeffrey Hendrik: biar investor tidak ambil keputusan dalam kondisi panik.`
say: `Kata Dirut, Be E I, Jeffrey Hendrik: biar investor tidak ambil keputusan dalam kondisi panik.`
Quote card: `"biar investor tidak ambil keputusan saat panik"`
(If "trading halt" is wanted, attribute it to the outlet: "Menurut detikFinance, juga untuk menekan risiko trading halt.")

## FIX 2: visual zone 3 (IHSG closes)
Replace `5.863,77 → 5.185,10` with `5.863,78 → 5.185,11` (Bisnis / JawaPos: -678,67 poin).

## Notes
- "Terdalam sejak 1998": now two independent outlets (Bisnis, JawaPos); no softening needed. Optional: add JawaPos to the sources list / pinned comment.
- Consider adding CNBC Indonesia (23 Des) as a 2nd source for the extension.
