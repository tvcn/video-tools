# Bitrate Calculator: Set the Average, Then Plan Capacity Record Template

Use: duplicate one record per project and turn the article into an auditable sheet. Write “unconfirmed” for unknown values. Evidence, not intentions, thumbnails or verbal promises, closes an item. Add a new version after repair; do not overwrite the original record.

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Duration: 10×60 | Duration: 10×60 | 600 seconds |

## 1. Record object

| Item | Record |
|---|---|
| Project / location / version |  |
| Date and time |  |
| Owner |  |
| Reviewer |  |
| What this record cannot prove |  |
| Evidence location |  |

## 2. Preconditions and evidence

| Condition or risk | Source and evidence | Completion signal | Owner / date | Result |
|---|---|---|---|---|
| Final duration: 10 minutes |  |  |  | Unconfirmed |
| Target size: 4GB |  |  |  | Unconfirmed |
| Decimal GB |  |  |  | Unconfirmed |
| Average video bitrate |  |  |  | Unconfirmed |
| VBR peak and buffer |  |  |  | Unconfirmed |
| Audio, container and proxy budget |  |  |  | Unconfirmed |
| Shot and copy count |  |  |  | Unconfirmed |
| Upload and playback limits |  |  |  | Unconfirmed |

## 3. Execution log

| Step | Action taken | Evidence / file | Owner | Status |
|---|---|---|---|---|
| 1. Lock the delivery version and record its final seconds; the default is 600, not total footage duration. |  |  |  | Not started |
| 2. State whether 4GB means “pure-video budget” or “all-content ceiling,” and confirm decimal GB. |  |  |  | Not started |
| 3. Enter 10 and 4. Record 53.3Mbps and retain 53.333… before rounding so later steps do not compound error. |  |  |  | Not started |
| 4. If 4GB includes everything, list audio, container, subtitle or proxy budgets independently. If unknown, use one explicitly stated planning allowance and only one deduction path. |  |  |  | Not started |
| 5. Record average, peak and control mode separately. CBR stays near a target; VBR may move above or below it, so complex shots need actual-file review. |  |  |  | Not started |
| 6. Put the export target, peak limit, buffer settings and audio tracks into the preset, then encode a sample with shadows, motion, grain and subtitles. |  |  |  | Not started |
| 7. Read actual file size, total bitrate and video average bitrate. If capacity is short, revise shot structure, the average target or media allocation. |  |  |  | Not started |
| 8. Schedule each destination using real free capacity, copy count, audio/container overhead, planning allowance and copy windows before approving format or upload. |  |  |  | Not started |

## 4. Decisions and alternatives

| Field situation | Action taken | Alternative | Reason rejected | Verification |
|---|---|---|---|---|
| 4GB means pure video |  |  |  |  |
| 4GB is a total ceiling |  |  |  |  |
| VBR sample exceeds target |  |  |  |  |
| Average passes but peak fails |  |  |  |  |
| Upload fails or is rejected |  |  |  |  |
| One drive lacks capacity |  |  |  |  |
| Transfer succeeds but playback stutters |  |  |  |  |

## 5. Failures and repairs

| Symptom | Confirmed cause | Repair performed | Retest evidence | Result / owner |
|---|---|---|---|---|
| Default result is written as 533Mbps | Missing the eightfold Mb-to-MB conversion |  |  |  |
| 53.3Mbps is described as all-content | Audio, container and subtitle boundaries were omitted |  |  |  |
| VBR size equals peak × duration | Instantaneous peak was mistaken for duration average |  |  |  |
| File still exceeds 4GB after allowance | Real overhead exceeds the teaching 10% or average drifts |  |  |  |
| Two copies total 8.8GB but do not fit | Existing files and formatted free space were ignored |  |  |  |
| Capacity fits but recording stops | Sustained writing, card type, heat or segment limit |  |  |  |
| Upload succeeds but playback is wrong | Preset, color tags or container mismatch |  |  |  |

## 6. Acceptance

- [ ] Defaults remain 10 minutes and 4GB, with calculator and formula both giving about 53.3Mbps.
- [ ] Page and record state that this result excludes audio, container and other extra tracks.
- [ ] The decimal-GB unit and “pure-video” or “total-ceiling” boundary are written down.
- [ ] Average, peak and CBR/VBR are recorded separately; peak × duration is not used as file size.
- [ ] The teaching 10% allowance is applied once and checked separately against actual track budgets.
- [ ] The total-ceiling teaching path recalculates to a 3.6GB video budget and about 48Mbps.
- [ ] Copy capacity is checked against real destinations, overhead and copy windows, not label capacity alone.
- [ ] Actual encoded files, recipient specifications and device tests provide evidence; every example value is labeled as a teaching assumption.

## 7. Version, open items and boundaries

- Record version / reason changed:
- Open item / owner / deadline:
- Retest time / trigger:
- Final result: pass, conditional pass or fail.

Numbers, roles and workflows shown here are teaching settings, not contract, legal, tax, product testing or platform recommendations.
Formula, defaults and bilingual wording reviewed on 2026-11-28: 10 minutes and decimal 4GB recalculate to 53.333…Mbps. No real clips were recorded or uploaded; 5%–10%, two copies and 20GB free space are teaching assumptions, not platform rules, market quotes or measurements.
