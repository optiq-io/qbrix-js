---
"@optiqio/qbrix": minor
---

**Loops replace experiments. Needs a qbrix server at 0.3.0 or later.** Pools, experiments and gates are gone from qbrix, and loops replace them. `QbrixClient`, `select(experimentId, …)` and `feedback` are removed: this version can't talk to a server before 0.3.0, and 0.4.x can't talk to 0.3.0.

The client is `Qbrix`, with the request path for loops:

- `select(loop, context, settings?)` takes the loop's key or id and a context with a required `unit` and optional `properties`. It returns a `Decision`: the `option` (key, name, config), a `requestId` when the decision can learn, and the `reason` (`live`, `draft`, `paused`, …).
- When qbrix can't be reached (timeout, connection error, 429, 5xx), `select` never throws. It answers `settings.offline` with `requestId: null` and reason `offline`, or `option: null` when no `offline` was given. Caller errors (400, 401, 403, 404) still throw.
- `outcome(requestId, value, { id?, at? })` reports what happened after one decision and resolves to `{ id, at }`. A null `requestId` sends nothing. The SDK mints `id` once per call, so its retries count once.
- `ErrorCode` lists the codes a qbrix 0.3.0 server sends: the pool, experiment and gate codes are gone.
