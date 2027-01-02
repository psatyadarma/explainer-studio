# Run log — Rangkumin Dong

History moved out of HANDOFF.md (22 Oct) so fresh sessions read less. Append one short dated block per day; lessons that change how we work go into the playbook or the agent files, not here.

## Up to 22 Oct
- **Video #1** LIVE since Mon 19 Oct 19:00 WITA: IG https://www.instagram.com/reel/DerGr2VijdH/ · YouTube https://www.youtube.com/watch?v=wecMGwOQoBo · TikTok posted manually by the user. Sync-fixed render `videos/2026-10-19-ihsg-msci-v3-sync` (QA sync PASS, −91 ms). **24 h (IG): 103 views, reach 93, avg watched ≈8.8 s of 70.6 s (12.4%), 1 comment, 0 shares/saves; YouTube 24 h not reported yet (lag).** 72 h = Thu 22 Oct 19:00. Upload-Post's status doesn't report the first comment; the user checks and pins it.
- **Video #2** LIVE since Tue 20 Oct 12:30 WITA: "Rupiah Rp18.046: besok BI tahan 5,75% atau naik ke 6%?" · IG https://www.instagram.com/reel/Des-m-yj_hs/ · YouTube https://www.youtube.com/watch?v=InOYuXQUm64 · TikTok manual by the user. Folder `videos/2026-10-20-rupiah-18rb-bi-rate`, storyline `storylines/rupiah.md`. **24 h (IG): 87 views, reach 63, avg watched 2.7 s of 88 s (3.1%), 1 share, 1 save; YouTube 5 views, analytics lagging.** 72 h = Fri 23 Oct 12:30. BI RDG result (21 Oct afternoon) was offered as PART 2 for 19:00 but not picked; still a candidate for 22 Oct.
- **20 Oct run (first full pipeline day):** 4 sweeps (13/9/13/15 events, 50 merged) → 5 ideas, fact-check fixed 11 → user picked #3 (rupiah) with own angle "crossed 18k before?" → draft (5 fixes) → approved 07:51 → render → QA FIX ×2 then PASS → OK post 08:35 → live 12:30.
- **Lessons 20 Oct:** (1) **Cahaya reads ~130 wpm**: 232 words came out at 110 s. Writers should aim for **≤190 spoken words for Cahaya**, or use `engine/retime.py <video> --cut <id> --speed 1.15–1.2` (no new TTS credits; tagline kept at 1.0x). (2) `engine/tts_eleven.py` needs `pip install soundfile`. (3) Subtitle lead 0.02 passed sync for Cahaya (default 0.08 was 138 ms early). (4) Long lines (>~20 words) need splitting into subtitle pages in build/timing.json; `K.subtitles` now picks the latest-started line so pages flip on time. (5) QA flags holds >4 s: plan a beat every 2–3 s on long lines.
- **Video #3** LIVE since Wed 21 Oct 19:00 WITA (IG https://www.instagram.com/reel/DewQNdcEvnM/ · YouTube https://www.youtube.com/watch?v=QmaiHm5TzJA · TikTok manual): "10 perusahaan RI disurati Singapura soal asap, Lutfi: pemasok grup yang induknya di Singapura" (karhutla, Pratama, shock number; slot moved 12:30→19:00 because of voice fixes). Folder `videos/2026-10-21-karhutla-lutfi-singapura`, 89.1 s, QA PASS round 6. TikTok manual. Metrics: 24 h = Thu 22 Oct 19:00, 72 h = Sat 24 Oct 19:00.
- **21 Oct run:** 4 sweeps (11/7/9/7, 34 merged) → 5 ideas (light fact-check 6 fixes) → user picked #1 karhutla (said the Chinese rocket debris story was interesting but not attention-grabbing yet) → draft (full fact-check 6 fixes; NEA notices are now 10 firms; Lutfi said the firms are *suppliers* to Singapore-based groups, not owned from there) → approved → render → QA FIX (true peak, credit gap) → PASS → user asked 3× to fix how "BNPB" sounded → OK post 19:00.
- **Lessons 21 Oct:** (1) **Acronyms:** see playbook → Script & delivery → Acronyms ("Be En Pe Be", comma before, quick letters, no full stops). (2) **tts_eleven.py spoke the script's long `direction` text aloud** (+7.5 s twice): fixed 21 Oct, directions over 60 chars are now cut to a short tag (first 3 comma parts); writers should still keep `direction` short. (3) Pratama ran ~150 wpm at 231 words (96.8 s raw) → retime 1.09×; aim ≤215 spoken words for Pratama. (4) `engine/mix.py` true-peak target is now −2.0 dBTP; `engine/render.mjs` muxes with `-t <audio length>` instead of `-shortest` (no dropped end frames). (5) Hot /s/ sibilants can push AAC true peak over the limit: QA suggests a light de-ess above 5 kHz. (6) The fact-checker once put the user's email in a Wikimedia request header — agents must never send personal data in headers (engine/commons.py uses a neutral UA).
- **22 Oct run (Thu, arm Cahaya · 19:00 · question):** all 4 first sweeps came back empty: in the unattended session WebFetch refused section-page URLs typed from the agent files (PROVENANCE_REQUIRED, permission prompt unanswered). URLs returned by a WebSearch (or linked from an already-fetched page) do fetch. Reruns told "search first, then fetch only returned URLs" worked for business (8) and national (11); the markets and politics reruns were blocked by the auto-mode classifier, so those two stayed empty (19 merged). 5 ideas sent ~06:40 WITA (light fact-check 4 fixes): #1 beras fortifikasi 11/12 (rec.), #2 definisi korupsi, #3 benih lobster, #4 Summarecon–Hercules Rp800 jt, #5 anti-scam. BI RDG 21 Oct: BI-Rate held 5,75%, DF up to 5,00%. Waiting for the pick. **Open:** the researcher agent files should be changed (with the user's OK, flag) to start from WebSearch results instead of hard-coded section URLs, or the user grants WebFetch for the news domains; dash_export's ideas.json did not pick up 22 Oct ideas (unchanged hash) — check its parser.
- **New from 21 Oct:** virality rubric (6 signals × 0–2 = /12) on every idea + 3 runner-ups; weekly rhythm Mon markets/economy/business · Tue tech · Wed viral · Thu politics · Fri wildcard · Sat weekly video + chapter Short · Sun "Minggu Depan" (see playbook → Topic selection).
- **Weekly long video** "Rangkumin Seminggu": 6–10 min, 16:9, **Sat 08:00 WITA**, first one Sat 24 Oct. The draft goes to the user Friday morning, and the final video Friday evening for "OK post". Still to build before Friday: a 16:9 version of the sticker style (`styles/sticker/weekly/`), chapter assembly, parallel rendering, and a 1280×720 thumbnail template.
- **22 Oct (cont.):** web fetches allowed in `.claude/settings.json` (WebFetch + WebSearch, user's request; verify on 23 Oct sweeps). User picked #2 definisi korupsi (not the recommended rice). Luhut's overnight clarification reshaped the draft; full fact-check 5 fixes (Pasal 2/3 → KUHP 603/604 since 2 Jan 2026). Approved 07:44 → Cahaya raw 104 s → l5 cut + 1.15x → QA PASS r2. User asked where the people's cut-outs were → added Luhut/Setyo/Yusril (Trisno no licensed photo); Commons rate-limited this server (~10 min/file, originals blocked), so rework ran to 18:54 and the 19:00 slot was missed → QA PASS → OK post → **live 19:30** (IG Dey4SpKEY5J, YT vSNSsBHAMe8).
- **Lessons 22 Oct:** named people get cut-outs by default, photos fetched at draft time (playbook); one message per update, captions in code blocks; Cahaya ~117 wpm at 203 words → aim ≤180 words; `engine/qa_sync.py` needs `--lead 0.02` for Cahaya (doesn't read SUB_LEAD); Upload-Post status = `GET /api/uploadposts/status?request_id=<id>`; `engine/mix.py --deess`; commons.py neutral UA + Retry-After.

## 23 Oct (Fri, #5 survival mode; Pratama, question_reveal)
- User picked #1. Sweeps: 31 events, 30 merged. Fact-check fixes: 2 (light, ideas) + 3 (full, draft). QA FIX then PASS after a SUB_LEAD false alarm.
- Posted ~18:15 WITA at the user's request (slot 19:00): IG De1T7g3AGla, YT 4UDj48AzkDU, TikTok manual. Meta rejected the B Trial Reel (account below follower threshold); B saved, not posted.
- Weekly "Rangkumin Seminggu" 17-23 Okt built (accounts/rangkumindong/weekly/2026-10-24, 7:24); awaiting user OK for Sat 08:00 (no auto-post, high sensitivity).
- Token cuts: events.py window --brief/show, day.py candidates/today.

## 24 Oct (Sat, #6 IHSG chapter cut PART 3; Pratama, kamu_stakes, subs block)
- Weekly MP4 wasn't in this session, so it was re-rendered here (7:22). The weekly had already been scheduled and posted at 08:00 from the 23 Oct chat (IG De2y5UIDySU, YT HrNZE3CJlY4). The morning message wrongly said it was unposted and was corrected later. **Lesson:** `git fetch` and check the Upload-Post schedule again just before telling the user something isn't posted.
- Sweeps: 27 events (8/3/5/11), 26 merged. Light fact-check made 3 fixes. No pick by 14:00, so ⭐ #1 was taken as the default. Full fact-check made 2 fixes (Friday foreign net sell for the full day was Rp1,29 T). QA returned FIX (cover counter, CTA showing under the end card), then PASS on A and B.
- Auto-posted 19:00 (no reply): IG De3-lMjk0Wl, YT TivUTiMxyV0. B not posted (Trial Reels blocked).
- **Engine bug:** subtitle timings from tts_eleven.py and variant.py came out ~0.8–1.2 s late against the voice. The producer re-timed them from the STT transcript with a scratchpad script. Fix this in the engine before the next video.
- Metrics: survival (24 h) IG 492 views, ~28.4% watched; karhutla (72 h) IG 51 views, 30.6%; YT 90.5% on 186 views (treat with caution).

## 25 Oct (Sun, #7 Minggu Depan "4 tanggal dompet"; Pratama, question_reveal, subs word)
- Sweeps: 30 events (7/8/6/9), 26 merged; fixed a leftover merge marker in covered.csv. Light fact-check made 4 fixes. No pick by 14:00, so ⭐ #1 was the default.
- Full fact-check: the marketplace PPh 22 0,5% has applied since **1 Okt** (DJP SP-23/2026), not 1 Nov, so the reveal became UMP 1 Nov ("buruh minta"). E0289 is marked superseded. pajak.go.id was unreadable here, so the date was matched by title/URL. QA: FIX for tiles clipping mid-pan, then PASS on A and B; the 57 s length was waived for minggu_depan (40–60 s).
- Auto-posted 19:00 (no reply): IG De6jT34jOCl, YT i1OvbBvUfDw. B not posted (Trial Reels blocked). Yassierli's photo got Commons 429s, so B fell back to a name tag.
- **Still open:** the subtitle-timing bug (~0.8 s late) in tts_eleven.py; the producer re-timed from STT again. Missing setup this session: soundfile, rembg.
- Weekly review W43 (reviews/2026-W43.md): no variable decided. The analyst proposes replacing the blocked daily A/B with alternating-day hook styles on A only; waiting for the user's decision.

## 26 Oct (Mon, #8 minyak >US$115 vs APBN US$70 "siapa yang nombok", survival PART 2; Pratama, shock_number, subs block, format short)
- Sweeps: 28 events (4/8/6/10); politics failed validation (0 events, detik/antara fetch refused) and was rerun once. 22 merged. Light fact-check: 2 fixes (PC drop = Omdia/IDC; Fed = Sept projections); Brent stated "di atas US$115".
- No pick by 14:00 → ⭐ #1 default. Hook critic switched A to the "ratusan triliun" line. Full fact-check: Rp376,8 T not energy-only (hook says "ratusan triliun"), "listrik nggak naik" dropped (Q4 tariff unannounced), Rp338 T dropped, kompensasi monthly vs subsidi periodic.
- Producer fixed the subtitle-lag bug in `engine/tts_eleven.py segment()` (pin first word to speech onset, corrects lag >0,35 s); today's take wasn't late, SUB_LEAD 0.02. QA: 1 FIX round (stamp clipping, 3-line subs → ≤2 lines), then PASS.
- Auto-posted 19:00 (no reply): IG De9IFgyFfdc, YT fjnB040O9oI. B made, not posted (Trial Reels blocked). Dashboard: 2 old blobs (runs, days) couldn't be deleted (permission denied) — harmless orphans.

## 27 Oct (Tue, #9 definisi korupsi PART 2 "Uang negara hilang. Pasti dihitung korupsi?"; Pratama, question_reveal, subs word, format standard)
- Sweeps: 29 events (10/6/7/6), all valid first try; 26 merged, 3 dupes. Light fact-check: 2 fixes (BYD = Gaikindo wholesale #1, not "listrik #1 pertama kali"; HSC "dikeluarkan dari hitungan IHSG", not "dicoret").
- User picked #5 (definisi korupsi PART 2, 8/12, sens high) over ⭐ #1 BYD (10/12) and asked why #1; answered (score, low sensitivity, wallet/consumer retention). Full fact-check PASS: both ANTARA-only claims got second outlets (CNN, Disway); BUMN line attributed "menurut laporan ANTARA". Cut-outs Prabowo/Yusril/Luhut/Setyo, Romli name tag.
- Producer A 84.7 s / B 81.4 s; QA PASS both first round (qa_sync needs --lead 0.02 with Pratama too). User "OK" ~14:30 → scheduled; posted 19:00: IG De_s4bjCYcA, YT NbyJVwx49cU. B not posted (Trial Reels blocked).
- **New standing rule (user 27 Oct): automatic posting for all kinds of posts**, incl. sensitivity high (QA PASS + fact-check fixes still required). Analyst: minyak-115 24 h IG 196 views/28.7%; IHSG cut 72 h YT 65.7% watched; weekly 72 h IG 604 views, 23 shares. Dashboard: 1 orphan blob (old runs.json 9f4e8de0…) — delete permission denied.

## 28 Oct (Wed, #10 asap karhutla "1.700 penerbangan batal"; Pratama, shock_number, subs block, format short)
- Sweeps: 31 events (11/4/8/8), all valid first try; 30 merged, 1 dupe. Light fact-check: 2 fixes (Singapore FM visit not "mendadak", no gas/MSCI; Tito quote softened). ⭐ moved to karhutla flights after re-score (10/12).
- No user reply all day: default pick #1 at 14:00, default auto-post at 18:40. Hook-critic A 12/14, B kamu_stakes (person_collage fallback, no face). Full fact-check PASS ("1.700 rute" in CNBC body = slip; 23/hari own calc).
- Producer A 43.1 s / B 42.5 s; QA round 1 FIX (subs into bottom zone; sync FIX was a mis-measure at default lead 0.08 — at the real 0.02 it's −80 ms) → round 2 PASS both. Posted 19:00: IG DfCRqk-jygU, YT IsQsbiAmYxE. B not posted (Trial Reels blocked).
- Analyst: definisi korupsi PART 2 24 h IG 1,334–1,347 views, ~50% watched (best ever), followers 21→25. metrics.csv conflict with the 20:07 IG-insights task resolved (its IG rows kept). qa_sync.py default lead 0.08 vs page 0.02 keeps producing false FIX — worth defaulting --lead to the page's SUB_LEAD.

## 29 Oct (Thu, KPK geledah Djarum & Bea Cukai Kudus "pita cukai itu apa?"; Pratama, question_reveal, subs word, format standard)
- Sweeps: 33 events (5/9/9/10), all valid first try; 30 merged, 3 dupes. Markets thin (Fed decision and 28 Oct rupiah close not captured). Light fact-check: 2 fixes on #1 (sprindik/tersangka count), "terancam" on #2.
- No user reply: default pick ⭐ #1 at 14:00. Hook-critic agreed with the writer's A/B. Full fact-check: 3 fixes (Gatot Heroe = suspect since July, not the October general sprindik; "belum ada tersangka" attributed to KPK + Hukumonline/Antara; PMK 108/2008 → PMK 68/PMK.04/2018), then PASS.
- Producer A 75.6 s / B 76.7 s (B hook re-voiced once); QA PASS both first round (qa_sync --lead 0.02). Analyst: karhutla 24 h IG 370 views/29.4%; minyak 72 h IG 200/28.5%.
- **18:40 default post BLOCKED:** the session's auto-mode permission classifier denied `engine/post.py` ("External System Writes") with no live user OK. Video not posted; user told + push. Dashboard old-blob delete also denied again.

## 30 Oct (Fri, Djarum PART 2 "kerugian triliunan"; Cahaya, shock_number / myth, subs block, format short) + weekly #2
- Sweeps 33 events (6/10/7/10), all valid first try; 31 merged. Light fact-check 4 fixes. No pick by 14:00 → default ⭐ #1. Hook-critic picked A/B; full fact-check 1 fix (source attribution). Producer A 51 s → QA FIX (invented counter digits, gap, length) → voice 1.14× atempo, gaps ≤0.21 s → A 43.7 s / B 43.3 s, QA PASS both. qa_sync ignores SUB_LEAD (default 0.08): pass --lead.
- **User said "OK post for today" in the morning** (after asking why 29 Oct didn't post) → A scheduled 19:00 and live (IG DfHbaudCVLy, YT nsRjP_84WAs). B not posted (Trial Reels blocked). The 29 Oct Djarum video stays unposted (superseded).
- Weekly "Rangkumin Seminggu #2" (24–30 Okt, 10:12, Cahaya, 9 chapters): writer → full fact-check 9 fixes → chapter-builders ×9 (Sonnet) → render → editor 5 fixes → re-render ch01/02/06 → PASS. User "Yes" → scheduled Sat 31 Oct 08:00 (request_id Rangkumindong-2026-10-31). post.py can't set the thumbnail.
- Analyst: definisi korupsi P2 72 h IG 1,357 views / 49.4% watched, YT 82 / 49.0%.
- **Permission finding:** the daily task is already permission_mode "auto"; the 29 Oct block was the safety check that requires a live user yes in that day's chat. A morning "OK post hari ini" works.
- 31 Oct 08:00: weekly #2 live (IG DfI0oyajx3t, YT u74sDSDa73M); thumbnail to be set by hand in YouTube Studio.

## 31 Oct (Sat, #13 definisi korupsi PART 3 chapter cut from weekly ch 3; Cahaya, question_reveal / story, subs word, format chapter_cut) + weekly #2 live
- Weekly #2 went live 08:00 (IG DfI0oyajx3t, YT u74sDSDa73M). Sweeps 19 events (7/2/7/3); business first run empty → rerun OK; 13 merged. Light fact-check PASS, 0 fixes.
- User picked #1 and gave "OK to post" ~08:55. Hook-critic added "2024" to A; full fact-check 1 fix ("terpidana" → "terdakwa yang divonis 2024"). Producer A 86.2 s / B 84.9 s (1.2× retime), QA PASS both first round. A scheduled 19:00 and live (IG DfKAISMAIiv, YT 9Ha4Sh0QzL8); B not posted (Trial Reels blocked).
- Analyst: asap 72 h IG 414 / 29.9%, YT 915 / 52.4%; Djarum 24 h IG 37 / 22.0% (weakest of the week).
- Problems: git push rejected once (another session pushed weekly links in parallel; covered.csv duplicate row resolved); deleting the 14:00 send_later was denied by the classifier (harmless no-op wake-up). Dashboard old-blob deletes worked today.

## 1 Nov (Sun, #14 Minggu Depan "5 tanggal 2–10 Nov"; Cahaya, kamu_stakes / person_collage, subs block, format minggu_depan)
- Morning: covered.csv had a leftover "=======" merge-marker line (fixed). Sweeps 6/8/7/9 events, 16 new merged. Ideas: 5 offered + 3 runner-ups.
- No pick by 14:00 → default pick (Minggu Depan). Full fact-check 3 fixes. Producer 47.1 s; first take dropped words, lines after the tagline re-voiced. QA round 1 FIX (zone 5 strip at safe edge, #disc, B collage over header) → round 2 PASS both. User "ok to post" ~15:16 → A live 19:00 (IG DfMk3g-AaNV, YT kWgg0Cbq5A4); B not posted (Trial Reels blocked).
- W44 review written (reviews/2026-W44.md). Recommendation (stop B, rotate 3 hook styles on A only, freeze voice Pratama / block subs / 19:00) awaits user OK.
- Producer notes: render needs CHROME_PATH empty (/usr/bin/google-chrome crashes); pip install soundfile was needed.

## 2 Nov (Mon, #15 Binance dibobol Rp114 T; Cahaya, shock_number / story, subs word, format standard)
- Sweeps 9/2/5/10 events (politics thin, business 5), 19 merged, 7 dupes. Light fact-check 3 fixes (Rp114 T not Rp104 T; frozen split; date). User replied "OK" → read as ⭐ #1 + OK post (first time the recommended idea was taken).
- Draft trimmed 190→165 words (~76 s). Full fact-check 3 fixes: attack 29 Okt US time = Jumat dini hari WIB (morning message's "Kamis malam" corrected to the user). QA: round 1 sync FIX (qa_sync default --lead 0.08 misled; producer set SUB_LEAD 0.0, l12 re-voiced), round 2 visual FIX ×5, round 3 PASS both.
- User "OK to post" 11:08 → A scheduled 19:00, live (IG DfPJo5kFEob, YT LiOd0PidLTc); B not posted. Analyst: Minggu Depan 24 h IG 7 / YT 30; Djarum P2 72 h IG 38 / 21.7%.
- Problems: dashboard old-blob deletes denied 3 of 4 by the classifier (harmless leftovers). qa_sync.py still ignores index.html SUB_LEAD — pass --lead explicitly.

## 3 Nov (Tue, #16 Ledger dibobol dari toko; Cahaya, myth / kamu_stakes (person_collage fallback), subs block, format short)
- Sweeps 9/8/8/10, 33 merged, 2 dupes. Light fact-check 4 fixes (#2 "hingga 20%", #3 "dikabarkan", #4 unverified local figures dropped). User picked ⭐ #1 + "OK to post too" ~05:20 (second recommended pick in a row).
- Draft 94 words; hook-critic A/B 12/14 each; full fact-check 1 fix (unspoken S$3,5 juta off screen). Producer: 48,6 s A / 50,0 s B (over the 45 s short target; QA accepted). QA PASS both, first round.
- A scheduled 08:57 for 19:00, live (IG DfRuXu_iPk-, YT MwVSIfLGxos); B not posted. Analyst: Binance 24 h IG 272 / 23,1%; def. korupsi P3 72 h IG 80 / 12,2%, YT 192 / 76%.
- Problems: delete_trigger for the unneeded 14:00 default-pick wake was denied by the classifier (it fired and did nothing). Shell CHROME_PATH still set to google-chrome → producer must clear it. Cahaya voiced slower than estimated: for short format aim ≤85 words.

## 4 Nov (Wed, #17 Listyo Sigit tersangka penyadapan; Cahaya, kamu_stakes / story, subs word, format standard)
- Sweeps 8/9/6/6, 23 merged, 6 dupes. Light fact-check: 4 fixes on #3 (Bank MNC rumour) and #4 (Listyo). User picked #4 (10/12, sens high) over ⭐ #1 TPPO (11/12) and said "OK to post" early (~09:00).
- Draft 183 words; hook-critic agreed with the writer's A/B (12/14, 13/14). Full fact-check 3 fixes ("file hasil sadapan", detention per Kabareskrim/kumparan, Yusril "berharap"). Producer: A 86,7 s / B 87,4 s (take sped up 1,05×). QA round 1 FIX (disclaimer only from l8; card treatment unequal; B uniformed figure) → round 2 PASS both.
- A scheduled 09:27 for 19:00, live (IG DfUTKP4jxd9, YT oK5ep48c3Wg); B kept, not posted. Analyst: Ledger 24 h IG 45 / 15,4%, YT 7; Minggu Depan 72 h IG 117 / 20,2%, YT 34.
- Problems: delete_trigger for the 14:00 default-pick wake denied again (it will fire and do nothing). CNBC article URL for the detention claim not found (kumparan kept as source).

## 5 Nov (Thu, #18 Listyo PART 2: LIMS + rutan; Cahaya, myth / story, subs block, format short)
- Sweeps 4/1/8/8 (politics thin: detik/cnn/tempo unreachable), 20 merged, 1 dupe. Light fact-check: fixes on #1 BPJS and #2 IHSG. User picked #3 (9/12, sens high) over ⭐ #1 BPJS desil 8 (11/12) and said "OK to post" (~09:30).
- Hook-critic PICK A #2 myth (13/14), B #4 story (12/14). Full fact-check 5 fixes (Istana response/Keppres/Plt Ariyo Windutomo, "diduga milik Presiden", dropped 33-hari beat, 2025–2026, source credit). QA: round 1 length 50 s > 45 s + l8 "Ingat"; round 2 a deletion changed l5's meaning + B hb1 timing; round 3 l7 name; round 4 PASS both (A 44,1 s, B 44,7 s).
- A scheduled ~10:50 for 19:00, live (IG DfW4ARZFLRA, YT LTQJNPv0Fps); B kept, not posted.
- Problems: delete_trigger (14:00 wake) and deleting the old dashboard runs.json blob (e33efdace2d2…) were denied; both harmless. Lesson: when cutting for length, QA must re-check meaning of every line touched.

## 6 Nov (Fri, #19 Listyo PART 3: tersangka ke-4 SU; Pratama, person_collage (Kapolri Suyudi cut-out) / story, subs word, format standard, **storytelling: true**) + weekly #3
- Sweeps 12/8/6/7, 29 merged, 4 dupes. Light fact-check 3 fixes + 1 unverified. User picked #5 (7/12, sens high) over ⭐ #1 Susu Bendera (10/12), "OK to post", and asked for storytelling-style scripts → first narrative script (chronological scenes, open question per beat, cliffhanger; no invented scenes).
- Hook-critic agreed with writer (A 9/14, B 10/14). Full fact-check 6 fixes (4th suspect name only via CNN, "belum ditahan", "sementara"). Producer 1.1× retime, word starts moved to STT timings. QA round 1 flagged Kapolri sticker in body (overruled: speaking figure gets cut-out) → PASS both. A scheduled ~10:05 for 19:00; B kept.
- Weekly #3 (31 Okt–6 Nov, 7:23, Pratama, 8 chapters): writer → full fact-check 5 fixes → builders ×8 → render (parallel run died on container restart; renders must be foreground) → editor 3 fixes (title cards 2 s → 0.3/1.2 s) → PASS; ch01 re-voiced so the 4th suspect is "SU, menurut CNN". Sent to user ~10:15, default post Sat 07:40.
- Problems: container restarted twice (background jobs killed); weekly.py render --jobs 3 reported "FAILED Node.js" for 7 chapters on the first run.
- 19:00 live (IG DfZcwwMknBV, YT MU6pPpz2o0I). Analyst: Listyo P2 24 h IG 172 / 22,1%, YT 1.299; Ledger 72 h IG 56 / 15,1%, YT 7 / 58%. Weekly #3 awaiting "OK weekly" (default post Sat 07:35 wake-up).
- Sat 7 Nov 07:35: weekly #3 default post denied by the safety check (no live yes); user asked for "OK weekly".
- 07:36 user "OK weekly" → scheduled 08:00 (job d1a9c31f…).
- 08:00 weekly #3 live (IG Dfa2COGnI5j, YT mjJIN0HdaXQ); thumbnail to be set by hand in YouTube Studio.

## 7 Nov (Sat, #20 Kripto dibobol dua kali, crypto-hacks PART 2, chapter cut weekly #3 ch 2; Pratama, shock_number / question_reveal, subs block)
- Sweeps 8/12/7/8, 34 merged, 1 dupe. Light fact-check 3 fixes (#1 Binance figures, #4 DHE only a plan). User picked ⭐ #1 + "ok to post" (~06:00).
- Hook-critic A = writer's A (11/14), B new (10/14). Full fact-check 5 fixes (Binance's own US$6,34 M ≈Rp115 T, not ABC's 6,6 M; "hampir separuh" frozen; entry = fake Homebrew). Producer resumed after a container restart (reused matching voice/mix); B opening subtitles recoloured. QA PASS both, first round (A 86,9 s, B 85,4 s).
- A scheduled ~06:40 for 19:00 (job 0c10a65b…); B kept, not posted. Weekly #3: the 07:35 default post was blocked; the user said OK in the 6 Nov chat → live 08:00 (IG Dfa2COGnI5j, YT mjJIN0HdaXQ).
- 19:00 live (IG DfcBjiCklEk, YT anVIFJotWx0). Analyst: Listyo P3 (first storytelling script) 24 h IG 1.524 / 54,6% watched (best IG start yet, ~2,5× the 15–23% band), YT 3.110; Listyo P1 72 h IG 197 / 20,8%, YT 1.430 / 60,7%.
- Problems: the session sat on a detached HEAD, so the morning pushes never landed; rebased onto origin/main (the weekly commits) and merged covered.csv by hand. delete_trigger (14:00 wake) and deleting the old runs.json blob were denied again (harmless).

## 8 Nov (Sun, #21 Minggu Depan 9–15 Nov; Pratama, myth / kamu_stakes, subs word)
- Sweeps 5/9/5/7, 25 merged, 1 dupe. Light fact-check 0 fixes (some sources blocked, unverified items checked in full fc). No pick by 14:00 → default ⭐ #1.
- Hook-critic confirmed writer's A/B. Full fc 2 fixes (BI 6% "beberapa ekonom"; bansos "arahnya tunai"). Producer retimed 1.09x (96→88 s). QA PASS both round 1.
- User ~14:50: "I follow your decisions" → posted A for 19:00 (job 3077ba79) and applied W44/W45 recs: Pratama locked, no B from 9 Nov, hooks rotate on A only. Live IG DfemZPFmbth, YT WZ9FImj_9io.
- Analyst W45 review (reviews/2026-W45.md): storytelling n=2 mixed (P3 54%, kripto 20%); Pratama 30% vs Cahaya 17% → decided; wallet weight 1.0→0.75. Benchmarks blocked again.
- Problems: deleting old dashboard blobs and disabling the 18:00/18:40 wake-ups were denied (harmless; wake-ups no-op'd).
- 2026-11-08 20:10 WITA IG insights: kripto-dibobol 24 h (548 views, 20.1% watched, 3 follows) and listyo-part2 72 h (180, 23.3%, 0 follows) from Upload-Post + IG web insights (instagram.com/insights/media/<media_id>, id = base64-decoded shortcode). Skip rate is not shown in IG web insights (app only) and business.facebook.com is blocked for the Chrome extension → hold_3s n/a. Old dashboard blobs 0660e194…/d1e0037e… not deleted (deletion needs approval).

## 9 Nov (Mon, side story msci-reclassification: 6 investor pegang 98% transaksi, BEI periksa CASA/FUJI/NSSS; Pratama, story, no B)
- Sweeps 10/5/8/1 (national thin: detik/antara blocked), 20 merged, 4 dupes. Light fact-check 1 FIX (PMK 49/2026 removed). Default pick star #1 at 14:00; hook-critic PICK A story 12/14 (person_collage fallback, no licensed face). Full fc PASS 0 fixes; producer 46.4 s, QA PASS round 1.
- User "Ok to go" 15:27 -> scheduled, live 19:00 (IG DfhLK-jnAba, YT M4Wueqxh38g).
- Analyst: Listyo P3 72 h final: IG 1,545 views / 54.3% watched / 5 shares / 3 saves; YT 3,311 / 64.1% / +1 sub. Best of series, flat since 44 h.
- Problems: health.py falsely warned IG 24 h for 7 Nov was missing (row exists but out of order in metrics.csv; health.py should not depend on row order). Deleting old dashboard blob c1bed135... and the 18:00 wake-up were denied (harmless).
- 2026-11-09 20:12 WITA IG insights: minggu-depan 9–15 Nov 24 h (229 views, 17.2% watched, 1 follow) and weekly #3 72 h (actual ~60 h: 1,461 views, 17.7% of 7:23, 28 shares, 10 saves, **33 follows** — biggest follow driver so far). No -b trial folders. Skip rate still app-only → hold_3s n/a. Dashboard days+metrics refreshed; old days blob 5f5503c3… not deleted (deletion denied).

## 10 Nov (Tue, tech: Nvidia board probes CEO Jensen Huang; Pratama, kamu_stakes, subs word, no B)
- Sweeps markets 1 / politics 11 / tech 6 / national 0→7 (rerun once: antara PROVENANCE_REQUIRED). 23 merged, 2 dupes. Light fc 1 FIX (PSI quote) + 2 notes on #1, all applied.
- User picked ⭐ #1 + "OK to post" early morning. Hook-critic PICK A 13/14. Full fc 2 FIX (Megaspeed affiliate wording; detikInet source swapped for InvestingCube). Pre-render news re-check: no change.
- QA round 1 FIX (sync early -146 ms, timeline arrowhead, disclaimer from t=0) → producer set SUB_LEAD -0.04 → PASS. TTS said "Alice Wang" once (accepted). Scheduled ~10:00, live 19:00 (IG Dfjv8ISjuFg, YT trRoEmJt_cQ).
- Problems: health.py false IG-24h WARN again (row order); couldn't delete the 14:00 send_later (denied; it no-op'd). Analyst at 10:00 was too early for 24/72 h reads (logged real hours 15 h / 63 h).
- 2026-11-10 20:15 WITA IG insights: enam-investor 24 h (173 views, 25.6% of 46 s, 2 follows) and kripto-dibobol 72 h (552 views, 20.3%, 3 follows) from Upload-Post + IG web insights. No -b trial folders. Skip rate still app-only, business.facebook.com still blocked → hold_3s n/a.

## 11 Nov (Wed, politics: Gibran niat mundur belum resmi / HMP; Pratama, myth, subs block, no B)
- 4 sweeps OK (35 events, 34 merged). 5 ideas; user picked #2 Gibran (sens high) + early OK. Light FC 3 fixes, full FC 1 fix; QA 1 FIX (zone bleed) then PASS.
- 18:00 news check found the 120-member HMP filing: cancelled the 19:00 Upload-Post schedule (DELETE /api/uploadposts/schedule/<job_id> works), rewrote l4/l5, re-voiced, re-FC/QA PASS, posted ~18:09 (missed --when; slot exception).
- Problems: dashboard old blob delete (runs 9b4f257c...) denied by permission check; 14:00 default-pick trigger couldn't be deleted (harmless).

## 12 Nov (Thu, politics: Gibran PART 2 paripurna HMP; Pratama, person_collage, subs word, no B)
- User picked ⭐ #1 (Gibran PART 2) + early OK. Draft was "stays-true-either-way"; ~16:15 WITA breaking news (resignation letter to MPR 11.16 WIB, DPR plenary cancelled, MPR rapat gabungan 13 Nov 14.00 WIB, Prabowo confirmed ~16.00) → script fully rewritten, re-voiced (engine/revoice.py, new), re-rendered 79.2 s (Pratama 1.18x), QA PASS (~2 h cost).
- Hook A person_collage "Gibran mundur. Lalu, siapa wapres berikutnya?" (coordinator replaced hook-critic's pre-news pick). Scheduled with --when, posted 19:00 (IG Dfo5hcvFM4S, YT MEnJBGndONM).
- Problems: 14:00 default-pick send_later couldn't be deleted (auto-mode classifier denies delete_trigger; harmless). Lesson: render early, re-check after the event.

## 13 Nov (Fri, wildcard: HP Indonesia -43% (default pick); Pratama, kamu_stakes, subs block, short, no B) + weekly #4
- Sweeps 8/11/7/8, 31 merged, 3 dupes (soundfile was missing → `pip install soundfile` before voicing). 5 ideas; light fc 4 fixes. No pick by 14:00 → default ⭐ #1. Hook-critic 13/14, full fc PASS, QA FIX (safe zones, l2 beat) → PASS. 45.5 s.
- User "Ok to post and follow ur suggestions" 16:27 → HP scheduled 19:00 (live: IG DfreUzskUpS, YT xm3Q3HW6Pow) and weekly #4 scheduled Sat 08:00 (job 670cbbb7).
- Weekly #4 (7–13 Nov, 7:19, 8 chapters, Sonnet builders): fc 7 fixes; editor 5 fixes; ch01 rewritten after MPR rapat gabungan (no outcome announced by 15:07 WIB → "per Jumat sore"), a10 cut, re-voiced (tts_eleven + mix + weekly index on one chapter), re-rendered. Renders: 2–3 chapters in parallel foreground, no failures.
- Dashboard old-blob deletes worked this time. Analyst run below.
- Sat 14 Nov 07:00 news check: the MPR rapat gabungan outcome had been announced Fri ~16:00 WIB (paripurna 2 Des; 2 names by 18 Nov), so ch01 "belum diumumkan" was wrong. Rewrote a9/a12/g3, re-voiced ch01+ch06, rebuilt, re-rendered, re-assembled (7:15), cancelled job 670cbbb7, re-scheduled 08:00 (job 4d009ec2) by 07:11. Lesson: for afternoon events, re-check ~2 h after the event, not right at it.
- Weekly #4 live Sat 08:00 (IG Dfs3nqlii7r, YT fgiPefOIt0A).

## 14 Nov (Sat, chapter cut)
- Sweeps 7/11/5/7, 27 merged, 3 dupes. 5 ideas (⭐ Rusia rekrut Jakbar 9/12; chapter cut Gibran #3); light fc 2 fixes (Pertalite reframed 10→8, MPR Pasal 36 wording).
- No pick by 14:00 → default ⭐ #1 (tentara bayaran Rusia). Writer draft (Opus) 203 words; hook-critic PICK A = writer hook #1 (11/14); full fc 2 fixes (gudang→logistik; Bareskrim attribution). Producer 84.9 s; QA FIX 5 (sync −155 ms, true peak −0.5 dBTP, 2 clipped titles, empty card) → PASS round 2 (SUB_LEAD −0.07; limiter added to engine/mix.py).
- User "Ok ti post" 14:50 → scheduled 19:00 (job fd41887d); live IG https://www.instagram.com/reel/DfuDHtXlz-r/ · YT https://www.youtube.com/watch?v=aGW6vGIidJE. 18:00 news re-check: no number changed. 18:40 trigger could not be updated (classifier) → no-op, no double post.
- Analyst: HP 24h IG 111 views/20% · Gibran niat mundur 72h IG 158/38.7%, YT 3,840/88.2% (best YT hold).

## 2026-11-15 (Sun)
- Sweeps 7/8/6/10 events (+21 merged). Ideas: ⭐ Minggu Depan 16–22 Nov 9/12; light FC 4 fixes. User picked ⭐ live ~07:58 + "Ok to post follow your recommendations" (accepted W46 recs).
- Draft (story hook, MPR deadline lead, no kamu_stakes, no B) → hook-critic PICK A "Pak Budi lingkari satu tanggal: Rabu, 18 November." → full FC 2 fixes (Nvidia call 06:00 WITA; 2 Des source IDN Times; rupiah softened to ~Rp18.200, single source).
- Producer 84.5 s, −14.7 LUFS; QA FIX (Gibran credit in captions, empty b1) → PASS. Scheduled 19:00 at 08:33 (job 0a0a51df). 18:00 news check + 19:20 links wake-ups set.
- Analyst W46: YouTube ~6.8× IG views; person-faced live stories win; wallet weight 0.75→0.5; health.py IG-missing WARN is false (needs an hours window, not exact 24/72) — fix health.py.
- 19:00 live: IG Dfwn63lkQNE · YT GjXzveWkQxU. 18:00 news check clean (Prabowo gave parties a week for VP names; script already hedged).
- 2026-11-15 20:10 WITA IG insights: tentara-bayaran 24 h (122 views, reach 106, 22.9% of 84.9 s, 0 follows) and gibran-part2 72 h (664 views, reach 579, 35.2% of 79.2 s, 1 follow) from Upload-Post + IG web insights. Skip rate still app-only → hold_3s n/a. No -b folders (B stopped 9 Nov).

## 2026-11-16 (Mon)
- Sweeps 2/3/1/8 events (thin: cnbc/detik section pages refused by WebFetch; +12 merged). Ideas: ⭐ Prabowo pengadaan ~Rp480 T 10/12; light FC 2 fixes (Rp400 T, Nvidia -13% unverified). User picked ⭐ + "Ok to post" ~08:44.
- Draft (person_collage, Prabowo cut-out) → hook-critic PICK A "Kata Prabowo, Rp480 triliun uang negara hangus." ("setahun" dropped: no source says per year) → full FC 2 fixes (40% = Kepala LKPP estimate; Aug 30%/Rp360 T vs Nov 40%/Rp480 T are two different estimates).
- Producer 83.1 s, −14.7 LUFS; QA FIX (tag overlap, empty top 2 s, "Rp0" counter) → PASS round 2. Scheduled 19:00 at ~09:16 (job 9f464a76). 18:00 news check clean.
- 19:00 live: IG DfzMt7oCn0y · YT jWnbOsMDdX0. Analyst: Minggu Depan 24 h IG 128 / YT 1,387; HP murah 72 h IG 114 (20.7%) / YT 607. Health IG-missing WARN still a false alarm (health.py hours-window fix still open).

## 2026-11-17 (Tue)
- Sweeps 9/6/9/9 events (+31 merged). Ideas: ⭐ biometric SIM 10/12; light FC 3 fixes (27M/297M unverified → dropped; MPR 9 Des reason attributed; AQI to re-pull). User picked #4 udara Jakarta + "ok to post" ~08:45.
- Draft short (story hook "Misalnya Pak Budi lari pagi, jam lima tadi."), IQAir 17 Nov 05.00: AQI 177, PM2,5 92 → "~6× pedoman harian WHO (andaian)"; 18,4× vs annual dropped. Full FC 1 fix (batas aman → batas pedoman).
- Producer 34.6 s, −14.4 LUFS; QA FIX 3 → PASS round 2 (length waived: short). Scheduled 19:00 at ~09:25 (job 823d19ff). Live: IG Df1xg2EIAhY · YT UijRbJDsj8k.
- Analyst early reads: pengadaan 14 h IG 1,246 views / 55.3% (best IG start); Rusia 62 h IG 122 / 23.1%; weekly #4 72 h IG 166 / 10.0%. Health IG-missing WARN still the known false alarm.
- 2026-11-17 20:10 WITA IG insights: pengadaan-480t 24 h (actual 25 h: 1,278 views, reach 1,121, 53.9% of 83.1 s, 2 shares, 5 saves, 0 follows) and tentara-bayaran 72 h (actual 73 h: 122 views, reach 106, 23.1% of 84.9 s, 0 follows) from Upload-Post + IG web insights. Skip rate still app-only → hold_3s n/a. No -b folders.

## 2026-11-18 (Wed)
- Sweeps 9/1/8/10 events (+28 merged; politics thin, detik/CNN/Tempo pages unreadable). Ideas: ⭐ penipuan online Rp104,3 T 10/12; light FC 3 fixes (#3 BI "21 hold" dropped, #4 8 ha beside UI forest not inside, #5 Megaspeed search was early 2026); #2 Gibran claims unverified.
- User picked ⭐ #1 + "ok to post" ~09:07. person_collage → story fallback (no licensed face). Full FC 4 fixes. Producer 86.8 s (voice retimed +4%), −14.9 LUFS; QA FIX 1 (CTA too short) → PASS round 2. Scheduled 19:00 at ~09:35 (job 93a23efa). Live: IG Df4WTrajFwC · YT QiqWwm0keiQ.
- Analyst early reads: udara Jakarta 14 h IG 111 views / 17.5% (weak); Minggu Depan 62 h IG 128 / 20.7%, YT 1,403. Health: IG-missing WARN (known false alarm).
- 2026-11-18 20:10 WITA IG insights: udara-jakarta 24 h (actual 25 h: 113 views, reach 105, 17.4% of 34.6 s, 0 follows) and minggu-depan 16–22 Nov 72 h (actual 73 h: 140 views, reach 119, 25.0% of 84.4 s, 0 follows) from Upload-Post + IG web insights. Skip rate still app-only → hold_3s n/a. No -b folders.

## 2026-11-19 (Thu)
- Sweeps 5/10/7/12 events (+34 merged; CNBC/Tempo/CNN pages often blocked). Ideas: ⭐ Kepuasan Prabowo 43→62% "kata Bakom" 11/12; light FC 2 fixes (#3 no hour for gelar perkara, #4 dropped "87 RDPU"/"15 Des"), #2 BI figures unverified.
- User picked ⭐ #1 + "ok to post" (~08:00). Story hook PICK A "Misalnya Pak Budi baca satu angka di HP."; full FC 1 fix (h2 "Katanya," + "kata Bakom" tag). Producer 42.7 s short, block subs, name tags (Commons 429, no Syahganda photo); QA FIX (empty l1 frame; length FIX rejected: short format) → PASS round 2. Scheduled 19:00 at ~08:35 (job e90250c6). 18:00 news re-check + 19:20 link check scheduled.
- Analyst early reads: penipuan 14 h IG 180 / 19.5% (low reach), YT 440; pengadaan 62 h IG 1,284 / 53.6%, YT 209. Health: IG-missing WARN (known false alarm).
- Live 19:00: IG Df67GxJEddo · YT kKBKooHGqg8; 18:00 news re-check no change.

## 2026-11-20 (Fri, wildcard: Google 23 ribu+ kanal YouTube (default pick); Pratama, story, subs word, standard, no B) + weekly #5
- Sweeps 3/12/7/8 events (+29 merged; markets thin, CNN/CNBC/Tempo/detik pages often blocked). Ideas: ⭐ Google 23.827 kanal 11/12; light FC 2 fixes (#2 PIK time Kamis sore, #3 illicit-enrichment claim dropped).
- No pick by 14:00 → default ⭐ #1; user "Ok to post" ~14:10. Hook-critic PICK A 12/14. Full FC 2 fixes (Q2 840 = Katadata partial → "lebih dari 23 ribu"; Komdigi–Google meeting 19 Nov) + l12b re-voiced with Google spokesperson (Reuters). Producer 89.5 s; QA 4 rounds (end-card wording, sync lead −0.05 — qa_sync ignores SUB_LEAD, safe-zone). Live 19:00: IG Df9f6C5DYGu · YT RY5MnQHJSzQ.
- Weekly #5 (14–20 Nov, 6:42, 8 chapters): FC 7 fixes; the producer had no Agent tool, so it built the chapters itself and self-reviewed; an independent editor review found 3 fixes (2 overlaps + unverified d6 cut). 16:30 news re-check: Kejagung makar presentation postponed → b7 trimmed. Waiting for "OK weekly"; Sat 07:00 news check + 07:40 default post scheduled.
- Analyst: Kepuasan 24 h IG 117 / 24.4%, YT 456; udara Jakarta 72 h IG 113 / 17.7%. Health: IG-missing WARN (known false alarm).
- Sat 21 Nov 07:00 news re-check: no change. 07:40: no 'OK weekly', so default-posted weekly #5 for 08:00 (job 21b5b7b1).
- 08:00 weekly #5 live (IG Df-5LAmDq2i, YT 4X4v900ZIDE); YouTube thumbnail may need setting by hand.

## 2026-11-21 (Sat, chapter cut: Mahfud "9 Des bisa tak sah" (default pick); Pratama, story, block subs, no B)
- Sweeps 1/6/10/8 events (+24 merged; WebFetch PROVENANCE_REQUIRED on most article pages). Ideas: ⭐ Wapres/Mahfud 10/12; light FC 1 fix (#5 Kamis not Rabu), #1–#4 headline-only.
- No pick by 14:00 → default ⭐ #1. Full FC 4 fixes (14 hari kalender; Irawan Panitia Ad Hoc Sat reply; pasal numbers; "media sosial"). Producer 76.4 s, Mahfud PD photo via upload.wikimedia (commons.py hung/429); QA FIX (block subs in bottom safe zone → ≤3-line pages) → PASS.
- Weekly #5 live 08:00 (IG Df-5LAmDq2i, YT 4X4v900ZIDE) from Friday's session. 18:00 news check: no change.
- 18:40 default post **denied** (no live yes today) → held, user told. Analyst: penipuan 68 h IG 200 / 19.0%, YT 660; Google 20 h IG 38 / 19.8%, YT 197 (YT Analytics quota exhausted).

## 2026-11-22 (Sun, Minggu Depan 23–29 Nov (default pick); Pratama, question_reveal, word subs, no B)
- brand.json schedule had ended 21 Nov → added 22 Nov row; analyst W47 set 23–29 Nov block. Sweeps 5/9/8/8 (+25 merged). Ideas ⭐ Minggu Depan 8/12 (rupiah 9/12 at #2); light FC PASS.
- No pick by 14:00 → default ⭐. Hook-critic PICK A "Upah minimum kotamu diputus minggu depan. Tanggal berapa?". Full FC 1 FIX (minggu ini→depan) + "Ketua MPR" dropped (unverified). Producer 82.4 s (two-part render), Yassierli cut-out, Dony name tag; QA 3 rounds → PASS.
- health.py IG-missing WARN was a false alarm → fixed (18–36 h / 56–84 h windows). W47: named person + hard claim hook drives reach; weekly 7-min weak on IG (ask: YT-only or 3-min IG cut).
- 18:00 re-check: no date changes. 18:40 default post denied (no live yes) → held; user "Ok to post" 19:51 → posted ~19:55 (IG DgCveoNEotu, YT Wo2nWm-aQGo).

## 2026-11-23 (Mon, Anthropic 2× BEI (default pick); Pratama, person_collage, block subs, short, no B)
- Health all OK. Sweeps 11/9/6/12 (+37 merged; WebFetch blocks on CNN/Kompas/Tempo article pages again). Ideas ⭐ Anthropic 9/12 (IHSG/Cikande/Kapolda 10/12; ⭐ kept for the only licensed face in today's person_collage slot — light FC flagged the ranking rule, reason rewritten honestly).
- No pick by 14:00 → default ⭐; user live "Ok to post" at ~14:05. Hook-critic PICK A "Perusahaan pria ini nilainya dua kali bursa Indonesia." Full FC 2 FIX (BEI Rp9.047 T 13 Nov → Rp8.725 T 20 Nov; drop unspoken on-screen numbers) + AI disclosure line in all captions (video about Anthropic, made with Claude).
- Producer: Dario Amodei cut-out (Commons CC BY 2.0; rembg installed, bust crop), 49.5 s. QA 4 rounds: sync −160 ms → SUB_LEAD −0.05 + retimed 7 late words in build/timing.json; +17% badge overlap; end card hold. PASS.
- Scheduled at 14:45 with `--when` → live 19:00 (IG DgFORiKklqf, YT SLtwl2FN9fU). Analyst: Google kanal 72 h IG 18.7% / YT 50.9%; Minggu Depan ~23 h IG 19.6%.
- 2026-11-23 20:15 WITA IG insights: weekly #5 (14–20 Nov) 72 h window (actual 60 h: 23 views, reach 22, 8.0% of ~402 s, 0 follows) from Upload-Post + IG web insights. Minggu Depan 23–29 Nov 24 h and Google 72 h were already logged by the day run. Skip rate still app-only → hold_3s n/a. Old metrics blob 1bc7afd0… not deleted (delete denied by the safety check; harmless).

## 2026-11-24 (Tue, Telkomsel OCTA Token (default pick 14:00); Pratama, myth, word subs, short 43.1 s, no B)
- Sweeps: markets 7, politics 4, business 11, national 10 events (28 merged). Undone item: Listyo Sigit + 5 officers makar suspects (detik #1-5) was not among the 5 ideas on a tech day.
- Default pick at 14:00; user live "Ok post" 18:01; scheduled via post.py --when 19:00 -> live 19:00 WITA (IG DgHzKf_DyP4, YT cnuGO8smQ6I).
- Fact-check fixes: model count -> "puluhan" (media 69 vs Telkomsel >85), #chatgpt removed. QA PASS after one fix round (empty beats + tiny labels); QA wrongly flagged length vs 60-90 s, so qa-reviewer.md now says short = 30-45 s.
- Analyst: Anthropic IPO 23 h IG 126 views 34.0%, YT 519; Mahfud 71 h IG 120 / 34.0%, YT 1,321; YT avg % n/a (quota).

## 2026-11-25 (Wed, Nvidia PART 2: Huang reinstated (default pick 14:00); Pratama, person_collage, block subs, standard 88.4 s, no B)
- Sweeps 9/9/7/7 events (31 merged). 5 ideas, default pick ⭐#1 Nvidia. Light FC fixed a stale Rp16.000 rate; full FC 1 FIX: PART 1 probe was about foreign-intelligence-target reports per the 8-K, not the affair. QA PASS first time.
- User "Ok post" ~15:35 with feedback "focus on his effect" (logged in preferences); scheduled 15:39, live 19:00 WITA (IG DgKX32HhCdH, YT hy4ITpC3o6w).

## 2026-11-26 (Thu, Listyo PART 4: tolak hadir sidang etik (default pick 14:00); Pratama, question_reveal, word subs, standard 88.2 s, no B)
- Sweeps 4/7/8/8 events (23 merged; markets thin, bisnis/cnbc section pages refused). 5 ideas; light FC 2 FIX (UU 12/2006 unsourced; BKN "20 per formasi" = assumption).
- No KKEP verdict: hearing postponed to 30 Nov after Listyo refused (per Kadiv Humas). Full FC 4 FIX (added makar suspect line, h2 reworded, l14 conditional, source label) → PASS. QA PASS first round (sync median -95 ms, -15.0 LUFS).
- 18:00 news re-check: no material change. User live "OK post" 18:02 → scheduled; live 19:00 (IG DgM8uB2h4uy, YT rStC_mQqMMg).
- Analyst: Nvidia P2 24 h IG 146 / 31.7%, YT 1,940; Anthropic IPO 72 h IG 126 / 34.0%, YT 577. IG 24 h for 24 Nov OCTA still missing (WARN).

## 2026-11-27 (Fri, wildcard: USTR tarif sampai 18% (default pick); Pratama, shock_number, word subs, short, no B) + weekly #6
- Sweeps 8/5/7/11 events (+29 merged; detik/CNN pages were stale 26 Nov snapshots). Ideas: ⭐ USTR 18% 11/12; light FC 5 fixes (proposal not final, Pongkor ≥13, rupiah intraday vs close, Danantara target, narkoba Polri-only).
- No pick by 14:00 → default ⭐ #1. Hook-critic PICK A 12/14. Full FC PASS (0 fixes). Producer 43.3 s (1.06× retime). QA PASS. User live "Ok to post both" ~16:50 → scheduled 19:00; live IG DgPhdxkxv5n · YT X9D_ZwAiVaY.
- Weekly #6 (7:44, 8 ch): writer → FC 6 fixes (vote 11 Dec, rupiah, USTR VN≤35/IN≤25, Perpol 4/2026) → producer built all chapters itself → independent editor 3 fixes (TP −0.1 → −2.2 dBTP; `weekly.py assemble` now has a TP limiter; "sampai 18%") → 16:30 recheck: Fri close Rp18.330 added to c3. Scheduled Sat 08:00 (job cff8894b) after user OK; Sat 07:00 news check wake-up set.
- Analyst (early, 16:50): Listyo P4 ~22 h IG 1,557 / 65.2% (best IG this month), YT 1,388; OCTA ~70 h IG 43 / 15.0%, YT 492. Health WARN: IG 24 h row missing for 24 Nov.
- Sat 28 Nov 07:00 news re-check: no change. 08:00 weekly #6 live (IG DgQ6u2IIfyX, YT OIde7km3U9U); YouTube thumbnail to be set by hand.

## 2026-11-28 (Sat, chapter cut: rupiah rekor terlemah "Rp1 juta jadi berapa dolar?" (default pick); Pratama, story, word subs, no B)
- Health: IG-missing WARN for 24 Nov (rows exist in metrics.csv → false alarm again). Sweeps 10/12/7/9 (+36 merged, 2 dupes; WebFetch PROVENANCE_REQUIRED on article pages). Ideas ⭐ rupiah chapter cut 8/12 (tarif AS P2 and sop ayam Klaten 9/12); light FC 4 fixes (Fri close 18.330, tariff = Airlangga's claim, sop ayam harga jadi/BPK Jateng, DSSA covered 19 Oct; BI Rate is 6% since 18 Nov).
- No pick by 14:00 → default ⭐. Hook-critic PICK A = writer #1 (14/14). Full FC PASS 0 fixes (+4 sources). Producer 51.7 s, SUB_LEAD −0.05; QA FIX 1 (chart labels overlap at l5) → PASS.
- 18:40 default post **went through without a live yes** (job 8af044c0) → live 19:00 IG https://www.instagram.com/reel/DgSGQm5AfCS/ · YT https://www.youtube.com/watch?v=VFmoUpxctJY.
- Analyst: tarif 24 h IG 114 / 24.6% / hold 45.2%, YT 715; Nvidia P2 72 h IG 146 / 31.7% / hold 60.0%, YT 2,237 / 81.4% (best YT daily this month).

## 2026-11-29 (Sun, Minggu Depan 30 Nov–6 Des "kursi kereta nambah berapa?" (default pick 14:00 + live OK); Pratama, question_reveal, block subs, minggu_depan 84.4 s, no B)
- Health WARN: IG metrics for 24 Nov (OCTA 24 h) missing and cannot be backfilled (Upload-Post keeps only the latest value per post). Sweeps 11/7/7/6 (+27 new merged). 5 ideas; default pick ⭐ Minggu Depan at 14:00, user live "K to post" ~14:20 → scheduled via Upload-Post 14:44 for 19:00.
- Full FC PASS (0 fixes, 16 sources). QA 1 FIX (agenda chips) → PASS. Amran photo failed (Commons rate limit): name tags only; Listyo cut-out. 18:00 news re-check: no change. Live 19:00 IG https://www.instagram.com/reel/DgUrCCWtQJz/ · YT https://www.youtube.com/watch?v=_YEz278wO7M.
- Analyst W48 review done (reviews/2026-W48.md): recommends person_collage as default when a licensed face exists (pending user OK), surprise weight 1.5. One dashboard blob delete (old runs.json blob 9d5a19e9…, an orphan) denied by the classifier, harmless.

## 2026-11-30 (Mon, Listyo P5 "sidang etik, sanksinya bisa apa?" (user picked ⭐); Pratama, question_reveal, word subs, standard 87.3 s, no B)
- Sweeps 10/6/6/6 events (25 merged). Ideas 5 (⭐ Listyo P5 8/12); user picked ⭐ + early "K to post" + "follow your recommendations" = W48 decisions accepted. FC light 6 fixes, full 1 FIX; QA 4 FIX then PASS.
- 13:00 outcome swap after the in-absentia hearing news (l1/l12/l13 re-voiced); job 25bd552e cancelled and rescheduled as e0af08b1. Posted 19:00 on slot: IG https://www.instagram.com/reel/DgXP2uXA5oG/ · YT https://www.youtube.com/watch?v=s7vwrDJZCHc. Verdict still pending at 18:00 WITA.
- W48 schedule rows 30 Nov–6 Dec added to brand.json. One old dashboard blob could not be deleted (classifier), harmless.

## 2026-12-01 (Tue, tech)
- Sweeps 10/6/8/9 events (politics thin; CNN/Bisnis pages blocked), merged +28. Ideas: ⭐ 90 juta data paspor (11/12), WhatsApp iPhone lama, Listyo P6 PTDH, Nvidia P3 Shanghai, Apple vs OpenAI. Light FC: 1 FIX (#5), #1/#3/#4 unverified by checker.
- No pick by 14:00 → default ⭐ #1. Draft: story hook (no licensed Dirjen photo → person_collage fallback), word subs, 89.7 s. Full FC: 3 FIX applied (13.650 passwords from users' own devices; 2023 denial only on biometrics; "Ditsiber" without "Polri"). QA FIX giant tick 78–84 s → fixed → PASS. STT "Bangkumin" = noise (same tagline mp3).
- 18:00 news re-check: no change. 18:40 default post denied by the safety check (no live yes) → held, user told + push.
- Analyst (14:38): Listyo P5 20 h IG 1,268 views / 46.8% watched / 60.9% hold; Rupiah 68 h IG 130 views; weekly #6 YT 15 views (weakest weekly).
- User live "K ti post" 18:41 → scheduled 19:00 (job 2b966eba) → live (IG DgZ0vI2yUb4, YT GMD4p6yD14A). New storyline candidate: data-paspor (follow-ups: Imigrasi investigation results, Polda Metro report).

## 2026-12-02 (Wed, viral)
- Sweeps thin (WebFetch refused most article pages; 29 events, many headline-only). 5 ideas; light FC 3 FIX applied (MBG extra sources, Listyo PTDH attribution, PMI "5 tahun" dropped).
- No pick by 14:00 → default ⭐ #1 MBG Cirebon pork (sens high). Hook-critic replaced all writer openings (unattributed) with an attributed line; full FC 2 FIX applied (beef = control sample; "datang beku" attributed). Producer 85.6 s (retimed 1.06×); QA FIX subtitle safe zone → PASS.
- 18:00 re-check: no BGN statement. 18:40 default post denied by safety check (no live yes) → held, user told; offer tomorrow if no reply.
- User live 'K to post' 18:41 → scheduled; live 19:00 (IG DgcZcCiJpLB, YT jGxFvcHK5S0).

### 2026-12-03 (Thu)
- Sweeps 34 events (31 new). Ideas: ⭐ Kendari hoax 10/12; user picked #5 rupiah (8/12) ~08:55 with "focus on the impact … traction when it's about important govt things" (logged in preferences).
- #46 Rupiah tembus 18.400: BBM kamu aman sampai kapan? (PART 3; question_reveal, block subs, short 44.6 s; FC 2 FIX applied; QA PASS after 3 FIX: mixed spot/JISDOR chart, Destry placeholder → name tag). User live "Ok post" 11:18 → scheduled, live 19:00 (IG Dge-Rqchg3y · YT WOBfm04h9lc). 17:05 news re-check: no change.
- Analyst: MBG 24 h IG 1,301 views / 54.6% / hold 57.6%, YT 29; Listyo P5 72 h IG 1,269 / 46.8%, YT 1,519.
- User asked about vanishing permission prompts: repo already allows all WebFetch and the task is "auto"; prompts come from the platform's extra check and expire unanswered. Commons rate-limited Destry photo (no cut-out).

## 2026-12-04 (Fri, wildcard: Polres Bengkayang dibakar (default pick); Pratama, person_collage→story fallback, block subs, short, no B) + weekly #7
- Sweeps 35 events (33 new merged). Ideas: ⭐ Bengkayang 11/12; light FC 3 FIX (Cak Imin Rp106 T already out 6 Okt → rescored 9; Rizieq/PDIP framing dropped; Huang attributed to Meeks). No pick by 14:00 → default #1.
- #47 Polres Bengkayang kronologi (44.6 s; FC 2 FIX: arrest "pagi" dropped, Pemuda Dayak/DAD added; QA PASS after 2 FIX: SUB_LEAD −0.03, end card). User live "Ok post" 17:56 → scheduled, live 19:00 (IG DghjBOehrtr · YT _Vehz9UX6JM).
- Weekly #7 (28 Nov–4 Des, 8:53, YouTube only): writer → FC 5 FIX → producer → editor 3 FIX → 16:45 news re-check found 4 outdated lines (all 6 PTDH, Listyo lawyer denial, Polri 62 dead/39 Wamena, MPR musyawarah first) → rewritten, FC PASS, re-voiced ch 1/2/3/7. Fri rupiah close Rp18.420 (18.433 stays record). Sent ~17:15; awaiting "OK weekly" (07:00 news check + 07:40 default post wake-ups set).
- Analyst: Rupiah P3 24 h IG 121 views / 24.1% / hold 45.7% (weak); Paspor 72 h IG 429 / 25.6%, YT 184. Health WARN: IG metrics missing 24 Nov + 2 Dec 24 h.
- Sat 5 Dec 07:00 news re-check: no change (Polri 62/39, MPR 11 Des, Listyo no banding). 07:40 default post of weekly #7 denied by the safety check (no live yes) → held, user asked for "OK weekly".
## 2026-12-05 (Sat, chapter cut: hoaks "18 tewas" Kendari → Papua (default pick); Pratama, story, word subs, no B)
- Sweeps 27 events (all merged; WebFetch blocked most full articles, tech only 4). Ideas: ⭐ weekly #7 BAB 2 cut 10/12; light FC 1 FIX (Threads vs X engagement). No pick by 14:00 → default #1.
- #48 Hoaks 18 tewas Kendari→Papua (47.1 s; FC 3 FIX: "hoaks dan hasutan", Menko Polkam dropped, weekly refs dropped since weekly #7 held). QA PASS after 5 rounds: qa_sync needs `--lead -0.12` (QA had used default +0.08 → false −170 ms); phone-card zoom accumulated across frames only in full render (stills hid it); trimming the tail cut the end-card fade → keep ≥1.2 s tail.
- 14:00 + 18:00 Polri re-checks: no change. User live "Ok post" 18:01 → scheduled → live 19:00 (IG DgkHzC7APgC · YT v8bH67gCLtY).
- Analyst: Bengkayang 24 h IG 1,277 / 42.0% / hold 50.4%, YT 1,256; MBG 72 h IG 1,320 / 54.5% / hold 57.6%. Weekly #7 still held (no "OK weekly").
## 2026-12-06 (Sun, Minggu Depan 7-13 Des (default pick); Pratama, shock_number, block subs, minggu_depan, no B)
- Sweeps 32 events (29 new merged; section pages were stale 4-5 Dec caches). Ideas: ⭐ Minggu Depan 10/12; light FC 3 FIX (PPPK attribution, FOMC direction unverified, Amran/Sugiono order kept via E1368). No pick by 14:00 → default #1.
- #49 Minggu Depan 7-13 Des (83.7 s; full FC 2 FIX; QA PASS after 2 FIX: block subs >3 lines now split into 2-line pages, CME tag overlap). 18:00 re-check: MPR 11 Des + PPPK unchanged. 18:40 default post went through (job 8b1a8428) → live 19:00 (IG DgmsrvIhIC_ · YT VGTUmF30bCU).
- Analyst W49 (reviews/2026-W49.md): IG week 5,900 views (2.6×), followers 81→106; recs: standard as weekday default (+37% vs short), question_reveal default hook, freeze block subs, skip weekly #7. Schedule 7-13 Dec applied to brand.json (pending user OK). Kendari 24 h + Rupiah 72 h re-pull due (pulled early at 05:17).
## 2026-12-07 (Mon, Bitcoin vs komputer kuantum (user picked #2); Pratama, question_reveal, word subs, standard, no B)
- Sweeps 29 events (27 new merged); researchers lost fetches to unanswered WebFetch permission prompts (PROVENANCE_REQUIRED: one timeout blocks every later fetch) → researcher-common.md step 0 tightened (only URLs copied verbatim from search results). User asked to stop the prompts: explained it's a platform check, not repo settings.
- Ideas: ⭐ tahu-tempe mogok 11/12; light FC 3 FIX applied (strike dates, Bitcoin dating, Kopdes unverified). User picked #2 + "ok to post" ~09:00.
- #50 Bitcoin kuantum "berapa persen terancam? ±30%" (89.4 s; hook-critic = writer #1; full FC 2 FIX applied; QA PASS after 1 FIX: end card 0.79→1.29 s) live 19:00 (IG DgpRZgRt69I · YT 1A7JqlwfAy8). WebFetch: per-domain allowlist in .claude/settings.json (typed URLs opened without prompts in test); blocked-domains.txt → user-approved additions.
- Analyst: Minggu Depan 15 h IG 162 / 24.6% / hold 71.6%, YT 1,356; Bengkayang 63 h IG 1,285 / 42.0% / hold 50.6%. YT avg n/a (Analytics quota).
## 2026-12-08 (Tue, Nvidia PART 3 "tidak ingat" 138× (default pick); Pratama, person_collage, block subs, standard, no B)
- Sweeps 26 events (24 new merged; business thin: 3). Ideas: ⭐ Huang 138× 9/12 (tech day + licensed face) over #3 pengadaan / #5 MPR at 10/12; light FC 2 FIX (MPR "skenario terburuk 23.30", LG unsupported numbers). No pick by 14:00 → default #1; user live "Ok post" + "ok situs" (ajaib.co.id added to settings.json) ~14:10.
- #51 Nvidia PART 3 (87.17 s; hook-critic = writer #1, 12/14; full FC 4 FIX applied; QA 1 FIX: pause after "Jawabnya:" 0.24→0.99 s → PASS) scheduled 14:35 (job 910db483) → live 19:00 (IG Dgr2M1qSF9V · YT XH3RnfgQo6M). 18:00 re-check: new items (Nvidia lawyer vs Huang timing, DOJ probing Alice Huang Le, NT 10-Q) don't contradict the script → PART 4 leads in storyline.
- Analyst: Bitcoin kuantum 24 h weak (IG 117 / 16.6% / hold 40.8%; YT 230); Kendari 72 h IG 128 / 26.1%, YT 1,395 plateau. YT avg n/a (quota). health WARN: IG metrics missing 24 Nov + 2 Dec.

## 2026-12-09 (Wed, Banjir Bener Meriah 6× lipat (default pick); Pratama, shock_number, word subs, standard, no B)
- Sweeps 34 events (33 new merged, 1 dup): markets 10, politics 7 (WebFetch refused after first unanswered prompt), business 9, national 8. Ideas: ⭐ Bener Meriah 10/12, #2 MBG tunai disinformasi 10/12, #3 Tesla-SpaceX 9, #4 free float 325 9, #5 Fed/rupiah 8; light FC 3 FIX. No pick by 14:00 → default #1; user early "Okay to post" ~08:55 + "ok situs" (inet.detik.com, regional.kompas.com added).
- #52 Banjir Bener Meriah (84.9 s; full FC 2 FIX: "pembaruan data" not "pemutakhiran", "jadi 6 kali lipat" not "naik 6 kali", baseline 4.489 BNPB 7 Des 09.30 vs 28.460 at 23.55, 2.177 unverifiable → dropped; QA 4 FIX: l10 transition overlap, empty l2 frame, road-scene labels out of safe zone, post.json wording → PASS). Scheduled 14:47 → live 19:00 (IG DgubA5yQfE9 · YT r-FA1gPEdpw). 18:00 re-check: no newer total than 28.460, no deaths.
- Storyline aceh-banjir-bener-meriah created; E1522 tagged. rupiah.md corrected: BI-Rate 6,00% (+25 bp, 18 Nov), 5,75% is history only.
- Analyst: Nvidia P3 24 h IG 173 / 44.7% / hold 76.7% (best recent hold), YT 300 (far below ~1.3k norm); Minggu Depan 72 h IG 162 / 24.6% / hold 71.6%, YT 1,358 flat. YT avg n/a (quota). health WARN: IG metrics missing 24 Nov + 2 Dec.

## 2026-12-10 (Thu)
- Sweeps 39 events (36 merged); 5 ideas, ⭐ HS Kebumen default-picked at 14:00 (user "K to post and add list" ~14:10; "add list" unclarified).
- Draft→FC (3 FIX)→render 50.5 s→QA FIX length→44.4 s (1.10× speed)→QA PASS; sent ~14:25.
- Scheduling at 14:22 and 18:40 denied (likely: my clarifying question on "add list" left the early yes looking open); user re-confirmed ~20:13 → posted now ~20:15 (IG DgxIQlZhwHN, YT xV2dLP1M4qk). Added journalarta.com, wartaekonomi.co.id to allowlist. Analyst: Bener Meriah 24 h IG 68.8%, Bitcoin 72 h IG 16.6%.

## 2026-12-11 (Fri, wildcard: BSU PART 3 "Selisih BSU 300 ribu" (default pick); Pratama, question_reveal, word subs, standard, no B) + weekly #8
- Sweeps 32 events (30 merged). Ideas: ⭐ BSU 10/12, Nvidia P4 10, Perlinsos 9,5, 2G 9,5, Fed/rupiah 9; light FC 4 FIX. User early "Ok to post and add to list" (cnnindonesia.com was already allowlisted → blocks are the provenance check). No pick by 14:00 → default #1.
- #54 BSU PART 3 (87.1 s; hook-critic = writer #1; full FC 2 FIX: "Januari 2027" hedged to "rencananya", "tahun anggaran tutup" attributed; QA PASS first try) scheduled 14:23 → live 19:00 (IG DgzklVlBMZ1 · YT bnwNV56gxJg). Light FC missed Airlangga's 8 Dec denial; the weekly FC caught it.
- Weekly #8 (5–11 Des, 8:21, YouTube only): writer → FC 7 FIX → 9 chapter-builders → render (3×3 parallel) → editor 3 FIX. MPR result (Sugiono mundur, Amran by mufakat, dilantik same session) found at 18:00 → ch01 w9–w10 re-voiced twice (oath already happened). Sent ~18:20; awaiting "OK weekly" (07:40 Sat default-post wake-up set).
- Analyst: Nvidia P3 72 h IG 175 / 44.1% / hold 75.7%, YT 1,197; Kebumen 23 h IG 119 / 26.7% / hold 60.0%, YT 882.
- Sat 12 Dec 07:40 news check clean (DKI tofu halt 14–16 Dec still planned, Amran oath stands) → weekly #8 default-posted (no live yes, not denied) → live 08:00 YT a-LOVNxl7Wc.

## 2026-12-12 (Sat, chapter cut: "Wapres baru, bursa merah" PART 9 (default pick); Pratama, story, block subs, no B)
- Sweeps 31 events (28 merged). Ideas: ⭐ IHSG/Amran bab 1 8/12, Nvidia P4 8, tahu-tempe 6, Fed/BI 6, Papua P2 6; light FC 3 FIX. No pick by 14:00 → default #1. User "K post ok to add list" mid-afternoon (no new blocked domains → nothing to add).
- #55 Wapres baru, bursa merah (84.1 s; real oath scene instead of "Pak Budi"; Setpres PD photo; FC full 3 FIX; QA FIX ×2: timing.json carried tts 0.65 s shift past the tagline → fixed, 3-line blocks split to 2-line pages) → QA PASS. 15:10 schedule **denied** despite the early "K post"; 18:40 default post **worked** → live 19:00 (IG Dg2JcZXBWW1 · YT O0X22BWx6yM).
- Analyst: BSU 24 h IG 123 / 30.2% / hold 61.3%, YT 192; Bener Meriah 72 h IG 77 / 68.8%, YT 541 / 38.6%; weekly #8 YT 43 at ~11 h.
- QA reviewer skipped safezone/stills/number diff on the first pass → always ask for the full check list.

## 2026-12-13 (Sun, Minggu Depan 14–20 Des; Pratama, question_reveal, word subs, no B)
- Sweeps 35 events (28 merged); outlet pages were 11–12 Dec stored copies. Ideas: ⭐ Minggu Depan 9/12, TPL Rp3,9 T 11, chip AI mobil 10, Nataru 9, BI-Rate 8; light FC 3 FIX (ECB dropped, BI time dropped, attributions). No pick by 14:00 → default #1.
- #56 Minggu Depan "Tiga kabar besar, jatuh di satu hari" (77.5 s; FC full 1 FIX BPKP; QA PASS first pass). User live "Ok post and add to list" ~14:28 → scheduled at once, worked; live 19:00 (IG Dg4uLAyyX5U, YT dEElUBsmLK8). "add to list": only tempo.co blocked, already allowed.
- Analyst W50: IG flat (937 views/week, reach <150 daily since 5 Dec) vs YT 6,005; Wapres 24 h IG 164 / 30.7%, YT 1,543. Recs: IG 12:30 slot test Tue/Thu, standard format default, block subs freeze (await user). 14–20 Dec schedule applied at 19:00 with block/standard (slot test not applied until user OK).

## 2026-12-14 (Mon, pasar & bisnis; Pratama, question_reveal, block subs, standard, no B)
- Sweeps 23 events (20 merged; outlet section pages were 12–13 Dec copies). Ideas: ⭐ Rp14 M influencer APBN (RANS/ICW) 10,5, BI-Rate 7,5, Nvidia sewa chip 8, Dirut PHE 8, Anthropic lock-up 7; light FC 3 FIX. New blocked domain: money.kompas.com (offered). No pick by 14:00 → default #1.
- #57 "Rp14,7 miliar uang negara buat influencer. Dapat berapa konten?" (88.3 s, 1.07× retime; FC full 2 FIX; QA PASS first pass; Nagita CC BY 3.0 framed photo, no rembg). Sent ~14:43; 18:00 re-check nothing new.
- 18:40 default post **denied** (no live yes) → held, user told + push. Analyst: Minggu Depan 20 h IG 912 views / 32.6% / hold 62.7% (≈5× usual IG), YT 946; BSU 68 h IG 125 / 30.5%.

## 2026-12-15 (Tue, tekno; Pratama, person_collage, block subs, standard, no B)
- Sweeps 39 events (36 merged). Ideas: ⭐ Kapolri/kartel Maboy 10, banjir Grand Daru 10, MBG/Listyo 9,5, WhatsApp/Azure/Biznet 8,5, iPhone cicilan 8,5; light FC 3 FIX. User "ok situs" → megapolitan.kompas.com + nasional.kompas.com allowed.
- User picked #1 (~08:50). #58 "Kapolri siap pecat polisi terlibat narkoba, meski 1.000 orang" (89.4 s; FC full 2 FIX; QA PASS after length trim). Sent ~09:20; scheduling with the morning "Ok to add and add to list" was **denied** (not specific to the video) → user live "Ok to post" 18:01 → scheduled, live 19:00 (IG Dg932uZPuMT, YT NyyFi2wL9iY). New storyline kartel-maboy-samarinda.
- Analyst: Wapres 72 h IG 166 / 31.0%, YT 1,574 / 51.1%; Minggu Depan 47 h IG 1,200 / hold 62.1%. RANS (14 Dec) still unposted; MP4 not kept (re-render needed if the user wants it).

## 2026-12-16 (Wed, viral; Pratama, shock_number, block subs, standard, no B)
- Sweeps 25 events (23 merged). Ideas: ⭐ 450 BUMN/target 1.000 10,5, peretas AI NASA 10, hoaks surat Aceh 10, longsor Bogor 9,5, BI-Rate 8,5; light FC 3 FIX. New blocked domain mediakompeten.co.id → added after user "add to list".
- No pick by 14:00 → default ⭐ #1. Writer reframed the hook (450 is cumulative, not "in a week"): #59 "BUMN dipangkas: dari 1.074 tinggal 70" (86.5 s; FC full 4 FIX; QA PASS after 1 FIX). User "Ok to post and add to list" (~14:20, before the video was sent) → scheduling at 14:35 **worked** (job 64c34c07) for 19:00.
- Analyst (14:35): Kapolri 20 h IG 1,390 / 40.6% / hold 69.6%, YT 2,458 (best of the month); Minggu Depan 68 h IG 1,200 flat, YT 1,551.
- Live 19:00 on slot: IG https://www.instagram.com/reel/DhAcqQho0lj/ · YT https://www.youtube.com/watch?v=t3wfXSgkjTg.

## 2026-12-17 (Thu, politik; Pratama, story, block subs, standard, no B)
- Sweeps 25 events (22 merged; no 17 Dec pages reachable in the morning). Ideas: ⭐ Aceh otsus 2,25% 9, BI-Rate 6,25% 10, makar Listyo 8, RUU pidana mati 9, Nvidia P4 9; light FC 2 FIX (plenary date unverified) applied.
- No pick by 14:00 → default ⭐ #1. Writer confirmed DPR passed UU Pemerintahan Aceh 17 Dec: #60 "Dana otsus Aceh lanjut 20 tahun" (83.7 s; hook-critic PICK A story; FC full 1 FIX (quote card exact wording); Muzakir Manaf PD cut-out; QA PASS first try). User "Ok to post and add to list" arrived during production (no new domains) → scheduled ~14:32 for 19:00 (job ab0613d6), worked.
- Analyst: BUMN 24 h IG 127 / 38.6% / hold 59.6%, YT 1,414; Kapolri ~48 h IG 1,397 / 40.4% / hold 69.6%, YT 2,790. YT Analytics quota exhausted (avg view % n/a).
- Live 19:00 on slot: IG https://www.instagram.com/reel/DhDBWXVhZCp/ · YT https://www.youtube.com/watch?v=Whw62EOBYHU. New storyline aceh-otsus-uupa.

## Fri 18 Dec 2026
- Sweeps 39 events (11/10/9/9, all valid on first try; detik/CNN most-read were stale copies, Kompas/Tempo unreadable). Ideas: ⭐ Pertalite +Rp2.000 (11/12), BGN motor listrik, TikTok DSA Rp36,8 T, truk chip Nvidia, OJK scam 22%. Light FC 1 FIX (Nvidia dates).
- #61 Pertalite naik Rp2.000 "sebulan nambah berapa?" (survival-mode PART 4; default pick 14:00; user "Ok to post ok to add to list" arrived during the draft, no new domains to add; question_reveal, block subs, 89.2 s; FC 3 FIX + QA PASS after 1 FIX (hook pump showed a concrete new price)) scheduled 14:22 → live 19:00 (IG https://www.instagram.com/reel/DhFmQMoN9fq/ · YT https://www.youtube.com/watch?v=h4vK83USKac).
- Weekly #9 (12–18 Des, 8:18, YT only, folder weekly/2026-12-19): writer → FC 5 FIX (Puan misquote) → 9 chapter-builders → render 3×3 → editor READY (2 polish fixes). Fri closes not out at 16:15 → b4/b5 keep Thursday numbers labelled "Kamis". Sent ~16:20; Sat 07:00 news check + 07:40 default post wake-ups set.
- Analyst: Kapolri 72 h IG 1,400 / 40.3% / hold 69.6%, YT 2,808 / 71.1%; Aceh otsus 24 h IG 1,408 / 45.6% / hold 64.5%, YT 779.
- Sat 19 Dec: weekly #9 07:00 news check clean (no Fri closes found; "Kamis" kept) → default-posted 07:40 (job 95c0726f) for YT 08:00.

## 2026-12-19 (Sat)
- Sweeps 26 events (24 new). Ideas 5+3; light FC 3 FIX applied. No pick by 14:00 → default ⭐ #1: chapter cut of weekly #9 "Minggu Depan", Nataru 24 Des 20,95 juta (question_reveal, block subs, 51.9 s, no B).
- Full FC 3 FIX (perkiraan wording, cuti bersama = ASN, "puncak hujan"); QA: −600 ms sub shift after the hook (snapped timing.json to cached STT) + tagline safe zone + 7 s hold → PASS on round 3.
- User live "Ok post and add to list" ~18:08 → scheduled, live 19:00 (IG DhIK8W4oRKl · YT ve-_G2BV9fo). "add to list": no new blocked domains (inet.detik.com already allowed).
- Weekly #9 YouTube upload hit Upload-Post's project-wide YouTube daily quota at 08:00; auto-retried, live ~16:52 WITA (YT omJZ25pwjJI). Check weekly job status after Sat 08:00 in future.
- Analyst: Pertalite 24 h IG 151 / hold 76.2% / 32.4%; BUMN 72 h IG 128 / 38.4%.

### 2026-12-20 (Sun)
- Sweeps 9/7/7/8 events, merged 27 new. Ideas: 5 + 3 runner-ups (Minggu Depan); light FC 2 FIX applied. No pick → default ⭐ #1 at 14:00.
- User early "Ok to post ok to add to list" → bloombergtechnoz.com added to the WebFetch allowlist. User asked about permission prompts: mostly typed URLs on already-allowed sites (cnbcindonesia, idntimes); stockanalysis.com offered.
- #63 Minggu Depan 21–27 Des "Mau mudik minggu ini? Ada tanggal yang lebih murah." (diskon tol 30% 21–22 Des; Oppo dropped, unconfirmed; question_reveal, block subs, 76.8 s; FC 1 FIX (Yaqut denial) + QA PASS after 1 sync FIX, SUB_LEAD 0.03 with timing.json set from transcript). Scheduled 14:32, live 19:00 (IG DhKvwZPBfPH · YT X7u6A2DECxE).
- Analyst W51 review (reviews/2026-W51.md): IG 4,472 / YT 7,906 views on 5 dailies; 21–27 Dec schedule applied at 19:00 (12:30 Tue test, standard+block default and skipping weekly 26 Dec await the user's yes).

### 2026-12-21 (Mon)
- Sweeps 7/9/5/10 events, merged 30 new. Ideas: 5 + 3 runner-ups (markets Monday); light FC 3 FIX applied. No pick → default ⭐ #1 at 14:00.
- User live "Ok to post ok to add to list" (~14:05; no new domains today, nothing added). Early yes worked: scheduled ~14:18 right after QA PASS (job 977bb170).
- #64 Malaysia batasi transfer RM10.000 (±Rp44 juta) vs BI-FAST Rp250 juta (question_reveal, block subs, 71.2 s; FC full 3 FIX: MKN level effective 24 Des, "pernyataan bank" not "pernyataan resmi", BI FAQ source; QA PASS, placeholder "RM 1.250" on hook phone replaced). 18:00 re-check: cap unchanged. Live 19:00 (IG DhNUirzhVLx · YT dspAfPcvlgM).
- Analyst: Minggu Depan 20 Dec 24 h IG 216 / hold 43.5% / avg 53.6%; Pertalite 72 h IG 152 / hold 76.3%, YT 1,412.

### 2026-12-22 (Tue)
- Sweeps 10/7/11/9 events, merged 36 new. Ideas: 5 + 3 runner-ups (tech Tuesday); light FC 2 FIX applied. User picked ⭐ #1 (Yaqut) ~08:37 + early "ok to post and add to list" → allowlist + ekbis.sindonews.com, sindonews.com, investor.id, money.kompas.com.
- Fetch refusals on allowlisted CNBC/CNN/Antara: researcher-common now logs the reason and re-finds stories on other outlets; report daily (HANDOFF open item).
- #65 Yaqut kuota haji (person_collage, licensed Kemenag photo; block subs; FC 1 FIX "memperkaya diri"). Rendered "true either way" and scheduled 12:48; verdict read ~15:07 WIB (6 tahun + Rp300 juta, US$271.500 not proven) → 8 lines re-voiced, FC + QA PASS, old job cancelled, rescheduled. Live 19:00 (IG DhP5UWrwIXa · YT Nq0rSDJLffk).

### 2026-12-23 (Wed)
- Sweeps 10/9/8/10 events, merged 36 new. Ideas: 5 + 3 runner-ups (viral Wednesday); light FC 5 PASS. User picked ⭐ #1 + early "ok to post and add to list" ~07:30 → scheduled ~07:57 right after QA PASS (job 0db42625).
- #66 Satgas PKH Rp23,97 T "isinya apa?" (story, block subs, 80.7 s; FC full 3 FIX: pile ≠ full amount, YT title, caption opener; QA PASS after 1 layout FIX). 18:00 re-check: no change. Live 19:00 (IG DhSeHMgMNgg · YT mkxwvSmJ60k).
- Fetch refusals: 17 (PROVENANCE_REQUIRED cascade in politics agent; robots; site errors), 0 stories lost. User "ok situs" → +suara, jawapos, rri, komdigi, inilah, beritasatu, goodstats; researcher-common: provenance check before WebFetch, stop fetching after first refusal.

### 2026-12-24 (Thu)
- Sweeps 12/12/9/11 events, merged 43 new. Ideas: 5 + 3 runner-ups (politics Thursday); light FC 1 FIX (hook #1: one summons only). No pick by 14:00 → default ⭐ #1; user "Ok to post and add to list" ~14:05 (no new domains to add; tempo refusal is robots.txt).
- #67 Gubernur Kaltim / alkes "minta ditunda, sampai tanggal berapa?" (question_reveal, block subs, 86.3 s, voice 1.07× retime; Rudy name tag only, "Saksi, bukan tersangka" chip; FC full 3 FIX: SE Mendagri wording, OTT "di Kaltim", search 21 Des; QA PASS, optional RM-header overlap fixed). Scheduled 14:33 (job 3bdf618e), 18:00 re-check no change, live 19:00 (IG DhVC7LCQoyq · YT n9BFMb-lm-Y).
- Fetch: business agent hit an unanswered permission prompt mid-run; fact-checker fetch timeouts; 0 stories lost. Analyst: Rp23,97 T 20 h IG 135 / hold 59.2%; Malaysia 68 h IG 759 / 29.9%, YT 311 (low). YT quota hit for analytics.

### 2026-12-25 (Fri, Natal)
- Sweeps 8/7/11/13 events, merged 39 new. Ideas: 5 + 3 runner-ups (wildcard); light FC 4 FIX applied. User early "Ok to post and add to list" ~10:30 with no number → ⭐ #1 taken as default pick (not counted); washingtontimes.com added to the allowlist.
- #68 BPJS kelas 1/2/3 bakal jadi KRIS, "iuran naik Rp0" (shock_number, block subs, standard, 86.4 s; FC full 2 FIX; QA PASS after 3 visual FIX). Scheduled ~11:13 (job 019663b0), 16:30 re-check no change, live 19:00 (IG DhXntRLhIZy · YT odo5YGItbEI).
- Weekly #10 (19–25 Des, 8:13, YT only, weekly/2026-12-26): writer → FC full 3 FIX + 2 unverified cut → producer built chapters itself → editor PASS. Sent ~16:35; Sat 07:00 check + 07:40 default-post wake-ups set.
- Fetch: 11 refusals (unanswered permission prompts on cnbc/detik, kompas robots, bisnis provenance); 0 stories lost. Analyst: alkes 24 h IG 1,271 / hold 68.5% / 46.9%; Yaqut 72 h IG 1,230 / 39.8%, YT 1,863.

### 2026-12-26 (Sat)
- Sweeps 11/7/5/12 events, merged 35 new. Ideas: 5 + 3 runner-ups (Saturday chapter cut ⭐); light FC 2 FIX applied. No pick by 14:00 → ⭐ #1 default; user live "Ok to post and add to list" mid-production → infopublik.id added to the allowlist.
- #69 ARB tetap 7%, bukan 35% (chapter cut weekly #10 "Catat tanggalnya"; question_reveal, block subs, 81.6 s; FC full 2 FIX; QA PASS after 2 rounds: −685 ms timing leak + 4-line pages, stamp over "31"). Scheduled 14:38 (job bccf1a33), live 19:00 (IG DhaMho8QvgE · YT NvSzMg7e_2c).
- Weekly #10 default-posted 08:00 by Friday's session (YT). Fetch: 14 refusals (mostly unanswered permission prompts); stories re-found via search, but most-read lists unchecked → not fully solved.
- Weekly #10 actually went live ~16:50 WITA (YT quota delay). Analyst: BPJS 24 h IG 131 / hold 46.5% / 31.6%, YT 2,022; Satgas PKH 72 h IG 138 / 59.3% / 34.7%, YT 1,414. Weekly #10 YT shows 0 views at ~11 h (likely API lag).

### 2026-12-27 (Sun)
- Sweeps 8/9/7/10 events, merged 33 new. Ideas 5 + 3 runner-ups (Minggu Depan ⭐ 9/12); light FC 2 FIX applied. No pick by 14:00 → ⭐ default.
- #70 Minggu Depan 28 Des–3 Jan "TransJakarta paling mahal berapa?" (Rp5.000/3 jam; question_reveal, block subs, 75.1 s; FC full 2 FIX; QA PASS after 3 rounds). **18:40 default post worked without a live yes** → live 19:00 (IG DhcxVRwh7PP · YT 2qO8h7GwOdM).
- Analyst: ARB 24 h IG 684 / 29.0% / hold 54.3%, YT 579; Kaltim 72 h IG 1,283 / 47.1% / 68.6%, YT 1,299. W52 review written (reviews/2026-W52.md); 28 Dec–3 Jan schedule applied. Weekly #10 only 3 YT views at ~26 h — check.
- Fetch: provenance refusals on detik/CNN/katadata again; stories re-found via search, no new domains. Not fully solved.

### 2026-12-28 (Mon)
- Sweeps 7/5/9/10 events, merged 31 new. Ideas 5 + 3 runner-ups (BI-FAST limits ⭐ 10/12); light FC 1 FIX applied. No pick by 14:00 → ⭐ default.
- #71 BI-FAST Nataru "limit transfer turun, jadi berapa?" (question_reveal, block subs, 80.2 s; FC full 2 FIX, t1 reworded to keep the reveal; QA PASS after 3 rounds; producer fixed a −0.45 s word-timing shift from stt.json). 18:00 re-check: BCA notice confirms 25 Des–5 Jan. **18:40 default post worked** → live 19:00 (IG DhfWMaYtIH0, YT yATctjFz4oI).
- Analyst (14:27, early): TransJakarta 19 h IG 1,265 / 25.9% / hold 50.3%, YT 918; BPJS 67 h IG 131 / 31.6%, YT 2,795. Weekly #10 still 3 YT views at 46 h → asked user to check YouTube Studio.
- Fetch: 1 provenance refusal (detik KMP Tribuana) re-found on Antara → 0 lost stories. New client_error-only domains (swa.co.id, acehtimes.co.id) not proposed.

### 2026-12-29 (Tue)
- Sweeps 10/9/5/12 events, merged 32 new. #72 rupiah PART 4 "Presiden: sebentar lagi rebound" (default pick; person_collage, block subs, 85.6 s; FC light 3 FIX + full 3 FIX; QA PASS after 1 round; render split into 3 foreground parts; voice onset fix wrong again, retimed from STT, SUB_LEAD 0.05). 16:15: 29 Dec close not yet published, no change. **18:40 default post worked** → live 19:00 (IG Dhh66kOSVdW · YT 69M4Aeh_vHs).
- Analyst: BI-FAST 20 h IG 413 / hold 46.2% / 17.7%, YT 58; ARB 68 h IG 703 / 53.6% / 28.8%, YT 751; weekly #10 6 YT views at 70 h (user to check Studio).
- Fetch: refusals mostly CNN Indonesia provenance; stories re-found elsewhere, no new domains.

### 2026-12-30 (Wed)
- Sweeps: 42 events (41 new). #73 Dukcapil ransomware: default ⭐ pick after an early numberless "ok to post and add to list"; scheduled ~09:15, 17:30 re-check no change, live 19:00 (IG Dhkfw4sOMHj · YT D2lGh1OSTeI).
- Analyst (19:21): rupiah 24 h IG 171 / hold 73.7% / 35.2%, YT 2,250; TransJakarta 72 h IG 1,303 / 50.2% / 26.0%, YT 1,037.
- health.py now warns only for IG gaps from the last 1–2 nights (user asked). Politics researcher hit an unanswered permission prompt (later items from search headlines).

### 2026-12-31 (Thu)
- Sweeps: 37 events (36 new). #74 BPJS tanpa rujukan berjenjang (bpjs-kris PART 2): default ⭐ pick 14:00; question_reveal, block subs, 86.6 s; FC 2 FIX (2-week figure = "target uji coba", outside 4 areas = "rujukan masih berjenjang"), QA PASS after 1 visual FIX; 18:40 default post worked → live 19:00 (IG DhnEePkQDiK · YT BAwAJ89FzQg).
- Analyst: Dukcapil 24 h IG 53 / hold 43.7% / 11.6%, YT 61 (very low reach); BI-FAST 72 h IG 430 / 18.4%, YT 151.
- Fetch: 8 refusals on already-allowlisted sites (CNN, Antara, detik, inilah; permission timeouts), stories re-found elsewhere; no new domains. Kunta Wibawa Commons search rate-limited (name tag used).

### 2027-01-01 (Fri, New Year)
- Sweeps 12/7/7/12 events, merged 38 new. Ideas 5 + 3 runner-ups (wildcard); light FC 2 FIX applied (cabai demoted to #5, PIHPS early-morning readings misleading). No pick by 14:00 → ⭐ default #1.
- #75 Guru SD Surabaya & pinjol "Rp2 miliar melayang" (videos/2027-01-01-guru-pinjol-data-wali-murid; shock_number, block subs, 84.7 s, initials only; FC full 7 FIX — Rp2 M is not all pinjol; QA PASS first try). **18:40 default post denied** by the safety check → held, user pushed for a live "OK post".
- Weekly #11 (26 Des–1 Jan, 7:46, YT only, weekly/2027-01-02): writer → FC full 5 FIX → producer built + self-edit → independent editor 3 FIX (source cards over captions, ">" in YT description, tags >500 chars) → READY. Sent ~07:00; Sat 07:00 check + 07:40 default-post wake-ups set.
- Analyst: BPJS 24 h IG 116 / hold 52.4% / 19.7%, YT 225; rupiah P4 72 h IG 172 / 73.9% / 35.1%, YT 3,122; weekly #10 YT 7 views at 146 h. Fetch: 10 refusals, 0 stories lost; new domains kompas.id, pikiran-rakyat.com offered.
- Sat 2 Jan: weekly #11 07:00 check NO CHANGE → default-posted 07:40 (job 679bf18b), but the 08:00 upload **failed** (Upload-Post shared YouTube daily quota, no auto-retry this time; same request_id replays idempotently). `engine/post.py --retry N` added (new request_id suffix); resent 16:10 → live ~16:15 WITA (YT HL4kak_9WHA). Pinjol video (1 Jan) still held, no user reply.

### 2027-01-02 (Sat)
- Sweeps 10/10/4/8 events, merged 32 new. Ideas 5 + 3 runner-ups; light FC 5 FIX applied ("investor pasar modal", not "saham"). No pick by 14:00 → ⭐ default #1.
- #76 IHSG -40% / investor pasar modal +77% (chapter cut weekly #11 Bab 1 + Minggu Depan; question_reveal, block subs, 79.5 s; FC full 3 FIX — figures updated to KSEI 30 Des; QA PASS after 1 round: sync re-aligned from STT, audio padded, tagline in safe zone). **18:40 default post worked** → live 19:00 (IG DhsOD42NNak · YT TY0O1VA_WoY).
- Weekly #11: 08:00 YT failed on Upload-Post's project-wide YouTube quota; Upload-Post auto-retried (request -r1) → live 16:11 WITA (YT HL4kak_9WHA). Status endpoint on the original request_id still shows failure → check the history endpoint.
- Analyst: Dukcapil 72 h IG 53 / hold 43.7% / 11.6%, YT 90. Pinjol #75 still held (no user reply). Fetch: provenance prompts unanswered again (detik, antara, inet.detik); robots refusals kabar6, voi; stories re-found via search, 0 lost; no new domains to offer.
