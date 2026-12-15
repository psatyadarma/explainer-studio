VERDICT: FIX (2 issues)

Checked 2026-12-15, MODE=full. Sensitive story: presumption of innocence, attribution and "police protect members" checked.

| Claim | Verdict | What the source actually says | Source |
|---|---|---|---|
| h1 hook "Pria ini siap pecat polisi yang terlibat narkoba. Meski 1.000 orang." | OK | Kapolri, 14 Des: "Siapapun anggota yang terlibat narkoba akan saya pecat meski jumlahnya 1000 orang sekalipun." The hook is a faithful paraphrase. 1.000 is how many he says he would fire, not a count of implicated officers. No source gives a count. "Siap pecat ... meski" keeps it conditional. investortrust's headline uses the same framing ("1.000 Orang sekalipun"). | detik d-8797424; investortrust 125624 |
| h2 "usai bongkar kartel narkoba Samarinda" | OK | Said at the press conference announcing the Samarinda network | detik d-8797424; investortrust 125624 |
| l18 quote "akan saya pecat, meski jumlahnya 1.000 orang sekalipun" | OK | Matches verbatim in 2 outlets | detik d-8797424; https://investortrust.id/national/125624/kapolri-bakal-pecat-polisi-bekingi-kartel-sabu-samarinda-1000-orang-sekalipun |
| l15 "Polri tidak akan melindungi anggotanya yang terlibat narkoba." | OK | Verbatim in detik and investortrust (second outlet found) | same as above |
| l16 tempat khusus + sidang kode etik | OK | Both outlets: "telah ditempatkan di tempat khusus dan akan menjalani sidang kode etik profesi Polri." Script adds "diduga" (good). No count is given and none is shown. | same |
| l17 "Penyidikan masih berkembang; bisa ada anggota lain ditindak" | OK (note) | In detik this is the article's narration, not a direct Kapolri quote. The script does not put it in quotes, so it is acceptable. claims.json wrongly labels it "per Kapolri". | detik d-8797424 |
| l1 14 Des, Kapolri Suyudi Ario Seto, Samarinda network | OK | Senin 14/12/2026, Mabes Polri (Lapangan Bhayangkara) | detik d-8797424; investortrust 125624 |
| l2 Bareskrim, BNN, Bea Cukai | OK | Also includes Kementerian Imipas (omitted in script, which is fine) | detik d-8797424 |
| l4 tersangka M. Faturrahman alias Maboy | OK | detik: "M Faturrahman alias Fatur alias Maboy". RCTI+: "Muhammad Faturahman alias ... Bad Boy" | detik d-8797984; RCTI+ 5536163 |
| l5/l6 2016 parking attendant, 2022 took over his brother's network (per Kapolri) | OK | Attributed to Suyudi | detik d-8797984 |
| l7/l8 6 loket, near rivers to escape, near fields to watch police | OK | Suyudi said this. Locations listed. | detik d-8797984 |
| l9 company-like structure | OK | detik narration. RCTI+: bandar besar, pemodal, pembantu/distributor. Attribution carries over from "kata polisi" in l7. | detik d-8797984; RCTI+ 5536163 |
| l10 ordered from Malaysia, kata Bareskrim | OK | Brigjen Kristian Siagian | RCTI+ 5536163; https://rmol.id/read/2026/12/12/731617/bareskrim-tangkap-fatur-alias-bad-boy-bandar-narkoba-wilayah-kaltim |
| l11 buron, arrested in Jakarta Selatan | OK | RMOL: "yang bersangkutan adalah DPO", "tertangkap di Jakarta". RCTI+: Jakarta Selatan. | RMOL 731617; RCTI+ 5536163 |
| l12/l13 as of 12 Des: 22 people = 12 tersangka + 10 napi | OK | "22 terdiri dari 12 tersangka, 10 napi" (Kristian Siagian, 12 Des) | RMOL; RCTI+ |
| l19 presumption-of-innocence line | OK | Suspect is called tersangka throughout. Members are "diduga". Nothing implies Polri protects members: l15 and l18 are pledges against protection. | — |
| Caption/description: "(Bareskrim, BNN, Bea Cukai, Imigrasi)" | FIX | Source says "Kementerian Imipas" (Imigrasi dan Pemasyarakatan), not just Imigrasi | detik d-8797424 |
| Sources list (description + pinned comment): Kapolri quotes cite only detik 1 | FIX | A second outlet, investortrust 14 Des, carries the same quotes verbatim. Add it. | investortrust 125624 |

## FIX wording

1. In caption, youtube_description and tiktok_caption, replace `(Bareskrim, BNN, Bea Cukai, Imigrasi)` with `(Bareskrim, BNN, Bea Cukai, Kementerian Imipas)`.
2. In youtube_description and pinned_comment, after source 1 add:
   `2) Investortrust, 14 Des 2026 (Kapolri: "tidak akan melindungi anggotanya"; tempat khusus, sidang kode etik; "pecat meski 1.000 orang sekalipun"): https://investortrust.id/national/125624/kapolri-bakal-pecat-polisi-bekingi-kartel-sabu-samarinda-1000-orang-sekalipun`
   Then renumber the rest (3–7).

Optional (no change needed): in claims.json, relabel l17 as detik narration rather than "per Kapolri".
