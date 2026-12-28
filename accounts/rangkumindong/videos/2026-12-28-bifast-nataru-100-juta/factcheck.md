VERDICT: FIX (2 issues)

Checked 28 Des 2026 against Bisnis.com (stored copy 27 Des 14:44 UTC), CNBC Indonesia (27 Des 22:10 UTC), detikFinance (28 Des 02:00 UTC). MODE=full.

| Claim | Verdict | What the source says | Source |
|---|---|---|---|
| b1: several named banks temporarily lowered digital transfer limits over Nataru | OK | All three list per-bank cuts for the Nataru period; each bank is named, never "semua bank" | Bisnis, CNBC, detik |
| b2: 24 Des, BI asked the payment industry to strengthen anticipatory steps | OK | Ramdan Denny Prakoso, Kepala Departemen Komunikasi BI, statement Kamis 24/12/2026: "meminta industri untuk memperkuat langkah antisipatif" | CNBC, detik |
| b3: BI recommended limiting transaction limits/times when risk rises | OK | Restrict amounts and times where risk escalates or doesn't match the user's profile | CNBC, detik |
| b4 / caption: temporary, limits return to normal after the period | OK, but source label wrong (FIX 2) | detik: "Setelah periode pembatasan, limit transaksi akan kembali normal secara otomatis." Bisnis says so only for Bank Saqu; for the other banks it gives end dates only | detik (Bisnis only partly) |
| BTN cites authorities/regulators | OK | CNBC: security and comfort over Natal 2026 / Tahun Baru 2027, in line with authority and regulator directives | CNBC |
| b5: BCA 25 Des-5 Jan | OK | Same in both | Bisnis, detik |
| b5: BNI 24 Des-5 Jan | OK | Same in all three | Bisnis, CNBC, detik |
| b6: Mandiri 24-27 Des + 1-3 Jan | OK | Same in all three | Bisnis, CNBC, detik |
| b6: BTN 25-27 Des + 1-3 Jan | OK | Bisnis and CNBC both give 25-27 Des 2026 and 1-3 Jan 2027. detik gives no dates. "Sampai 27 Desember" holds for both banks, and the on-screen bars (Mandiri from 24, BTN from 25) are correct | Bisnis, CNBC |
| t2: BCA, BI-FAST per transaction | OK, wording (FIX 1) | Rp250 jt -> Rp100 jt per transaction. BCA also cut the myBCA/KlikBCA daily total (Rp500 jt -> Rp250 jt) and other-bank transfers (Rp300 jt -> Rp150 jt) | Bisnis, detik |
| t2: BNI, BI-FAST per transaction + daily | OK, wording (FIX 1) | Rp250 jt -> Rp100 jt on both. BNI also cut the RTOL daily limit (Rp200 jt -> Rp100 jt) | Bisnis, CNBC, detik |
| t3: Mandiri, daily online transfer; per transaction stays Rp50 jt | OK | Rp250 jt -> Rp100 jt daily; Rp50 jt per transaction unchanged | Bisnis, CNBC, detik |
| t3: BTN, BI-FAST daily | OK, wording (FIX 1) | Rp250 jt -> Rp100 jt daily; per transaction stays Rp100 jt. BTN also cut RTOL, SKN/LLG, RTGS and intra-BTN limits | Bisnis, CNBC, detik |
| p1: at these four banks, Rp250 jt -> Rp100 jt | OK | Matches each bank's stated limit type | Bisnis, CNBC, detik |
| Caption: myBCA daily Rp500 jt -> Rp250 jt | OK | Regular customers; Solitaire/Prioritas Rp1 M -> Rp500 jt | Bisnis, detik |
| p2: BSI (BYOND), BI-FAST Rp100 jt -> Rp50 jt, no dates | OK | Per transaction and daily Rp100 jt -> Rp50 jt. Neither Bisnis nor detik gives dates; CNBC doesn't cover BSI. The script and the "tanggal tidak disebut" chip are correct | Bisnis, detik |
| n1: schedule outside the period, or use other channels | OK (one source) | detik: "di luar masa penyesuaian", "kanal alternatif yang tersedia"; no channels named | detik |
| Market disclaimer | n/a | Not a stock or market topic | - |

URLs:
- Bisnis: https://finansial.bisnis.com/read/20261227/90/2032332/cek-limit-transaksi-digital-bca-bank-mandiri-cs-selama-nataru-2026-2027
- CNBC: https://www.cnbcindonesia.com/market/20261227070402-17-797456/bank-bank-batasi-transaksi-di-libur-nataru-ternyata-ini-alasannya
- detik: https://finance.detik.com/moneter/d-8814831/alasan-bank-batasi-transaksi-selama-libur-nataru

## FIX 1: t1 implies each bank cut only one limit ✅ applied 28 Dec (writer)
At BCA, BNI and BTN other limits were cut too (myBCA daily, RTOL, SKN and others), so "yang dipotong nggak sama" overstates it. Replace t1 with:
> "Tapi ini yang sering kelewat: batas yang kita bahas ini beda jenisnya di tiap bank. Ada yang per transaksi, ada yang per hari."

This keeps the number held back until p1. It doesn't claim that each bank cut only one limit, and BNI's per-transaction + daily cut fits "ada yang… ada yang…". t2 and t3 can stay as they are.

## FIX 2: Wrong description of the Bisnis source (pinned comment, YouTube description, draft Sources, claims.json) ✅ applied 28 Dec (writer)
Bisnis does not say that limits return to normal in general; only Bank Saqu says so there. The general statement comes from detik. In source 1, replace "(BCA, BNI, Mandiri, BTN, BSI, CIMB Niaga, dll.; limit kembali normal setelah periode)" with:
> "(BCA, BNI, Mandiri, BTN, BSI, CIMB Niaga, dll.)"

and in source 3, replace "(daftar 10 bank; pernyataan BI, Ramdan Denny Prakoso)" with:
> "(daftar 10 bank; pernyataan BI, Ramdan Denny Prakoso; limit kembali normal setelah periode)"
