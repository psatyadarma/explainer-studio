VERDICT: FIX (2 issues)

Checked 7 Des 2026, 01:15 UTC (08:15 WIB). MODE=full.

| Claim | Verdict | What the source actually says | Source |
|---|---|---|---|
| Sab 5 Des BTC ~US$44.000, -12% 24 jam (CoinMarketCap) | OK | "kisaran US$44.000 pada perdagangan Sabtu (5/12/2026)", "turun sekitar 12% dalam 24 jam", data CoinMarketCap | https://finance.detik.com/fintech/d-8785356/harga-bitcoin-anjlok-ini-biang-keroknya |
| Sempat ~US$41.000 | OK | detik: "sempat menyentuh level US$41.000"; FinanceFeeds: low US$40.833 Binance 5 Des 13:09 UTC; Investing: low 41.050,8 | detik; https://financefeeds.com/bitcoin-price-43728-sunday-down-26-percent-week-quantum-fears-bull-50000-bear-40833/ |
| Sepekan ~-25% | OK | detik ~25%; CoinGecko 7 hari -26,6% (6 Des) | detik; FinanceFeeds |
| Chart points 3–6 Des (58.890 / 52.886 / 45.365 / 43.042) | OK | Match CoinGecko 00:00 UTC via FinanceFeeds | FinanceFeeds |
| NSA minta sistem keamanan nasional segera pindah ke kriptografi pasca-kuantum (2–3 Des) | OK | NSA told "owners, operators and vendors of national security systems" to "immediately accelerate" the transition. The Block dates it Wed 2 Des; CSO 3 Des, so "2–3 Des" is fine | https://theblock.co/news/ecosystems/2026-12-02-nsa-urges-faster-post-quantum-shift-as-crypto-weighs-anthropics-lattice-research-449534 ; https://www.csoonline.com/article/4256210/nsa-urges-immediate-post-quantum-shift-after-ai-labs-report-cryptography-breakthroughs.html |
| CoinShares: aksi jual Kamis kebanyakan dipicu kekhawatiran kuantum | OK | Liputan6 (3 Des, Kamis): Butterfill (head of research CoinShares) "aksi jual hari ini sebagian besar dipicu oleh kekhawatiran seputar keamanan kriptografi", "dikutip dari CNBC", in context of NSA quantum call. CNBC original not found by search; corroborated by CryptoDaily headline "CoinShares' James Butterfill Says Quantum Fears Drove Bitcoin's Plunge Toward $51K" (3 Des). Two outlets: acceptable | https://www.liputan6.com/bisnis/read/8347959/harga-bitcoin-anjlok-1452-ini-pemicunya ; https://cryptodaily.co.uk/2026/12/coinshares-james-butterfill-says-quantum-fears-drove-bitcoins-plunge-toward-51k |
| Pernyataan bersama ONCD, NSA, CISA: belum ancaman langsung dan meluas | OK | CSO: joint statement by ONCD, NSA and CISA, issued same day, says recent advances "do not present an immediate and widespread threat to that cryptography" while urging action now. Spoken "Kata pemerintah AS" is a fair summary; caption names all three | CSO Online |
| Serangan kuantum praktis ke Bitcoin belum terbukti | OK | FinanceFeeds FAQ: "No such attack has been demonstrated"; QCP via Liputan6: "Belum ada bukti publik ... enkripsi itu telah berhasil dibobol" | FinanceFeeds; Liputan6 |
| Shor / kunci publik terlihat = rawan; contoh dompet lama, alamat dipakai ulang | OK | Glassnode: exposed = "public key needed to spend a coin is already visible on-chain"; structural incl. early P2PK, P2MS, Taproot. "misalnya" keeps it non-exhaustive | https://research.glassnode.com/measuring-bitcoins-quantum-exposed-supply/ |
| Likuidasi US$987 juta / 24 jam (US$678 juta long), CoinGlass | OK (single outlet) | detik: "total likuidasi mencapai US$987 juta dalam 24 jam", "US$678 juta berasal dari posisi long", data CoinGlass | detik |
| Pengembang Bitcoin targetkan draf tanda tangan tahan kuantum akhir Januari 2027 | OK, FIX the sourcing | Confirmed: nine developers (incl. Pieter Wuille, Matt Corallo, Murch, Tim Ruffing) published a joint statement 3 Des 2026 on Delving Bitcoin pledging to "draft concrete proposals by the end of January 2027" (signature scheme, Script integration, at least one new output type). They signed as individuals, not for Bitcoin Core. Drafts only, no activation date. detik states it only as unattributed narration; The Block has only a teaser headline | https://www.bankless.com/read/news/nine-bitcoin-developers-make-post-quantum-signatures-their-top-priority ; https://www.altcoinbuzz.io/bitcoin-s-quantum-deadline-is-january-2027-for-draft-text-only |
| Glassnode: ~30% (6,04 juta BTC, 30,2%); 4,12 juta operasional, 1,92 juta struktural; ~2/3 operasional | OK numbers, FIX the date label | Figures match exactly (4,12/6,04 = 68%). The research is **published 20 May 2026**; the article does not state a data snapshot date. So "data Mei 2026" overstates; "riset Mei 2026" is accurate | Glassnode |
| Sen 7 Des 02.14 WIB ~US$46.564 (+~8%), on screen "sekitar 46.500" | OK | Investing: "melonjak 8% ke $46.564,2 pada pukul 02:14 WIB". Latest found: BigGo/CoinMarketCap US$46.249 (+8,51%) at 08:20 on 7 Des; Pluang +7,58% at 03:31 WIB. Within 1% of 46.5k, so no change to l12 (direct API check was blocked by the proxy; re-check before render as planned) | https://id.investing.com/news/cryptocurrency-news/bitcoin-naik-ke-46500-setelah-kekhawatiran-enkripsi-picu-crash-kripto-3146344 ; https://finance.biggo.com/news/77b68153-eedc-460b-bb1e-b335bb3f2839 |
| Disclaimer "Bukan ajakan jual/beli" | OK | On screen (l14), spoken, and in every caption | — |
| Captions vs script | OK | Consistent; every on-screen number is spoken | — |

## FIX 1: Glassnode date label
The research was published in May 2026, but no data snapshot date is given.
- l13 text: `Berapa yang kuncinya sudah kelihatan? Riset Glassnode, Mei: sekitar 30% dari semua Bitcoin.`
- l13 say: `Berapa yang kuncinya sudah kelihatan? Riset Glassnode, Mei: sekitar. Tiga puluh. Persen. Dari semua Bitcoin.`
- Visual zone 8 label: `Glassnode, riset Mei 2026`
- Captions (IG/YT/TikTok): replace `menurut Glassnode (data Mei 2026)` with `menurut riset Glassnode (Mei 2026)`

## FIX 2: Source the January 2027 target properly
detik states it without attribution. Name the source in the caption and pin a primary-adjacent link.
- Captions: replace `Pengembang Bitcoin menargetkan draf tanda tangan tahan kuantum akhir Januari 2027 (detikFinance).` with `Sembilan pengembang Bitcoin (secara pribadi, termasuk Pieter Wuille) menargetkan draf proposal tanda tangan tahan kuantum akhir Januari 2027 (pernyataan bersama 3/12).`
- Pinned comment: add `9) Bankless, Des 2026 (pernyataan 9 pengembang Bitcoin, 3 Des: draf proposal tanda tangan pasca-kuantum akhir Jan 2027): https://www.bankless.com/read/news/nine-bitcoin-developers-make-post-quantum-signatures-their-top-priority`
- l11 may stay as written (optional: `Sembilan pengembang Bitcoin targetkan draf ...`).
