VERDICT: FIX (3 issues)

MODE=full · RUN_DATE 2027-01-02 · checked ~02:50-03:10 UTC. Market is closed (last session Wed 30 Dec; reopens Mon 4 Jan), so IHSG 5.151,49 is still the latest close.
Blocked (permission timeout, not fetched): cnbcindonesia 20261230173433 (IHSG), bareksa non-amp 30/12 (used the amp copy instead), bali.antaranews 422807 (used CNBC 20261230105034 instead). These were replaced by the other sources listed below.

| # | Line | Claim | Verdict | What the source actually says | Source |
|---|---|---|---|---|---|
| 1 | b1, caption | IHSG closed Wed 30 Des 2026 at 5.151,49 | OK | 5.151,49 (+0,60%) in the last session of 2026, Rabu 30/12 | https://pusatdata.kontan.co.id/news/ihsg-ambruk-4042-tahun-2026-ditutup-5151-pada-perdagangan-terakhir-rabu-3012 ; https://www.bareksa.com/berita/saham/2026-12-30/ihsg-tutup-2026-di-5151-ini-rapor-lengkap-pasar-modal/amp |
| 2 | h1, b2, caption | Start 8.646,94, minus 40,42% | OK | Bareksa: 8.646,94 is the **2025 closing level** (the base), -40,42%. The math checks (5.151,49/8.646,94 = -40,42%). OJK's -40,78% is as of 29 Des, a different date. Saying "awal tahun" is acceptable. | Bareksa amp (above); https://www.idntimes.com/business/finance/ihsg-anjlok-40-78-persen-sepanjang-2026-asing-lepas-saham-rp104-93-t-00-gshdq-npgvs0 |
| 3 | b3, caption | Per 23 Des: tekno -60,91%, energi -48,67%, keuangan the most resilient at -20,71% | OK (dated) | IDX Channel, per 23 Des: exact match. Financials fell the least. Note: on 30 Des (Bareksa) tech was -61,72% and financials -20,71%. The script dates its figures "per 23 Des", so it stays accurate. | https://www.idxchannel.com/market-news/kaleidoskop-2026-saham-sektor-teknologi-ambles-60-persen-jadi-yang-paling-terpuruk-di-2026/all |
| 4 | b5, caption | Foreign net sell >Rp100 T, figures differ by source | OK | Bareksa Rp103,94 T (full year, after a Rp982,61 M net buy on 30/12); IDN Times Rp104,93 T; Suara Rp106,66 T (to 23 Des). All are >Rp100 T. | Bareksa amp; IDN Times (above) |
| 5 | b6 | "Kata OJK, 32 kasus manipulasi pasar dituntaskan **tahun ini**" | **FIX** | Eddy Manindo Harahap (OJK), 30 Des 2026: 32 cases "telah selesai diperiksa hingga 29 Desember 2026". The attribution is right. But the video airs 2 Jan 2027, so "tahun ini" now means 2027, which is wrong. | https://www.cnbcindonesia.com/market/20261230105034-17-798350/ojk-bongkar-32-kasus-manipulasi-pasar-denda-tembus-rp263-t |
| 6 | p1, p2, h1/t1, caption | Investor pasar modal 35,78 juta per 21 Des, +76%, +15,43 juta | **FIX** (not current) | The 21 Des figure is correct (35.781.181; base 20.347.147 end-2025; +15,43 juta; +76%; Bisnis/Liputan6). But **KSEI published a newer figure on 30 Des** (Samsul Hidayat, BEI press conference): investor pasar modal **35.927.783, +77%** for 2026. The payoff number in the reveal is now outdated. | https://market.bisnis.com/read/20261230/7/2033052/investor-pasar-modal-tembus-3592-juta-melejit-77-di-2026 ; https://www.cnbcindonesia.com/market/20261230143814-17-798459/investor-pasar-modal-ri-tembus-359-juta-di-2026-melesat-77 ; https://www.liputan6.com/bisnis/read/8359271/investor-reksa-dana-naik-80-ini-data-terbaru-ksei |
| 7 | t2, caption | Saham dan efek lainnya (C-BEST) 10,56 juta, +23% | OK for 21 Des (see FIX 2) | Bisnis 23/12: C-BEST ("saham dan efek bersifat utang/sukuk") 10,56 juta, +23% YoY. 30 Des update: 10.580.997, no growth % given. | Bisnis 20261223 ; Bisnis 20261230 |
| 8 | t3, caption | Reksa dana 34,48 juta, +80%, per 21 Des | OK (confirmed as asked) | Liputan6: 34.480.763 as of 21 Des 2026, +80% vs end-2025. Bisnis 23/12: S-INVEST 34,48 juta, +80%. The 30 Des articles print S-INVEST as "34,671", which looks garbled, so don't use it. | Liputan6 8359271 ; Bisnis 20261223 |
| 9 | Z4 visual | Counter 20,34 → 35,78 juta | **FIX** | The end-2025 base is 20.347.147, which rounds to **20,35 juta**. | Liputan6 8359271 |
| 10 | n1, caption | Bursa buka lagi Senin 4 Jan; last trading day Rabu 30 Des | OK | CNBC: last session Rabu 30 Des; closed 31 Des and 1 Jan; reopens **Senin 4 Januari 2027**. Also closed Selasa 5 Jan for Isra Mikraj, which is worth knowing but not required. | https://www.cnbcindonesia.com/market/20261229212404-17-798239/hari-ini-perdagangan-saham-terakhir-2026-cek-jadwal-buka-lagi |
| 11 | disc, captions | Disclaimer | OK | "Bukan ajakan jual/beli saham" is on screen, spoken, and in IG/YT/TikTok and the pinned comment. | — |
| 12 | neutrality | OJK attribution, no advice in the CTA | OK | "Kata OJK" is attributed. The CTA asks why, not whether to buy. | — |

## FIX replacements

**FIX 1 (b6 text + say; also the caption bullet is fine as "di 2026")**
- text: `Kata OJK, 32 kasus manipulasi pasar selesai diperiksa sepanjang 2026.`
- say: `Kata, O Je Ka, tiga puluh dua kasus manipulasi pasar selesai diperiksa sepanjang dua ribu dua puluh enam.`

**FIX 2 (KSEI headline number: update to the 30 Des release, keep the 21 Des breakdown and date it)**
- p1 text: `Naik. 77 persen.` · say: `Naik. Tujuh puluh tujuh persen.`
- p2 text: `Data KSEI, 30 Desember: 35,93 juta investor pasar modal.` · say: `Data, Ka Es E I, tiga puluh Desember: tiga puluh lima koma sembilan tiga juta investor pasar modal.` (Drop "bertambah 15,43 juta": that number is from 21 Des, and no added-count was published for 30 Des.)
- t2 text: `Tapi yang punya saham dan efek lainnya, cuma 10,58 juta.` · say: `Tapi yang punya saham dan efek lainnya, cuma sepuluh koma lima delapan juta.` (The 30 Des release gives no growth %, so drop "naiknya 23 persen", or keep it only as "per 21 Desember naik 23 persen".)
- t3 text: `Pintu masuk terbesarnya reksa dana: per 21 Desember, 34,48 juta, naik 80 persen.` · say: `Pintu masuk terbesarnya reksa dana: per dua puluh satu Desember, tiga puluh empat koma empat delapan juta, naik delapan puluh persen.`
- Reveal stamp "+76%" → "+77%". Z5 bars: 35,93 / 34,48 (per 21 Des) / 10,58 juta. Chip "KSEI, 30 Des (reksa dana per 21 Des)".
- Caption bullet (IG/YT/TikTok): `• Jawabannya: investor pasar modal NAIK 77%, jadi 35,93 juta (KSEI, 30 Des). Tapi yang punya saham dan efek lainnya cuma 10,58 juta. Pintu masuk terbesar: reksa dana, 34,48 juta per 21 Des (+80%).`
- Add source: Bisnis (30/12), KSEI: investor pasar modal 35,93 juta, +77%: https://market.bisnis.com/read/20261230/7/2033052/investor-pasar-modal-tembus-3592-juta-melejit-77-di-2026
- Alternative if the coordinator keeps the 21 Des set for consistency: it is accurate as dated. It must keep "per 21 Desember" on screen and in the caption, and it knowingly leaves the newer +77% out.

**FIX 3 (Z4 visual counter)**
- `20,34 → 35,78 juta` → `20,35 → 35,93 juta` (or `20,35 → 35,78 juta` if FIX 2's alternative is used).

## Notes (no change needed)
- b3: the sectors are dated "per 23 Desember", which is accurate. The 30 Des close has tech at -61,72%, so it is optional to switch to "per 30 Des: teknologi -61,72" (Bareksa amp; energy for 30 Des was not confirmed).
