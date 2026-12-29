VERDICT: FIX (3 issues)

Checked Tue 29 Dec 2026, 13:12 WIB (MODE=full). Blocked fetches (permission not answered): Bisnis BI-Rate pieces (20261216/9/2030066, 2030137), Kontan 17 Des investasi URL, detikFinance d-8771879, Investortrust 123753. Alternatives used where listed.

| # | Claim (line) | Verdict | What the source actually says | Source |
|---|---|---|---|---|
| 1 | b1/h1/chip: 28 Des close Rp18.457, "terlemah sepanjang masa" per Kontan | OK | Kontan 15:07 WIB: Rp18.457, -37 pts / -0,20% vs Rp18.420 (last week's close), "level terlemah sepanjang masa". Kontan article does not name Bloomberg (claims.json says "Bloomberg data per Kontan"; script only says Kontan, fine). Okezone same Rp18.457. | https://investasi.kontan.co.id/news/rupiah-spot-ditutup-di-rp-18457-per-dolar-as-senin-2812-terlemah-sepanjang-masa ; https://economy.okezone.com/read/2026/12/28/320/3262455/rupiah-ditutup-melemah-ke-level-rp18-457-per-dolar-as |
| 2 | b2: Selasa pagi dibuka Rp18.475 (Kontan) | **FIX** | Kontan's own spot-desk article: "dibuka melemah" Rp18.480 at 09:08 WIB (-0,12%). Rp18.475 appears only in Kontan's bank-rate roundup (11:24 WIB), and equals BCA's e-rate *buy* rate that same article quotes, so likely a mix-up. Other outlets: CNN Rp18.481, iNews Rp18.480, Suara Rp18.483, Antara/Media Indonesia Rp18.478 (09:18). Consensus ≈Rp18.480. | https://investasi.kontan.co.id/news/rupiah-spot-melemah-012-ke-rp-18480-per-dolar-as-pada-selasa-2912-pagi ; https://finansial.kontan.co.id/news/dekati-level-rp18500-intip-kurs-dolar-as-rupiah-di-4-bank-besar-selasa-2912 ; https://mediaindonesia.com/ekonomi/972264/rupiah-melemah-ke-rp18478-per-dolar-as-hari-ini-29-desember-2026 |
| 3 | b3/b4: Prabowo, Jayapura (peresmian RSUP Jayapura), Senin 28 Des: "Kelemahan kita masih ada satu, mata uang. Tapi itu sebentar lagi akan rebound. Saya yakin itu." | OK | CNN verbatim: "Kelemahan kita masih ada satu, mata uang, tapi itu sebentar lagi akan rebound. Saya yakin itu." Kontan has "sebentar lagi ya akan rebound". Note: script turns the comma into ". Tapi" inside quote marks; optional: keep the comma ("…mata uang, tapi itu…") on the quote card. | https://www.cnnindonesia.com/ekonomi/20261228161510-532-1443711/prabowo-rupiah-sebentar-lagi-akan-rebound-saya-yakin ; https://nasional.kontan.co.id/news/rupiah-terus-melemah-prabowo-yakin-segera-rebound |
| 4 | b5: reason, kebocoran yang begitu banyak sudah ditutup | OK | Both: "kebocoran yang begitu banyak sekarang sudah kita tutup" (via transformation strategies). Attributed paraphrase, not in quote marks, fine. CNN also has PNBP tambang Rp170 T vs Rp133 T, rightly left out (single source). | same as #3 |
| 5 | n1: Presiden tidak menyebut kapan | OK | Only "sebentar lagi"; "dalam waktu dekat" is Kontan's narration. | same as #3 |
| 6 | b6: 16 Des BI naikkan bunga acuan jadi 6,25% | OK | detikFinance: 6% → 6,25%, +25 bp, RDG 15-16 Des 2026. Kontan, Katadata, BI press release also listed in search (Bisnis URL blocked). | https://finance.detik.com/moneter/d-8800655/bi-rate-naik-lagi-jadi-6-25 |
| 7 | b7: eksportir SDA boleh tukar dolar hasil ekspor di rekening khusus ke rupiah sampai 100%, sebelumnya maks. 50% (PP 44/2026) | OK | Bisnis: PP 44/2026 (4th amendment PP 36/2023, effective 1 Des 2026); cap raised from 50% (PP 2/2026) to 100% of funds in Rekening Khusus DHE SDA; related sanctions revoked. CNBC confirms 100%, PP 44/2026. | https://ekonomi.bisnis.com/read/20261228/9/2032457/pemerintah-hapus-batas-konversi-dhe-sda-sanksi-eksportir-ikut-dicabut ; https://www.cnbcindonesia.com/news/20261228114838-8-797684/aturan-baru-terbit-eksportir-kini-bisa-tukar-100-dhe-sda-ke-rupiah |
| 8 | t2: "Akhir Desember tahun lalu, satu dolar Rp16.771" | **FIX** | Rp16.771 is the 30 Des 2025 close (Bisnis, Antara). But 31 Des 2025 also traded: Antara, close Rp16.680 (+91 pts). A viewer hears "akhir Desember" as the year-end close, which was Rp16.680. Number is right, the label is misleading. | https://market.bisnis.com/read/20251230/93/1940507/rupiah-ditutup-perkasa-naik-ke-rp16771-saat-dolar-as-terkoreksi ; https://jogja.antaranews.com/berita/791803/rupiah-selasa-sore-ditutup-menguat-17-poin-ke-level-rp16771 ; https://jogja.antaranews.com/berita/792181/rupiah-ditutup-menguat-91-poin-pada-rabu-sore |
| 9 | p1: 100 dolar ≈Rp169 ribu lebih mahal, dolar naik ≈10% | OK (given #8 fix A) | 1.845.700 - 1.677.100 = 168.600; 18.457/16.771 = +10,05%. Math correct. If fix #8 option B is used instead, numbers change (see below). | computed |
| 10 | p2: paling kerasa buat yang bayar pakai dolar (kuliah, belanja luar negeri, liburan) | OK | General mechanism, no number. | n/a |
| 11 | Chart 4 Jun 2026 Rp18.049 (first close above Rp18.000) | OK | Bisnis: close Rp18.049, -82 pts/-0,46%, "terlemah sepanjang masa". Kontan: Rp18.049, prev close Rp17.967, weakest close in history. Prev close below 18.000 and all-time low, so first close above Rp18.000 holds. | https://market.bisnis.com/read/20260604/93/1978431/rupiah-ditutup-terjun-ke-rp18049-per-dolar-as-kamis-46 ; https://investasi.kontan.co.id/news/rupiah-spot-ditutup-melemah-045-ke-rp-18049-per-dolar-as-pada-kamis-46 |
| 12 | Chart 8 Jun 2026 Rp18.170 (Bisnis) | **FIX (minor)** | Bisnis: Rp18.170, -0,75% (no record wording). Kontan: Rp18.188, -0,84% vs Rp18.036, "rekor penutupan terendah sepanjang masa". Value correct as labelled, but every other point (4 Jun, 26 Nov, 17 Des, 28 Des) is available from Kontan, and the "REKOR" stamp is Kontan's. Use one vendor on the staircase. | https://market.bisnis.com/read/20260608/93/1979297/rupiah-kian-tertekan-ditutup-melemah-sentuh-rp18170-per-dolar-as ; https://investasi.kontan.co.id/news/rupiah-ditutup-anjlok-ke-rp-18188-per-dolar-as-hari-ini-86-rekor-terburuk-lagi |
| 13 | Chart 26 Nov 2026 close Rp18.364 | OK | Kontan: Rp18.364, -0,17% vs 18.332, intraday Rp18.403 at 12:53 WIB, "terburuk lagi". (Bisnis had Rp18.362; detik/Investortrust URLs blocked.) Label Kontan. | https://investasi.kontan.co.id/news/rupiah-ditutup-melemah-ke-rp-18364-per-dolar-as-hari-ini-2611-terburuk-lagi |
| 14 | Chart 17 Des 2026 Rp18.448 (Kontan) | OK | Kontan Pusat Data: spot close Rp18.448, -44 pts/-0,24%, "penutupan terburuk rupiah sepanjang sejarah"; JISDOR also Rp18.448. Bisnis also Rp18.448. | https://pusatdata.kontan.co.id/news/kurs-rupiah-terpuruk-lagi-ke-titik-terburuk-sepanjang-sejarah-kamis-1712 ; https://market.bisnis.com/read/20261217/93/2030451/rupiah-ditutup-melemah-ke-rp18448-tertekan-harga-minyak-global |
| 15 | Storyline "rekor" rule | OK | 28 Des Rp18.457 is weaker than 8 Jun (18.170/18.188) and all later closes found (17 Des 18.448, 22 Des Bisnis 18.446). | as above |
| 16 | Disclaimer | OK | "Bukan ajakan jual/beli valas atau saham" in captions and on screen from b1. | draft.md |
| 17 | Captions vs script | FIX (follows #2, #8) | Caption/pinned comment repeat Rp18.475 (Kontan) and "Akhir Desember 2025 (30/12)". | post.json |
| 18 | Sensitivity | OK | President quoted in his own words and attributed; no prediction; no cause claimed; n1 neutral; CTA open. | — |

## 29 Dec close (asked by coordinator)
Not out at check time (13:12 WIB; close ~15:00 WIB). Latest: Kontan, Rp18.486 at 12:02 WIB (-0,16%), and Kontan already writes the rupiah "terus mencatat rekor terlemah baru" (intraday). If the close is weaker than Rp18.457, it would be a new record close under the storyline rule; re-check Kontan/Bisnis after 15:00 WIB before render and add only if they call the close a record.
https://investasi.kontan.co.id/news/makin-loyo-rupiah-spot-melemah-016-ke-rp-18486-per-dolar-as-selasa-2912-siang

## Replacement wording

**FIX 1 (b2, open level)**
- text: `Selasa pagi? Dibuka lebih lemah lagi: Rp18.480.`
- say: `Selasa pagi? Dibuka lebih lemah lagi: delapan belas ribu empat ratus delapan puluh.`
- Visual Z1 tag: `Selasa pagi · dibuka Rp18.480`
- Caption/YT/TikTok: `Selasa pagi 29 Desember dibuka lebih lemah, Rp18.480 (Kontan).`
- Pinned source #3 → `Kontan (29/12), rupiah spot dibuka melemah ke Rp18.480: https://investasi.kontan.co.id/news/rupiah-spot-melemah-012-ke-rp-18480-per-dolar-as-pada-selasa-2912-pagi`
- Update script.json `number_note` / `sensitivity_note` (18.475 → 18.480).
- If the 15:00 close is out and Kontan/Bisnis call it a record: `Selasa? Ditutup lebih lemah lagi: RpX. Rekor baru, kata Kontan.`

**FIX 2 (t2, base date)** — option A (recommended; keeps p1 numbers, same-week year-on-year):
- text: `30 Desember tahun lalu, satu dolar Rp16.771.`
- say: `Tiga puluh Desember tahun lalu, satu dolar enam belas ribu tujuh ratus tujuh puluh satu rupiah.`
- Caption: `30 Desember 2025, rupiah ditutup Rp16.771.` (drop "Akhir Desember 2025 (30/12)")

Option B (true year-end close, Antara 31 Des 2025 Rp16.680): t2 `Akhir tahun lalu, 31 Desember, satu dolar Rp16.680.`; p1 `Artinya, beli 100 dolar sekarang sekitar Rp178 ribu lebih mahal. Dolarnya naik hampir 11%.` (177.700; +10,65%); Z4 tags `31 Des 2025 · Rp1.668.000`; swap sources 10-11 for https://jogja.antaranews.com/berita/792181/rupiah-ditutup-menguat-91-poin-pada-rabu-sore (single source; Bisnis 31 Des not checked).

**FIX 3 (minor, chart Z1)** — single vendor (Kontan) for all steps:
`4 Jun Rp18.049 · 8 Jun Rp18.188 · 26 Nov Rp18.364 · 17 Des Rp18.448 · 28 Des Rp18.457`, chart source line "Sumber: Kontan (penutupan spot)". Add the Kontan 8 Jun and 4 Jun URLs from rows 11-12 to claims.json.
