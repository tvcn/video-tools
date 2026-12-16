# Platform delivery specs: three common vertical rejection causes and fixes · Work record

> Copy one sheet per run; fill the conditions, follow the four steps, then check every acceptance item. Template: `tool-delivery-spec-check-record.en.md`.

## Fixed information
| Item | Value for this run |
|---|---|
| Topic | Platform delivery specs: three common vertical rejection causes and fixes |
| Run and re-check log |  |
| Date |  |
| Operator |  |

## Execution log
| Step | Done? | Evidence / filename |
|---|---|---|
| 1 |  |  |
| 2 |  |  |
| 3 |  |  |
| 4 |  |  |

## Acceptance
- [ ] Step 1 done: Check resolution: export 1,080 by 1,920 at 9:16 with square pixels, never passing 720 by 1,280 off as 1080p and forcing upscaling.
- [ ] Step 2 done: Match bitrate: read the platform's current recommended upload bitrate and aim near it rather than blindly pushing 50Mbps, which still gets recompressed.
- [ ] Step 3 done: Check audio: confirm AAC, 48kHz and two channels with peaks under -3dBTP so one ear is not silent.
- [ ] Step 4 done: Check safe areas: keep titles and captions in the middle area with 10% top and bottom margins, export one preview and confirm overlays do not cover text.
- [ ] Recompute the worked example once and retest within the stated tolerance

## Filled example

| Item | Filled value | Result |
|---|---|---|
| Platform delivery specs: three common vertical rejection causes and fixes step 1: Check resolution: export 1,080 by 1,920 at 9:16 with square pixels, ne drifts off target | Stop at step 1, check inputs and logged evidence before continuing | Redo step 1 and record one recomputable result |
| Platform delivery specs: three common vertical rejection causes and fixes step 2: Match bitrate: read the platform's current recommended upload bitrate  drifts off target | Stop at step 2, check inputs and logged evidence before continuing | Redo step 2 and record one recomputable result |
