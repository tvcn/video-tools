# Sync drift math: how many frames 24fps and 23.976fps drift apart · Work record

> Copy one sheet per run; fill the conditions, follow the four steps, then check every acceptance item. Template: `tool-sync-drift-calc-record.en.md`.

## Fixed information
| Item | Value for this run |
|---|---|
| Topic | Sync drift math: how many frames 24fps and 23.976fps drift apart |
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
- [ ] Step 1 done: Check project frame rate: confirm the sequence frame rate matches the camera; never mix 24 and 23.976 in one sequence.
- [ ] Step 2 done: Compute expected drift: duration in seconds x frame rate x 0.001 gives drifted frames; ten minutes at 24fps is 600 x 24 x 0.001 = 14.4 frames.
- [ ] Step 3 done: Clap-check head and tail: clap once at the start and again near nine minutes, then compare waveform or lip sync against the predicted drift.
- [ ] Step 4 done: Correct or relink: if drift exceeds one and a half frames, reinterpret footage at the correct frame rate or regenerate matching proxies and relink.
- [ ] Recompute the worked example once and retest within the stated tolerance

## Filled example

| Item | Filled value | Result |
|---|---|---|
| Sync drift math: how many frames 24fps and 23.976fps drift apart step 1: Check project frame rate: confirm the sequence frame rate matches the  drifts off target | Stop at step 1, check inputs and logged evidence before continuing | Redo step 1 and record one recomputable result |
| Sync drift math: how many frames 24fps and 23.976fps drift apart step 2: Compute expected drift: duration in seconds x frame rate x 0.001 gives drifts off target | Stop at step 2, check inputs and logged evidence before continuing | Redo step 2 and record one recomputable result |
