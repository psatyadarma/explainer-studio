VERDICT: FIX (3 issues)

Checked 18 Des 2026 (MODE=full). Status still: no official decision (Okezone 18 Des, Radar Solo 18 Des).

| Claim | Verdict | What the source says | Source |
|---|---|---|---|
| h2/l1: belum diputuskan; Reuters Selasa 15 Des: pemerintah menimbang, Jan 2027 | OK (wording nit) | "berpotensi mulai berlaku pada Januari 2027"; CNA 15 Des 2026 (Tue); Reuters/Bol News dated 15 Dec "could take effect in January 2027" | https://www.cna.id/indonesia/harga-bbm-pertalite-biosolar-naik-2027-54306 ; https://bolnews.com/business/indonesia-weighs-30-fuel-price-hike-despite-political-risks |
| l2: 3 sumber, subsidi dipangkas Rp2.000/l | OK | "pengurangan subsidi dan kompensasi harga sebesar Rp2.000 per liter" (Reuters: "cut subsidies ... by 2,000 rupiah per liter"). Two outlets, same Reuters report | CNA; Bol News (Reuters) |
| l3: Pertalite ~20%, Biosolar ~30% | OK | "Pertalite akan naik sebesar 20 persen, sedangkan Biosolar meningkat sekitar 30 persen". Math: 2.000/10.000 = 20%; 2.000/6.800 = 29,4% | CNA; Bol News |
| l4/l5: Rp10.000 ~separuh, Rp6.800 < sepertiga harga keekonomian (Kemenkeu, harga Okt 2026) | OK | Verbatim in CNA; Reuters "roughly half" / "less than a third" | CNA; Bol News |
| Current prices Pertalite Rp10.000, Biosolar Rp6.800 | OK | "Saat ini harga Pertalite dipatok Rp10.000 per liter dan Biosolar subsidi Rp6.800 per liter" (18 Des) | https://economy.okezone.com/read/2026/12/18/320/3260597/harga-bbm-subsidi-2027-masyarakat-mampu-beli-jika-naik-jadi-rp14-600-per-liter |
| l6: "Respons pemerintah? Menko Airlangga ... 'Belum.'" | FIX | Quote is correct ("Belum." / "Belum ada exercise"), but it was said Thu 10 Des, five days BEFORE the Reuters report; framing it as a "respons" to the report is misleading | https://www.viva.co.id/bisnis/1949827-airlangga-tak-ada-kenaikan-pertalite-tahun-2027 |
| l7: Bakom: belum ada diskusi | OK | "Belum ada, belum ada diskusi kita..." 15 Des (speaker unnamed in video, correct) | https://www.detik.com/sumut/berita/d-8799914/pernyataan-bakom-soal-kabar-bbm-subsidi-naik-30-tahun-depan |
| l8: Pertamina ikut keputusan pemerintah | OK | "Kami akan mengikuti apa pun keputusan pemerintah." Mars Ega, 15 Des | https://investortrust.id/national/125775/harga-bbm-subsidi-1-januari-2027-belum-diputuskan-pertamina-tunggu-arahan-pemerintah |
| l9: menurut sumber Reuters, keputusan akhir di tangan Prabowo | OK | "Salah satu sumber menyebut keputusan akhir ... berada di tangan presiden"; sikap Prabowo belum diketahui | CNA; Bol News |
| l11: "Solar itu minumnya truk dan bus" | FIX (minor) | Not in any source (sources only: Biosolar = 94% of diesel sales). Generally true that trucks/buses run on diesel, but "Solar itu minumnya truk dan bus" reads as exclusive/all; hedge it | General knowledge; CNA |
| l12: ekonom: BBM +10% -> inflasi 2027 +min 0,48 poin | FIX | CNA: "Sejumlah ekonom memperkirakan ... dapat meningkatkan tingkat inflasi pada 2027 sedikitnya 0,48 poin". Script drops "dapat" (states it as certain) and doesn't attribute to Reuters. Single source: not found in Reuters English syndications or other Indonesian outlets (UNVERIFIED beyond CNA) | CNA |
| l13–l16 arithmetic | OK | 30 x 2.000 = 60.000; 60.000 x 12 = 720.000; 100 x 2.000 = 200.000. Labelled "misalnya" | - |
| Captions vs script | OK | Captions already say "bisa nambah minimal 0,48 poin"; consistent otherwise | post.json |
| Market disclaimer | OK (n/a) | Not a stock/FX topic | - |

## FIXes (exact replacement wording)

1. **l6** text: `Respons pemerintah? Menko Airlangga, 10 Desember, ditanya soal 2027: "Belum."`
   say: `Respons pemerintah? Menko Airlangga, sepuluh Desember, ditanya soal dua ribu dua puluh tujuh: Belum.`
   (Visual name-tag: add "10 Des".)

2. **l12** text: `Ekonom yang dikutip Reuters: tiap BBM naik 10%, inflasi 2027 bisa nambah minimal 0,48 poin.`
   say: `Ekonom yang dikutip Roiters: tiap, Be Be Em naik sepuluh persen, inflasi dua ribu dua puluh tujuh bisa nambah minimal nol koma empat delapan poin.`

3. **l11** text: `Solar itu bahan bakar banyak truk dan bus. Ongkos angkut naik, harga barang bisa ikut.`
   say: same as text.

Optional nit (not counted): l1 "mulai Januari 2027" -> "mungkin mulai Januari 2027" to match source ("berpotensi") and captions.
