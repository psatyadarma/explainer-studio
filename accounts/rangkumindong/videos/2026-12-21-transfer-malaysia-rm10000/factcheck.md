VERDICT: FIX (3 issues)

MODE=full · RUN_DATE 2026-12-21 · checked script.json, draft.md, post.json, claims.json

| Claim (lines) | Verdict | What the source actually says | Source |
|---|---|---|---|
| RM10.000 per transaksi (h1, p1, captions) | OK | RM10,000 per transaction on DuitNow Transfer, DuitNow QR, SAN instant transfer | https://finance.detik.com/moneter/d-8806220/bank-di-malaysia-batasi-transaksi-nasabah-ada-apa ; https://www.businesstoday.com.my/2026/12/19/paynet-to-temporarily-limit-duitnow-and-qr-transfers-to-rm10000-with-immediate-effect/ |
| "Bank di Malaysia" = all banks (writer doubt) | OK | detik: "semua bank dan lembaga keuangan"; The Star 20/12: all customers across all banks and FIs; cj.my: "applies at every bank". ANTARA's "sejumlah bank" is looser wording, outweighed. "Bank di Malaysia" (no "semua") is safe. | https://www.thestar.com.my/news/nation/2026/12/20/ceiling-per-transaction-meant-to-protect-customers-say-banks ; https://cj.my/164211/rm10000-limit-on-duitnow-transfers-and-qr-now-applies-at-all-banks |
| Joint statement ABM/AIBIM/ADFIM/PayNet, Sat 19 Des; chip "berlaku sejak 19 Des 2026"; "akhir pekan lalu" (b1) | OK | ANTARA: "Sabtu (19/12)"; Business Today dated 19/12; The Star 20/12: "took effect yesterday". detik's "Minggu (20/12)" is its quote date. | https://www.antaranews.com/berita/5929448/ancaman-keamanan-siber-meningkat-bank-di-malaysia-batasi-transaksi |
| Services + all retail and corporate customers (b2, b3) | OK | All sources agree. BI-FAST/QRIS analogy marked "analogi" on screen, fine. | detik, ANTARA |
| MKN "naikin status ancaman siber" sederhana → waspada (b4, b5, caption) | FIX | NSC announced 18 Des (after a special meeting chaired by PM Anwar) that the level goes Moderate → Caution (Waspada) **effective 24 Des**. As of 21 Des it has been announced but is not yet in force; "naikin"/"menaikkan" reads as already done. | https://www.thestar.com.my/news/nation/2026/12/18/national-cyber-threat-level-raised-to-039caution039-effective-dec-24 ; https://thesun.my/news/malaysia-news/people-issues/why-malaysias-banks-just-threw-up-a-rm10000-speed-bump-and-should-you-worry/ |
| "Pernyataan resminya nggak nyebut ada serangan" (t1, caption) | FIX | True of the banks/PayNet joint statement (detik, ANTARA, Business Today: no incident). But the NSC/PM announcement on 18 Des **did** mention recent cyberattacks against Malaysia (Ukraine detected among the bases) and did not rule out government data leaks. "Pernyataan resmi" with no subject could be read as the government statement, which makes it wrong. | The Star 18/12 (above); Business Today 19/12 |
| "Langkah pencegahan"; IBG/RENTAS (t2) | OK | detik: "langkah pencegahan untuk menjaga keselamatan dan keamanan nasabah"; IBG and RENTAS named in all sources. The Star 21/12 adds that several transfers of RM10k each are allowed within the bank's daily limit (optional extra). | https://www.thestar.com.my/news/nation/2026/12/21/customers-money-safe-despite-temporary-transaction-limit-say-banking-associations |
| No end date, until further notice; still in force today (t3) | OK | detik/ANTARA/BT: until further notice, reviewed periodically. The Star, Mon 21 Dec 10:34 MYT: banking associations clarify the limit; it is still temporary and in force, with no lifting reported. Re-check before the 19:00 WITA post. | The Star 21/12 (above) |
| ≈Rp44 juta (p2, cta, captions) | OK | ANTARA: "sekitar 2.390 dolar AS atau sekitar Rp44 juta"; detik uses Rp4.400/RM. Kontan (4 Dec): USD/IDR 18.410 and USD/MYR 4,174, so about Rp4.411/RM, giving Rp44,1 juta. Keep "sekitar". | https://investasi.kontan.co.id/news/ringgit-malaysia-jadi-mata-uang-paling-tertekan-di-asia-rupiah-melemah-ke-rp-18410 |
| BI-FAST max Rp250 juta per transaksi; "hampir enam kali lipat" (p3) | OK, source FIX | BI's FAQ Q30: "Batas nominal transaksi BI-FAST untuk semua layanan maksimal Rp250.000.000,- per transaksi"; banks may set lower limits. 250/44 = 5,7, so "hampir enam" is right. Cite BI rather than the OCBC/Bisnis pair. | https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/infrastruktur/Documents/FAQ_BI-FAST.pdf |
| Captions vs script | OK | Match, apart from the FIX items below, which must change in both places. | post.json |

## FIX wording

**1. b4/b5 (MKN effective 24 Des)** ✅ applied 21 Dec (writer)
- b4 text/say: "Pemicunya? Dewan Keamanan Nasional Malaysia umumkan status ancaman siber dinaikkan."
- b5 text: "Dari “sederhana”, jadi “waspada”, mulai 24 Desember." / say: "Dari sederhana, jadi waspada, mulai dua puluh empat Desember."
- Gauge visual: add the label "mulai 24 Des".
- Caption bullet 2 (IG/YT/TikTok): "Pemicunya: Dewan Keamanan Nasional (MKN) Malaysia mengumumkan status ancaman siber nasional naik dari “sederhana” ke “waspada”, berlaku mulai 24 Desember."

**2. t1 (whose statement)** ✅ applied 21 Dec (writer)
- t1 text/say: "Tapi perhatikan kata-katanya: ancaman. Pernyataan bersama bank nggak nyebut ada serangan ke bank."
- Quote card visual: "pernyataan bersama bank tidak menyebut serangan".
- Caption: "Pernyataan bersama bank tidak menyebut ada serangan ke bank; bank menyebutnya langkah pencegahan."

**3. Sources (pinned comment + YT description)** ✅ applied 21 Dec (writer)
- Replace items 3 and 4 with: "3. Bank Indonesia, FAQ BI-FAST (batas maksimal Rp250 juta per transaksi): https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/infrastruktur/Documents/FAQ_BI-FAST.pdf"
- Add: "4. The Star (18/12), MKN naikkan tahap ancaman siber ke 'waspada' mulai 24 Des: https://www.thestar.com.my/news/nation/2026/12/18/national-cyber-threat-level-raised-to-039caution039-effective-dec-24"
