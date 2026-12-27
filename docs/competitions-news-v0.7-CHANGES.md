# v0.7 – row-note changes (competition result rows)

Only `results[].notes` changed. Ranks, medals, marks, robots, teams, sources and all other fields are identical to the branch `competitions-and-news` (which is byte-identical to the v0.6 zip for all 33 competition files).

Rows changed: 203. Files changed: 15.

Paragraphs inside a note are separated by `||`.

## 1. `agibot-world-challenge-2026.json` (3 rows)

Rows: `agibot-world-challenge-2026-reasoning-to-action-1`, `agibot-world-challenge-2026-reasoning-to-action-2`, `agibot-world-challenge-2026-reasoning-to-action-3`

- **Before:** Offline final on the AGIBOT G2 humanoid (wheeled base) in Vienna. AGIBOT is in the Atlas as 'agibot' = A2-Ultra, a different robot line, so no robotId.
- **After:** Offline final on the AGIBOT G2 humanoid (wheeled base) in Vienna.

## 2. `beijing-humanoid-half-marathon-2025.json` (1 row)

Rows: `beijing-humanoid-half-marathon-2025-half-marathon-1`

- **Before:** Organization: 北京人形机器人创新中心有限公司. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 北京人形机器人创新中心有限公司.

## 3. `beijing-humanoid-half-marathon-2025.json` (1 row)

Rows: `beijing-humanoid-half-marathon-2025-half-marathon-2`

- **Before:** Organization: 松延动力. || Time not given in the Xinhua report used for the place. || Xinhua names the team; IT Home names the N2 model.
- **After:** Organization: 松延动力. || Time not given in the Xinhua report. || Xinhua names the team; IT Home names the N2 model.

## 4. `beijing-humanoid-half-marathon-2025.json` (1 row)

Rows: `beijing-humanoid-half-marathon-2025-half-marathon-3`

- **Before:** Organization: 上海卓益得机器人 (as reported by Chinese press). || Time not given in the Xinhua report used for the place. || Manufacturer attribution follows IT Home / 京报网-style coverage; confirm if used as a hard Atlas link. || 行者 / 卓益得 is not in the Atlas OEM list. || Confidence: medium (press).
- **After:** Organization: 上海卓益得机器人 (as reported by Chinese press). || Time not given in the Xinhua report. || Based on press reports.

## 5. `beijing-humanoid-half-marathon-2026.json` (1 row)

Rows: `beijing-humanoid-half-marathon-2026-half-marathon-1`

- **Before:** Start number / bib: 自主-009. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 自主-009.

## 6. `beijing-humanoid-half-marathon-2026.json` (1 row)

Rows: `beijing-humanoid-half-marathon-2026-half-marathon-2`

- **Before:** Start number / bib: 自主-011. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 自主-011.

## 7. `beijing-humanoid-half-marathon-2026.json` (1 row)

Rows: `beijing-humanoid-half-marathon-2026-half-marathon-3`

- **Before:** Start number / bib: 自主-008. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 自主-008.

## 8. `eth-hack-2026.json` (1 row)

Rows: `eth-hack-2026-hackathon-1`

- **Before:** The winning team's post names the team members; only the lead is used as team name here.
- **After:** The winning team's post names the team members.

## 9. `rek-0-2025.json` (1 row)

Rows: `rek-0-2025-main-event-1`

- **Before:** REK lists Justin Kan (Twitch co-founder) as winner of REK 0. Mike Kalil reports the bout vs UFC veteran Hyder Amil ended in a decision for Kan; other coverage describes a stoppage in round 3, so the method is not recorded here.
- **After:** REK lists Justin Kan (Twitch co-founder) as winner of REK 0. Mike Kalil reports the bout vs UFC veteran Hyder Amil ended in a decision for Kan; other coverage describes a stoppage in round 3, so the winning method is unclear.

## 10. `rek-1-2026.json` (1 row)

Rows: `rek-1-2026-main-card-1`

- **Before:** Winner as listed by REK. Rest of World reports that a 13-year-old VR pilot named Dash beat an older competitor at this night; linking the two is a reading of date, city and first name. Opponent not named in any source.
- **After:** Winner as listed by REK. Rest of World reports that a 13-year-old VR pilot named Dash beat an older competitor at this night. Opponent not named in any source.

## 11. `rek-deathmatch-2026.json` (1 row)

Rows: `rek-deathmatch-2026-main-event-1`

- **Before:** Eyewitness report: Rektile was knocked down repeatedly and ended immobilised; T-REK won and danced. REK's event page shows T-REK as a T800 endoskeleton with 'Spartan Blades'. Confidence: medium (one eyewitness blog; SF Standard confirms the bout but not the winner by name).
- **After:** Eyewitness report: Rektile was knocked down repeatedly and ended immobilised; T-REK won and danced. REK's event page shows T-REK as a T800 endoskeleton with 'Spartan Blades'. The winner comes from one eyewitness blog; SF Standard confirms the bout but not the winner by name.

## 12. `rek-human-vs-robot-2026.json` (1 row)

Rows: `rek-human-vs-robot-2026-human-vs-robot-1`

- **Before:** LA Times: LaPenna 'dominated his first opponent, referred to at the fight as the child robot'. Other reports name it a Unitree G1; not pinned here, so no robotId.
- **After:** LA Times: LaPenna 'dominated his first opponent, referred to at the fight as the child robot'. Other reports name it a Unitree G1.

## 13. `robocup-hsl-2026.json` (1 row)

Rows: `robocup-hsl-2026-large-1`

- **Before:** Organization: Tsinghua University, China. || Reported result: 6-2 in the final vs CAU Mountain&Sea. || Robot model not stated on the official 2026 results page; T1 is carried over from 2025 coverage and should be confirmed. || Unverified model attribution: Booster T1. || v0.1 mapped atlasOemId 'booster' as present, but the exact model was not named or was unverified, so robotId was omitted.
- **After:** Organization: Tsinghua University, China. || Reported result: 6-2 in the final vs CAU Mountain&Sea. || Robot model not stated on the official 2026 results page. || Robot model: Booster T1 (not confirmed).

## 14. `robocup-hsl-2026.json` (1 row)

Rows: `robocup-hsl-2026-awards-2`

- **Before:** Organization: Universität Bremen and DFKI. || Reported result: Best Humanoid Software Award (Game Controller). || v0.1 mapped atlasOemId 'booster_k1' as present, but the exact model was not named or was unverified, so robotId was omitted.
- **After:** Organization: Universität Bremen and DFKI. || Reported result: Best Humanoid Software Award (Game Controller).

## 15. `robocup-humanoid-2025.json` (1 row)

Rows: `robocup-humanoid-2025-awards-1`

- **Before:** Organization: Tsinghua University. || Reported result: Best Humanoid. || v0.1 mapped atlasOemId 'booster' as present, but the exact model was not named or was unverified, so robotId was omitted.
- **After:** Organization: Tsinghua University. || Reported result: Best Humanoid.

## 16. `robocup-humanoid-2025.json` (1 row)

Rows: `robocup-humanoid-2025-awards-2`

- **Before:** Organization: HTWK Leipzig. || Reported result: Best Humanoid, 2nd. || v0.1 mapped atlasOemId 'booster_k1' as present, but the exact model was not named or was unverified, so robotId was omitted.
- **After:** Organization: HTWK Leipzig. || Reported result: Best Humanoid, 2nd.

## 17. `robocup-spl-2024.json` (1 row)

Rows: `robocup-spl-2024-champions-cup-1`

- **Before:** Organization: Universität Bremen and DFKI, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: Universität Bremen and DFKI, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 18. `robocup-spl-2024.json` (1 row)

Rows: `robocup-spl-2024-champions-cup-2`

- **Before:** Organization: Leipzig University of Applied Sciences, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: Leipzig University of Applied Sciences, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 19. `robocup-spl-2024.json` (1 row)

Rows: `robocup-spl-2024-champions-cup-3`

- **Before:** Organization: Maynooth University, Ireland. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: Maynooth University, Ireland. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 20. `robocup-spl-2024.json` (9 rows)

Rows: `robocup-spl-2024-champions-cup-4`, `robocup-spl-2024-champions-cup-5`, `robocup-spl-2024-champions-cup-6`, `robocup-spl-2024-champions-cup-7`, `robocup-spl-2024-champions-cup-8`, `robocup-spl-2024-champions-cup-9`, `robocup-spl-2024-champions-cup-10`, `robocup-spl-2024-challenge-shield-4`, `robocup-spl-2024-challenge-shield-5`

- **Before:** Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 21. `robocup-spl-2024.json` (1 row)

Rows: `robocup-spl-2024-challenge-shield-1`

- **Before:** Organization: University of Wisconsin-Madison and The University of Texas at Austin, USA. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: University of Wisconsin-Madison and The University of Texas at Austin, USA. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 22. `robocup-spl-2024.json` (1 row)

Rows: `robocup-spl-2024-challenge-shield-2`

- **Before:** Organization: University of Applied Sciences Kaiserslautern, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: University of Applied Sciences Kaiserslautern, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 23. `robocup-spl-2024.json` (1 row)

Rows: `robocup-spl-2024-challenge-shield-3`

- **Before:** Organization: RMIT University, Melbourne, Australia. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: RMIT University, Melbourne, Australia. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 24. `robocup-spl-2025.json` (1 row)

Rows: `robocup-spl-2025-soccer-1`

- **Before:** Organization: Universität Bremen and DFKI, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: Universität Bremen and DFKI, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 25. `robocup-spl-2025.json` (1 row)

Rows: `robocup-spl-2025-soccer-2`

- **Before:** Organization: Maynooth University, Ireland. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: Maynooth University, Ireland. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 26. `robocup-spl-2025.json` (1 row)

Rows: `robocup-spl-2025-soccer-3`

- **Before:** Organization: University of Wisconsin-Madison and The University of Texas at Austin, USA. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: University of Wisconsin-Madison and The University of Texas at Austin, USA. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 27. `robocup-spl-2025.json` (6 rows)

Rows: `robocup-spl-2025-soccer-4`, `robocup-spl-2025-soccer-6`, `robocup-spl-2025-soccer-7`, `robocup-spl-2025-soccer-8`, `robocup-spl-2025-soccer-10`, `robocup-spl-2025-soccer-12`

- **Before:** Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 28. `robocup-spl-2025.json` (1 row)

Rows: `robocup-spl-2025-soccer-5`

- **Before:** Organization: Leipzig University of Applied Sciences, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: Leipzig University of Applied Sciences, Germany. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 29. `robocup-spl-2025.json` (1 row)

Rows: `robocup-spl-2025-soccer-9`

- **Before:** Organization: École de technologie supérieure, Montréal, Canada. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: École de technologie supérieure, Montréal, Canada. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 30. `robocup-spl-2025.json` (1 row)

Rows: `robocup-spl-2025-soccer-11`

- **Before:** Organization: RMIT University, Melbourne, Australia. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots). Aldebaran (NAO) has no Company.id in the Atlas snapshot.
- **After:** Organization: RMIT University, Melbourne, Australia. || Standard platform: NAO by Aldebaran (all SPL teams use identical robots).

## 31. `ufb-1-automata-2025.json` (1 row)

Rows: `ufb-1-automata-2025-tournament-1`

- **Before:** Mike Kalil: the night's winner was @cixliv (later founder of REK). Robots seen: Booster T1s and a Unitree G1. Confidence: medium (blog, organiser has not published a result).
- **After:** Mike Kalil: the night's winner was @cixliv (later founder of REK). Robots seen: Booster T1s and a Unitree G1. Based on a blog; the organiser has not published a result.

## 32. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-100m-1`

- **Before:** Organization: 北京人形机器人创新中心有限公司. || Official/reported time after autonomy conversion, per Beijing press and X-Humanoid. || Also reported by Beijing Youth Daily / kw.beijing.gov.cn and 京报网/CCTV. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot. || Official medal table (北京经信) confirms 天工 / Tiangong Ultra / 21.50 s.
- **After:** Organization: 北京人形机器人创新中心有限公司. || Official/reported time after autonomy conversion, per Beijing press and X-Humanoid. || Also reported by Beijing Youth Daily / kw.beijing.gov.cn and 京报网/CCTV. || Official medal table (北京经信) confirms 天工 / Tiangong Ultra / 21.50 s.

## 33. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-100m-2`

- **Before:** Organization: 北京灵翌科技有限公司 (Unitree subsidiary). || Official medal table lists silver 灵翌科技 / 宇树H1 / 22秒08. This resolves the v0.3 conflict: Beijing Youth Daily gave the team names without times, English ledgers gave the H1 times without teams; the official table gives both together. Original conflict is kept in the event notes. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id; not linked.
- **After:** Organization: 北京灵翌科技有限公司 (Unitree subsidiary). || Official medal table lists silver 灵翌科技 / 宇树H1 / 22秒08. Beijing Youth Daily gave the team names without times, English ledgers gave the H1 times without teams; the official table gives both together.

## 34. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-100m-3`

- **Before:** Organization: 高羿科技 (Unitree subsidiary). || Official medal table lists bronze 高羿科技 / 宇树H1 / 24秒53. See the silver row for how the v0.3 conflict was resolved. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id; not linked.
- **After:** Organization: 高羿科技 (Unitree subsidiary). || Official medal table lists bronze 高羿科技 / 宇树H1 / 24秒53.

## 35. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-400m-1`

- **Before:** Official result is 1:28.03 (88.03 s). IT Home reports this as the scored time and 1:23.03 as the undiscounted stopwatch time (无折扣真实秒表计时); the two must not be swapped. Baoshan District and IT Home name Shanghai Gaoyi Technology (Unitree wholly-owned subsidiary) as the winning team, on a Unitree H1. || Organization: 宇树科技. || Unitree/IT Home also cite a raw stopwatch time of 1:23.03. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id. || Manufacturer appears in the Atlas, but not this exact model; no robotId set (atlas snapshot had unitree).
- **After:** Official result is 1:28.03 (88.03 s). IT Home reports this as the scored time and 1:23.03 as the undiscounted stopwatch time (无折扣真实秒表计时); the two must not be swapped. Baoshan District and IT Home name Shanghai Gaoyi Technology (Unitree wholly-owned subsidiary) as the winning team, on a Unitree H1. || Organization: 宇树科技. || Unitree/IT Home also cite a raw stopwatch time of 1:23.03.

## 36. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-400m-2`

- **Before:** Official medal table: silver 天卓 / 天工Ultra / 1分35秒92. || Tiangong Ultra / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Official medal table: silver 天卓 / 天工Ultra / 1分35秒92.

## 37. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-1500m-1`

- **Before:** Official medal table lists gold 灵翌科技 / 宇树H1 / 6分34秒 (rounded); IT Home (Unitree recap) gives 6:34.40, stored as 394.4 s. || Team naming differs: IT Home credits 宇树科技, the official table and 智东西 credit 灵翌科技 (Unitree's Beijing subsidiary); the official table is used for teamName. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id; not linked.
- **After:** Official medal table lists gold 灵翌科技 / 宇树H1 / 6分34秒 (rounded); IT Home (Unitree recap) gives 6:34.40. || Team naming differs: IT Home credits 宇树科技, the official table and 智东西 credit 灵翌科技 (Unitree's Beijing subsidiary); the team name follows the official table.

## 38. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-1500m-2`

- **Before:** Official medal table: silver 天骄 / 天工Ultra / 6分55秒. || Tiangong Ultra / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Official medal table: silver 天骄 / 天工Ultra / 6分55秒.

## 39. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-4x100-1`

- **Before:** Organization: 宇树科技. || Unitree/IT Home describe this as a raw stopwatch time (真实秒表计时). || Robot model for the relay is not explicitly restated in the IT Home list beyond Unitree's medal recap; CCTV confirms Unitree won the relay. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id. || Manufacturer appears in the Atlas, but not this exact model; no robotId set (atlas snapshot had unitree). || Official medal table: gold 宇树科技 / 宇树H1 / 1分48秒78.
- **After:** Organization: 宇树科技. || Unitree/IT Home describe this as a raw stopwatch time (真实秒表计时). || Robot model for the relay is not explicitly restated in the IT Home list beyond Unitree's medal recap; CCTV confirms Unitree won the relay. || Official medal table: gold 宇树科技 / 宇树H1 / 1分48秒78.

## 40. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-4x100-2`

- **Before:** Official medal table: silver 天工 / 天工Ultra / 2分22秒79. || Tiangong Ultra / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Official medal table: silver 天工 / 天工Ultra / 2分22秒79.

## 41. `whrg-2025.json` (1 row)

Rows: `whrg-2025-football-5v5-1`

- **Before:** Organization: Tsinghua University. || Reported result: 1-0. || Beijing Youth Daily: first half Tsinghua scored after HTWK 'helped' an own goal; second half 0-0. Robot model T1 is reported in some Chinese coverage of the same tournament but is not in this particular Beijing Youth Daily text — treated as unverified here unless separately sourced. || Unverified model attribution: Booster T1. || v0.1 mapped atlasOemId 'booster' as present, but the exact model was not named or was unverified, so robotId was omitted. || Official medal table lists the robot as 加速进化T1 (Booster T1), an exact Atlas model (booster).
- **After:** Organization: Tsinghua University. || Reported result: 1-0. || Beijing Youth Daily: first half Tsinghua scored after HTWK 'helped' an own goal; second half 0-0. The T1 robot model is reported in some Chinese coverage of the same tournament, but not in this Beijing Youth Daily article. || Official medal table lists the robot as 加速进化T1 (Booster T1).

## 42. `whrg-2025.json` (1 row)

Rows: `whrg-2025-football-5v5-2`

- **Before:** Organization: Germany (as reported). || Reported result: 0-1. || Official medal table lists the robot as 加速进化T1 (Booster T1), an exact Atlas model (booster).
- **After:** Organization: Germany (as reported). || Reported result: 0-1. || Official medal table lists the robot as 加速进化T1 (Booster T1).

## 43. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-400m-3`

- **Before:** Official medal table: bronze 天骁 / 天工Ultra / 1分40秒92. || Tiangong Ultra / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Official medal table: bronze 天骁 / 天工Ultra / 1分40秒92.

## 44. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-1500m-3`

- **Before:** Official medal table: bronze 宇树科技 / 宇树H1 / 7分10秒. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id; not linked.
- **After:** Official medal table: bronze 宇树科技 / 宇树H1 / 7分10秒.

## 45. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-standing-long-jump-1`

- **Before:** Robot model: 新京报 (31 Aug 2025) states Noetix's E1 won the standing long jump with 1.25 m, not the N2. Atlas 'noetix' is the N2, so not linked.
- **After:** Robot model: 新京报 (31 Aug 2025) states Noetix's E1 won the standing long jump with 1.25 m, not the N2.

## 46. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-standing-high-jump-1`

- **Before:** Official medal table: 星动L7. Atlas Company.id 'robotera' is RobotEra (L7), an exact model match. || 智东西 gives 95.641 cm for this jump.
- **After:** Official medal table: 星动L7. || 智东西 gives 95.641 cm for this jump.

## 47. `whrg-2025.json` (1 row)

Rows: `whrg-2025-athletics-standing-high-jump-3`

- **Before:** Official medal table: 魔法原子 MagicBot Z1. Atlas 'magiclab' is MagicBot G1, not Z1, so not linked.
- **After:** Official medal table: 魔法原子 MagicBot Z1.

## 48. `whrg-2025.json` (1 row)

Rows: `whrg-2025-gymnastics-floor-1`

- **Before:** 新京报 (31 Aug 2025): Noetix N2 won the freestyle gymnastics; Atlas 'noetix' is the N2, exact match.
- **After:** 新京报 (31 Aug 2025): Noetix N2 won the freestyle gymnastics.

## 49. `whrg-2025.json` (1 row)

Rows: `whrg-2025-gymnastics-floor-3`

- **Before:** Official medal table: robot column 松延动力 without a model; not linked.
- **After:** Official medal table: robot column 松延动力 without a model.

## 50. `whrg-2025.json` (1 row)

Rows: `whrg-2025-dance-solo-1`

- **Before:** CONFLICT: official medal table says 宇树G1, 智东西 says H1. robotId withheld; robotName follows the official table.
- **After:** Sources conflict: the official medal table says 宇树G1, 智东西 says H1. The robot name follows the official table.

## 51. `whrg-2025.json` (1 row)

Rows: `whrg-2025-dance-solo-2`

- **Before:** Official medal table: robot 松延动力. 新京报 (31 Aug 2025) states the N2 took the solo dance silver; exact Atlas model.
- **After:** Official medal table: robot 松延动力. 新京报 (31 Aug 2025) states the N2 took the solo dance silver.

## 52. `whrg-2025.json` (2 rows)

Rows: `whrg-2025-dance-group-3`, `whrg-2025-wushu-2`

- **Before:** Official medal table: 宇树H1. Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id; not linked.
- **After:** Official medal table: 宇树H1.

## 53. `whrg-2025.json` (1 row)

Rows: `whrg-2025-wushu-1`

- **Before:** Official medal table: Adam. Not in the Atlas snapshot.
- **After:** Official medal table: Adam.

## 54. `whrg-2025.json` (1 row)

Rows: `whrg-2025-wushu-3`

- **Before:** Official medal table robot column: 视界H1 (not the Unitree H1; same-name model of the team). Not linked.
- **After:** Official medal table robot column: 视界H1 (not the Unitree H1; same-name model of the team).

## 55. `whrg-2026.json` (6 rows)

Rows: `whrg-2026-athletics-100m-large-1`, `whrg-2026-athletics-100m-small-4`, `whrg-2026-athletics-100m-obstacle-8`, `whrg-2026-athletics-400m-obstacle-1`, `whrg-2026-athletics-high-jump-standing-4`, `whrg-2026-athletics-standing-long-jump-2`

- **Before:** Organization: 情感智能应用联合实验室（北京大学——北京人形机器人创新中心）. || Start number / bib: 016. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 情感智能应用联合实验室（北京大学——北京人形机器人创新中心）. || Start number / bib: 016.

## 56. `whrg-2026.json` (6 rows)

Rows: `whrg-2026-athletics-100m-large-2`, `whrg-2026-athletics-100m-small-1`, `whrg-2026-athletics-100m-obstacle-2`, `whrg-2026-athletics-400m-obstacle-6`, `whrg-2026-athletics-high-jump-standing-2`, `whrg-2026-athletics-standing-long-jump-3`

- **Before:** Organization: 养老护理机器人联合实验室（河北工业大学-北京人形机器人创新中心）. || Start number / bib: 017. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 养老护理机器人联合实验室（河北工业大学-北京人形机器人创新中心）. || Start number / bib: 017.

## 57. `whrg-2026.json` (3 rows)

Rows: `whrg-2026-athletics-100m-large-3`, `whrg-2026-athletics-400m-small-2`, `whrg-2026-athletics-1500m-3`

- **Before:** Organization: 深圳荣耀智慧科技开发有限公司. || Start number / bib: 078. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Organization: 深圳荣耀智慧科技开发有限公司. || Start number / bib: 078.

## 58. `whrg-2026.json` (2 rows)

Rows: `whrg-2026-athletics-100m-large-4`, `whrg-2026-athletics-1500m-2`

- **Before:** Organization: 北京荣耀终端有限公司. || Start number / bib: 099. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Organization: 北京荣耀终端有限公司. || Start number / bib: 099.

## 59. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-100m-large-5`

- **Before:** Organization: 北京耀昇终端有限公司. || Start number / bib: 148. || 北京耀昇终端有限公司 is not in the Atlas OEM list; affiliation with Honor is not assumed.
- **After:** Organization: 北京耀昇终端有限公司. || Start number / bib: 148.

## 60. `whrg-2026.json` (6 rows)

Rows: `whrg-2026-athletics-100m-small-2`, `whrg-2026-athletics-1500m-1`, `whrg-2026-athletics-100m-obstacle-5`, `whrg-2026-athletics-400m-obstacle-5`, `whrg-2026-athletics-high-jump-standing-1`, `whrg-2026-athletics-standing-long-jump-1`

- **Before:** Organization: 工业具身智能机器人联合实验室（华中科技大学-北京人形机器人创新中心）. || Start number / bib: 015. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 工业具身智能机器人联合实验室（华中科技大学-北京人形机器人创新中心）. || Start number / bib: 015.

## 61. `whrg-2026.json` (3 rows)

Rows: `whrg-2026-athletics-100m-small-3`, `whrg-2026-athletics-400m-large-4`, `whrg-2026-athletics-1500m-5`

- **Before:** Organization: 上海荣耀智慧科技开发有限公司. || Start number / bib: 092. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Organization: 上海荣耀智慧科技开发有限公司. || Start number / bib: 092.

## 62. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-100m-small-5`

- **Before:** Organization: 北京人形机器人创新中心有限公司. || Start number / bib: 001. || Did not finish || No place number on the official sheet. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 北京人形机器人创新中心有限公司. || Start number / bib: 001. || Did not finish || No place number on the official sheet.

## 63. `whrg-2026.json` (7 rows)

Rows: `whrg-2026-athletics-400m-large-1`, `whrg-2026-athletics-1500m-4`, `whrg-2026-athletics-4x100-1`, `whrg-2026-athletics-400m-obstacle-3`, `whrg-2026-athletics-high-jump-standing-3`, `whrg-2026-athletics-long-jump-3`, `whrg-2026-athletics-standing-long-jump-4`

- **Before:** Organization: 北京人形机器人创新中心有限公司. || Start number / bib: 001. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 北京人形机器人创新中心有限公司. || Start number / bib: 001.

## 64. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-400m-large-2`

- **Before:** Organization: 荣耀终端股份有限公司. || Start number / bib: 088. || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Organization: 荣耀终端股份有限公司. || Start number / bib: 088.

## 65. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-400m-small-1`

- **Before:** Organization: 北京人形机器人创新中心有限公司. || Start number / bib: 001. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot. || Unverified model attribution: Tiangong Omni.
- **After:** Organization: 北京人形机器人创新中心有限公司. || Start number / bib: 001. || Robot model: Tiangong Omni (not confirmed).

## 66. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-400m-small-3`

- **Before:** Organization: 养老护理机器人联合实验室. || Start number / bib: 017. || Includes 30.00 s penalty || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 养老护理机器人联合实验室. || Start number / bib: 017. || Includes 30.00 s penalty

## 67. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-400m-small-4`

- **Before:** Organization: 情感智能应用联合实验室. || Start number / bib: 016. || Includes 30.00 s penalty || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 情感智能应用联合实验室. || Start number / bib: 016. || Includes 30.00 s penalty

## 68. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-400m-small-5`

- **Before:** Organization: 上海荣耀智慧科技开发有限公司. || Start number / bib: 092. || Did not finish || Honor/荣耀 has no Company.id in the Atlas snapshot.
- **After:** Organization: 上海荣耀智慧科技开发有限公司. || Start number / bib: 092. || Did not finish

## 69. `whrg-2026.json` (2 rows)

Rows: `whrg-2026-athletics-100m-obstacle-1`, `whrg-2026-athletics-400m-obstacle-8`

- **Before:** Organization: 智元创新（深圳）科技有限公司. || Start number / bib: 006. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Organization: 智元创新（深圳）科技有限公司. || Start number / bib: 006. || The competition robot may be X2, A3 or OmniHand.

## 70. `whrg-2026.json` (2 rows)

Rows: `whrg-2026-athletics-100m-obstacle-3`, `whrg-2026-athletics-400m-obstacle-4`

- **Before:** Organization: 智元创新（宁夏）科技有限公司. || Start number / bib: 002. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Organization: 智元创新（宁夏）科技有限公司. || Start number / bib: 002. || The competition robot may be X2, A3 or OmniHand.

## 71. `whrg-2026.json` (2 rows)

Rows: `whrg-2026-athletics-100m-obstacle-4`, `whrg-2026-athletics-400m-obstacle-7`

- **Before:** Organization: 北京智元新创技术有限公司. || Start number / bib: 007. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Organization: 北京智元新创技术有限公司. || Start number / bib: 007. || The competition robot may be X2, A3 or OmniHand.

## 72. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-100m-obstacle-6`

- **Before:** Organization: 智元创新（成都）科技有限公司. || Start number / bib: 003. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Organization: 智元创新（成都）科技有限公司. || Start number / bib: 003. || The competition robot may be X2, A3 or OmniHand.

## 73. `whrg-2026.json` (2 rows)

Rows: `whrg-2026-athletics-100m-obstacle-7`, `whrg-2026-athletics-400m-obstacle-2`

- **Before:** Organization: 智元创新（上海）科技股份有限公司. || Start number / bib: 004. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Organization: 智元创新（上海）科技股份有限公司. || Start number / bib: 004. || The competition robot may be X2, A3 or OmniHand.

## 74. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-high-jump-standing-5`

- **Before:** Organization: 上海高羿科技有限公司. || Start number / bib: 023. || 上海高羿科技 is not in the Atlas OEM list.
- **After:** Organization: 上海高羿科技有限公司. || Start number / bib: 023.

## 75. `whrg-2026.json` (3 rows)

Rows: `whrg-2026-athletics-high-jump-standing-6`, `whrg-2026-athletics-long-jump-5`, `whrg-2026-athletics-standing-long-jump-5`

- **Before:** Organization: 宇树科技股份有限公司. || Start number / bib: 021. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id. || Manufacturer appears in the Atlas, but not this exact model; no robotId set (atlas snapshot had unitree).
- **After:** Organization: 宇树科技股份有限公司. || Start number / bib: 021.

## 76. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-high-jump-standing-7`

- **Before:** Organization: 北京松延动力深饪餐饮有限公司. || Start number / bib: 030. || Organization name is as printed; may contain an OCR/typesetting oddity (深饪餐饮). || v0.1 mapped atlasOemId 'noetix' as present, but the exact model was not named or was unverified, so robotId was omitted. || Team is Noetix-associated (松延动力), but the official sheet does not name the model, so no robotId is set.
- **After:** Organization: 北京松延动力深饪餐饮有限公司. || Start number / bib: 030. || Organization name as printed on the official sheet (spelling 深饪餐饮). || Team is Noetix-associated (松延动力), but the official sheet does not name the model.

## 77. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-long-jump-1`

- **Before:** Organization: 情感智能应用联合实验室. || Start number / bib: 016. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 情感智能应用联合实验室. || Start number / bib: 016.

## 78. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-long-jump-2`

- **Before:** Organization: 工业具身智能机器人联合实验室. || Start number / bib: 015. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 工业具身智能机器人联合实验室. || Start number / bib: 015.

## 79. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-long-jump-4`

- **Before:** Organization: 养老护理机器人联合实验室. || Start number / bib: 017. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Organization: 养老护理机器人联合实验室. || Start number / bib: 017.

## 80. `whrg-2026.json` (1 row)

Rows: `whrg-2026-athletics-long-jump-6`

- **Before:** Organization: 上海高羿科技有限公司. || Start number / bib: 023. || Team name printed as 上海高奕队; organization as 上海高羿科技有限公司. || 上海高羿科技 is not in the Atlas OEM list.
- **After:** Organization: 上海高羿科技有限公司. || Start number / bib: 023. || Team name printed as 上海高奕队; organization as 上海高羿科技有限公司.

## 81. `whrg-2026.json` (1 row)

Rows: `whrg-2026-wushu-taijiquan-1`

- **Before:** Start number / bib: 4. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Start number / bib: 4. || The competition robot may be X2, A3 or OmniHand.

## 82. `whrg-2026.json` (1 row)

Rows: `whrg-2026-wushu-taijiquan-2`

- **Before:** Start number / bib: 21. || Atlas has unitree (G1) and unitree_h2 (H2), but no dedicated H1 id. || Manufacturer appears in the Atlas, but not this exact model; no robotId set (atlas snapshot had unitree).
- **After:** Start number / bib: 21.

## 83. `whrg-2026.json` (1 row)

Rows: `whrg-2026-wushu-taijiquan-3`

- **Before:** Start number / bib: 106. || China Mobile Lingxi / 中国移动灵犀 has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 106.

## 84. `whrg-2026.json` (1 row)

Rows: `whrg-2026-gymnastics-floor-1`

- **Before:** Start number / bib: 107. || Atlas has galaxea_r1pro and galaxea_r1lite; the competition team name is 星海图星舰队 (Galaxea Star Fleet), model not stated on the official sheet.
- **After:** Start number / bib: 107. || Robot model not stated on the official sheet.

## 85. `whrg-2026.json` (1 row)

Rows: `whrg-2026-gymnastics-floor-2`

- **Before:** Start number / bib: 002. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Start number / bib: 002. || The competition robot may be X2, A3 or OmniHand.

## 86. `whrg-2026.json` (1 row)

Rows: `whrg-2026-gymnastics-floor-3`

- **Before:** Start number / bib: 007. || Atlas entry is AGIBot (A2-Ultra); competition robots may be X2, A3 or OmniHand. || v0.1 mapped atlasOemId 'agibot' as present, but the exact model was not named or was unverified, so robotId was omitted. || Atlas Company.id 'agibot' is AGIBot A2-Ultra. The competition robot may be X2, A3 or OmniHand, so this is manufacturer-only / uncertain_model and is not linked.
- **After:** Start number / bib: 007. || The competition robot may be X2, A3 or OmniHand.

## 87. `whrg-2026.json` (1 row)

Rows: `whrg-2026-tug-of-war-lightweight-1`

- **Before:** Start number / bib: 091. || 行者 / 卓益得 is not in the Atlas OEM list.
- **After:** Start number / bib: 091.

## 88. `whrg-2026.json` (1 row)

Rows: `whrg-2026-tug-of-war-heavyweight-1`

- **Before:** Start number / bib: 001. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 001.

## 89. `whrg-2026.json` (1 row)

Rows: `whrg-2026-tug-of-war-heavyweight-2`

- **Before:** Start number / bib: 512. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 512.

## 90. `whrg-2026.json` (1 row)

Rows: `whrg-2026-tug-of-war-heavyweight-3`

- **Before:** Start number / bib: 110. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Start number / bib: 110.

## 91. `whrg-2026.json` (1 row)

Rows: `whrg-2026-pentathlon-1`

- **Before:** Weight coefficient 0.5 || Reported result: 5 tasks, 00:07:38. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Weight coefficient 0.5 || Reported result: 5 tasks, 00:07:38.

## 92. `whrg-2026.json` (1 row)

Rows: `whrg-2026-pentathlon-2`

- **Before:** Weight coefficient 0.5 || Reported result: 5 tasks, 00:15:53. || The Beijing Humanoid Robot Innovation Center / Tiangong / X-Humanoid has no Company.id in the Atlas snapshot.
- **After:** Weight coefficient 0.5 || Reported result: 5 tasks, 00:15:53.

## 93. `whrg-2026.json` (1 row)

Rows: `whrg-2026-football-5v5-large-1`

- **Before:** Organization: Tsinghua University (coach 赵明国). || Tsinghua's own release states the team used the new Booster T2 in 2026. Atlas Company.id 'booster' is the T1, so T2 is not linked. || Final 10:1 vs SPQR Team; 14:1 vs the Malaysian team and 7:1 vs China Agricultural University in the knockout (Tsinghua release).
- **After:** Organization: Tsinghua University (coach 赵明国). || Tsinghua's own release states the team used the new Booster T2 in 2026. || Final 10:1 vs SPQR Team; 14:1 vs the Malaysian team and 7:1 vs China Agricultural University in the knockout (Tsinghua release).

## 94. `whrg-2026.json` (1 row)

Rows: `whrg-2026-football-5v5-large-3`

- **Before:** Organization: China Agricultural University. || Name differs between sources: Chinese press (Caijing, Tsinghua) says 农大青禾队, the RCAP award sheet says 'Mountain&Sea' (China Agricultural University). Treated as the same team from the same institution; not verified further. || Robot model not stated.
- **After:** Organization: China Agricultural University. || Name differs between sources: Chinese press (Caijing, Tsinghua) says 农大青禾队, the RCAP award sheet says 'Mountain&Sea' (China Agricultural University). || Robot model not stated.

## 95. `whrg-2026.json` (1 row)

Rows: `whrg-2026-combat-free-40kg-4`

- **Before:** Robot model not named on the sheet. Sheet spelling is 上海高弈队; standardised to 高羿 (Shanghai Gaoyi, Unitree subsidiary) as in the 2025 data.
- **After:** Robot model not named on the sheet. Sheet spelling is 上海高弈队 (Shanghai Gaoyi, Unitree subsidiary).

## 96. `whrg-2026.json` (1 row)

Rows: `whrg-2026-weightlifting-heavyweight-1`

- **Before:** Robot weight 67.75 kg (sheet). || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Robot weight 67.75 kg (sheet). || Robot model not named.

## 97. `whrg-2026.json` (1 row)

Rows: `whrg-2026-weightlifting-heavyweight-2`

- **Before:** Robot weight 67.35 kg (sheet). Total 15 although the third attempt is printed as 16; kept as printed.
- **After:** Robot weight 67.35 kg (sheet). Total 15 although the third attempt is printed as 16; total as printed on the sheet.

## 98. `whrg-2026.json` (1 row)

Rows: `whrg-2026-weightlifting-heavyweight-3`

- **Before:** Robot weight 72.1 kg (sheet). Tied on 15 kg with 2nd place; sheet order kept.
- **After:** Robot weight 72.1 kg (sheet). Tied on 15 kg with 2nd place; order as on the official sheet.

## 99. `whrg-2026.json` (1 row)

Rows: `whrg-2026-wushu-routine-optional-1`

- **Before:** Sheet spelling 上海高弈队 (bib 23); standardised to 高羿. || Robot model not named.
- **After:** Sheet spelling 上海高弈队 (bib 23). || Robot model not named.

## 100. `whrg-2026.json` (1 row)

Rows: `whrg-2026-wushu-routine-optional-2`

- **Before:** Bib 10. AGIBOT model not named; not linked (Atlas agibot = A2-Ultra).
- **After:** Bib 10. AGIBOT model not named.

## 101. `whrg-2026.json` (1 row)

Rows: `whrg-2026-wushu-routine-optional-3`

- **Before:** Bib 2. AGIBOT model not named; not linked.
- **After:** Bib 2. AGIBOT model not named.

## 102. `whrg-2026.json` (3 rows)

Rows: `whrg-2026-dance-cheerleading-2`, `whrg-2026-dance-cheerleading-3`, `whrg-2026-throwing-wheeled-3`

- **Before:** Robot model not named. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Robot model not named.

## 103. `whrg-2026.json` (1 row)

Rows: `whrg-2026-dance-ballroom-2`

- **Before:** Robot model not named; Atlas has limx (Oli) but the sheet does not say Oli, so not linked.
- **After:** Robot model not named.

## 104. `whrg-2026.json` (1 row)

Rows: `whrg-2026-dance-ballroom-3`

- **Before:** Robot model not named; not linked.
- **After:** Robot model not named.

## 105. `whrg-2026.json` (1 row)

Rows: `whrg-2026-dance-street-4`

- **Before:** Lost the third-place match; no medal. China Mobile Lingxi has no Company.id in the Atlas snapshot.
- **After:** Lost the third-place match; no medal.

## 106. `whrg-2026.json` (1 row)

Rows: `whrg-2026-throwing-wheeled-1`

- **Before:** Play-off: 3 throws, 3 hits. || Time limit used 00:03:00, weight coefficient 1.0. || AGIBOT model not named; not linked.
- **After:** Play-off: 3 throws, 3 hits. || Time limit used 00:03:00, weight coefficient 1.0. || AGIBOT model not named.

## 107. `whrg-2026.json` (1 row)

Rows: `whrg-2026-throwing-wheeled-2`

- **Before:** Play-off: 3 throws, 2 hits. || AGIBOT model not named; not linked.
- **After:** Play-off: 3 throws, 2 hits. || AGIBOT model not named.

## 108. `whrg-2026.json` (1 row)

Rows: `whrg-2026-throwing-legged-2`

- **Before:** No valid task score. Play-off: 2 throws, 0 hits, closest 151.8 cm. Placing as printed; medal not confirmed. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** No valid task score. Play-off: 2 throws, 0 hits, closest 151.8 cm. || Robot model not named.

## 109. `whrg-2026.json` (1 row)

Rows: `whrg-2026-throwing-legged-3`

- **Before:** No valid task score. Placing as printed; medal not confirmed. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** No valid task score. || Robot model not named.

## 110. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-hotel-guest-service-2`

- **Before:** Task score 290, penalty 30, time used 00:28:26, weight coefficient 0.5. AGIBOT model not named; not linked.
- **After:** Task score 290, penalty 30, time used 00:28:26, weight coefficient 0.5. AGIBOT model not named.

## 111. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-hotel-guest-service-3`

- **Before:** Task score 98, penalty 15, time used 00:30:00, weight coefficient 1. AGIBOT model not named; not linked.
- **After:** Task score 98, penalty 15, time used 00:30:00, weight coefficient 1. AGIBOT model not named.

## 112. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-emergency-fire-rescue-1`

- **Before:** Task score 300, penalty 0, time used 00:08:57, weight coefficient 0.5. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:08:57, weight coefficient 0.5. AGIBOT model not named.

## 113. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-emergency-fire-rescue-2`

- **Before:** Task score 300, penalty 0, time used 00:18:17, weight coefficient 0.5. Same final score as the team ranked above; sheet order kept. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:18:17, weight coefficient 0.5. Same final score as the team ranked above; order as on the official sheet. AGIBOT model not named.

## 114. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-library-book-sorting-1`

- **Before:** Task score 290, penalty 20, time used 00:30:00, weight coefficient 1. AGIBOT model not named; not linked.
- **After:** Task score 290, penalty 20, time used 00:30:00, weight coefficient 1. AGIBOT model not named.

## 115. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-library-book-sorting-2`

- **Before:** Task score 250, penalty 10, time used 00:22:55, weight coefficient 1. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Task score 250, penalty 10, time used 00:22:55, weight coefficient 1. || Robot model not named.

## 116. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-library-book-sorting-3`

- **Before:** Task score 300, penalty 0, time used 00:11:46, weight coefficient 0.5. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:11:46, weight coefficient 0.5. AGIBOT model not named.

## 117. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-garden-park-management-1`

- **Before:** Task score 300, penalty 0, time used 00:08:28, weight coefficient 1. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Task score 300, penalty 0, time used 00:08:28, weight coefficient 1. || Robot model not named.

## 118. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-garden-park-management-2`

- **Before:** Task score 300, penalty 0, time used 00:09:31, weight coefficient 1. Same final score as the team ranked above; sheet order kept. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:09:31, weight coefficient 1. Same final score as the team ranked above; order as on the official sheet. AGIBOT model not named.

## 119. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-garden-park-management-3`

- **Before:** Task score 300, penalty 0, time used 00:09:51, weight coefficient 1. Same final score as the team ranked above; sheet order kept. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Task score 300, penalty 0, time used 00:09:51, weight coefficient 1. Same final score as the team ranked above; order as on the official sheet. || Robot model not named.

## 120. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-emergency-response-1`

- **Before:** Task score 250, penalty 0, time used 00:20:00, weight coefficient 1. AGIBOT model not named; not linked.
- **After:** Task score 250, penalty 0, time used 00:20:00, weight coefficient 1. AGIBOT model not named.

## 121. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-emergency-response-3`

- **Before:** Task score 300, penalty 0, time used 00:03:30, weight coefficient 0.5. Same final score as the team ranked above; sheet order kept. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:03:30, weight coefficient 0.5. Same final score as the team ranked above; order as on the official sheet. AGIBOT model not named.

## 122. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-catering-food-preparation-3`

- **Before:** Task score 300, penalty 10, time used 00:16:56, weight coefficient 1. Same final score as the team ranked above; sheet order kept. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Task score 300, penalty 10, time used 00:16:56, weight coefficient 1. Same final score as the team ranked above; order as on the official sheet. || Robot model not named.

## 123. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-office-general-service-2`

- **Before:** Task score 300, penalty 0, time used 00:07:25, weight coefficient 0.5. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:07:25, weight coefficient 0.5. AGIBOT model not named.

## 124. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-office-general-service-3`

- **Before:** Task score 300, penalty 0, time used 00:07:48, weight coefficient 0.5. Same final score as the team ranked above; sheet order kept. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:07:48, weight coefficient 0.5. Same final score as the team ranked above; order as on the official sheet. AGIBOT model not named.

## 125. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-industrial-packing-storage-1`

- **Before:** Task score 300, penalty 0, time used 00:08:32, weight coefficient 0.5. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:08:32, weight coefficient 0.5. AGIBOT model not named.

## 126. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-industrial-packing-storage-2`

- **Before:** Task score 300, penalty 0, time used 00:11:47, weight coefficient 0.5. Same final score as the team ranked above; sheet order kept. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 0, time used 00:11:47, weight coefficient 0.5. Same final score as the team ranked above; order as on the official sheet. AGIBOT model not named.

## 127. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-industrial-packing-storage-3`

- **Before:** Task score 300, penalty 10, time used 00:11:16, weight coefficient 0.5. AGIBOT model not named; not linked.
- **After:** Task score 300, penalty 10, time used 00:11:16, weight coefficient 0.5. AGIBOT model not named.

## 128. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-ev-charging-1`

- **Before:** Task score 300, penalty 0, time used 00:06:47, weight coefficient 1. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Task score 300, penalty 0, time used 00:06:47, weight coefficient 1. || Robot model not named.

## 129. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-ev-charging-2`

- **Before:** Task score 300, penalty 0, time used 00:17:03, weight coefficient 1. Same final score as the team ranked above; sheet order kept.
- **After:** Task score 300, penalty 0, time used 00:17:03, weight coefficient 1. Same final score as the team ranked above; order as on the official sheet.

## 130. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-ev-charging-3`

- **Before:** Task score 160, penalty 0, time used 00:13:54, weight coefficient 1. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Task score 160, penalty 0, time used 00:13:54, weight coefficient 1. || Robot model not named.

## 131. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-industrial-assembly-loading-1`

- **Before:** Task score 247, penalty 10, time used 00:17:29, weight coefficient 1. AGIBOT model not named; not linked.
- **After:** Task score 247, penalty 10, time used 00:17:29, weight coefficient 1. AGIBOT model not named.

## 132. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-industrial-assembly-loading-2`

- **Before:** Task score 240, penalty 15, time used 00:17:49, weight coefficient 1. AGIBOT model not named; not linked.
- **After:** Task score 240, penalty 15, time used 00:17:49, weight coefficient 1. AGIBOT model not named.

## 133. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-retail-service-2`

- **Before:** Task score 300, penalty 0, time used 00:08:15, weight coefficient 1. Same final score as the team ranked above; sheet order kept.
- **After:** Task score 300, penalty 0, time used 00:08:15, weight coefficient 1. Same final score as the team ranked above; order as on the official sheet.

## 134. `whrg-2026.json` (1 row)

Rows: `whrg-2026-scenario-retail-service-3`

- **Before:** Task score 300, penalty 0, time used 00:08:22, weight coefficient 1. Same final score as the team ranked above; sheet order kept.
- **After:** Task score 300, penalty 0, time used 00:08:22, weight coefficient 1. Same final score as the team ranked above; order as on the official sheet.

## 135. `whrg-2026.json` (14 rows)

Rows: `whrg-2026-dexterous-hand-block-building-1`, `whrg-2026-dexterous-hand-block-building-3`, `whrg-2026-dexterous-hand-powder-weighing-1`, `whrg-2026-dexterous-hand-tweezers-beans-1`, `whrg-2026-dexterous-hand-tweezers-beans-2`, `whrg-2026-dexterous-hand-power-tool-assembly-3`, `whrg-2026-dexterous-hand-nail-fixing-1`, `whrg-2026-dexterous-hand-nail-fixing-2`, `whrg-2026-dexterous-hand-unpacking-1`, `whrg-2026-dexterous-hand-unpacking-2`, `whrg-2026-dexterous-hand-cable-connection-1`, `whrg-2026-dexterous-hand-bottle-opening-1`, `whrg-2026-dexterous-hand-bottle-opening-2`, `whrg-2026-dexterous-hand-bottle-opening-3`

- **Before:** Robot or hand model not named on the sheet. AGIBOT team; not linked.
- **After:** Robot or hand model not named on the sheet. AGIBOT team.

## 136. `whrg-2026.json` (5 rows)

Rows: `whrg-2026-dexterous-hand-powder-weighing-3`, `whrg-2026-dexterous-hand-tweezers-beans-3`, `whrg-2026-dexterous-hand-nail-fixing-3`, `whrg-2026-dexterous-hand-unpacking-3`, `whrg-2026-dexterous-hand-cable-connection-3`

- **Before:** Robot or hand model not named on the sheet. || oemKey 'tiangong' set because the team name carries 北京人形 (Beijing Humanoid Robot Innovation Center); the robot model is not named, so this is a filter slug only and there is no robotId.
- **After:** Robot or hand model not named on the sheet.
