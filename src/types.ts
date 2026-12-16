// public (camelCase) request-path surface, mapped over the snake_case wire shape in mapper.ts.

// stable, machine-readable error identifier from the proxysvc error envelope —
// more granular than the http status. hand-authored (not aliased over the generated
// wire union) so the emitted .d.ts stays a plain string union and doesn't drag the
// whole snake_case `components` shape into the public types. a drift guard in
// tests/types.test.ts fails typecheck if this diverges from the generated union.
export type ErrorCode =
  | "INTERNAL_ERROR"
  | "BAD_REQUEST"
  | "OWN_MEMBERSHIP_UNCHANGEABLE"
  | "EMAIL_CHANGE_UNAVAILABLE"
  | "INCORRECT_PASSWORD"
  | "UNKNOWN_PRICE_ID"
  | "INVALID_METRIC"
  | "INVALID_LOOP"
  | "INVALID_CONTEXT"
  | "INVALID_OUTCOME"
  | "INVALID_REQUEST_ID"
  | "INVALID_DECISIONS"
  | "INVALID_CURSOR"
  | "INVALID_SUMMARY_RANGE"
  | "UNAUTHORIZED"
  | "INVALID_TOKEN"
  | "INVALID_API_KEY"
  | "GITHUB_SIGNATURE_INVALID"
  | "FORBIDDEN"
  | "INSUFFICIENT_SCOPES"
  | "PLAN_TIER_REQUIRED"
  | "EMAIL_NOT_VERIFIED"
  | "SIGNUP_CLOSED"
  | "CHANGE_ANSWER_FORBIDDEN"
  | "CONNECTION_LEVELS_FORBIDDEN"
  | "NOT_FOUND"
  | "USER_NOT_FOUND"
  | "METRIC_NOT_FOUND"
  | "LOOP_NOT_FOUND"
  | "CYCLE_NOT_FOUND"
  | "CHANGE_NOT_FOUND"
  | "CONNECTION_NOT_FOUND"
  | "PIN_TARGET_NOT_FOUND"
  | "OAUTH_REQUEST_NOT_FOUND"
  | "WEBHOOK_NOT_FOUND"
  | "KEY_NOT_FOUND"
  | "AGENT_NOT_FOUND"
  | "GITHUB_NOT_CONNECTED"
  | "CONFLICT"
  | "USER_ALREADY_EXISTS"
  | "LAST_ADMIN"
  | "RESET_LINK_UNAVAILABLE"
  | "MEMBER_DEACTIVATED"
  | "ALREADY_MEMBER"
  | "INVITE_PENDING"
  | "SEAT_LIMIT_REACHED"
  | "API_KEY_LIMIT_REACHED"
  | "METRIC_NAME_TAKEN"
  | "METRIC_IN_USE"
  | "LOOP_KEY_TAKEN"
  | "LOOP_NOT_DRAFT"
  | "LOOP_NOT_PAUSED"
  | "LOOP_NOT_LIVE"
  | "LOOP_NOT_COMMITTED"
  | "LOOP_NOT_PAUSABLE"
  | "LOOP_NOT_RETIRABLE"
  | "LOOP_NOT_CYCLABLE"
  | "LOOP_RETIRED"
  | "CHANGE_NOT_UNDOABLE"
  | "CHANGE_ANSWERED"
  | "CHANGE_NO_LONGER_APPLIES"
  | "AGENT_NAME_TAKEN"
  | "GITHUB_ALREADY_CONNECTED"
  | "UNPROCESSABLE_ENTITY"
  | "INVALID_IDENTITY"
  | "INVALID_WEBHOOK_URL"
  | "INVALID_KEY_LABEL"
  | "INVALID_AGENT_NAME"
  | "INVALID_AGENT_OWNER"
  | "RATE_LIMITED"
  | "INVITE_LIMIT_EXCEEDED"
  | "USAGE_LIMIT_EXCEEDED"
  | "SELECTION_FAILED"
  | "SERVICE_UNAVAILABLE"
  | "GITHUB_UNAVAILABLE";

export interface Context {
  /** who or what sees the decision: a user, a session, an account. required, and
   *  stable for as long as its outcome can arrive. */
  unit: string;
  /** what the app knows about the request, e.g. `{ device: "mobile", plan: "pro" }`.
   *  recorded with the decision. */
  properties?: Record<string, unknown>;
}

export interface Option {
  key: string;
  name?: string;
  /** what the app renders for this option. */
  config: Record<string, unknown>;
}

/** why `select` answered as it did. `offline` comes from the sdk itself, when qbrix
 *  couldn't be reached. */
export type Reason =
  | "live"
  | "committed"
  | "outside_delivery"
  | "paused"
  | "draft"
  | "retired"
  | "offline"
  | (string & {});

export interface Decision {
  /** null only when qbrix couldn't be reached and no `offline` option was given. */
  option: Option | null;
  /** present only when the decision can learn. pass it to `outcome` as it is. */
  requestId: string | null;
  reason: Reason;
}

export interface Settings {
  /** the option to answer with, without throwing, when qbrix can't be reached
   *  (timeout, connection error, 429, or 5xx). */
  offline?: Option;
  /** overrides the client's default timeout (ms) for this call only. */
  timeout?: number;
  /** overrides the client's default max retry attempts for this call only. */
  maxRetries?: number;
}

export interface OutcomeOptions {
  /** makes the outcome count once. minted by the sdk when absent, and kept across
   *  the call's retries. */
  id?: string;
  /** when it happened, as a Date or epoch milliseconds. qbrix uses the time it
   *  receives the outcome when absent. */
  at?: Date | number;
  /** overrides the client's default timeout (ms) for this call only. */
  timeout?: number;
  /** overrides the client's default max retry attempts for this call only. */
  maxRetries?: number;
}

export interface Outcome {
  id: string;
  at: Date;
}

/** where the browser keeps the decisions it served. `local` survives reloads and
 *  pages of the same site; `memory` lasts the page's life, for apps waiting on
 *  consent; `none` remembers nothing, the default outside a browser. */
export type Storage = "local" | "memory" | "none";

export interface TrackOptions {
  /** the decisions token from `decisions()`, carried to where the event happens.
   *  defaults to the decisions this client remembers for the metric. */
  decisions?: string | null;
  /** the unit the event happened to, the same one sent with `select`. */
  unit?: string;
  /** makes the event count once. minted by the sdk when absent, and kept across
   *  retries. */
  id?: string;
  /** when it happened, as a Date or epoch milliseconds. qbrix uses the time it
   *  receives the event when absent. */
  at?: Date | number;
}

export interface Tracked {
  id: string;
  at: Date;
  /** how many decisions the event credits; null when it waits to be matched by
   *  its unit. */
  credited: number | null;
}
