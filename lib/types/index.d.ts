/**
 * Type declarations for dsh-browser-tabs host side.
 *
 * The host plugin registers a loopback-only route
 * `GET /api/dsh-browser-tabs/pages` that returns the browser tab list as JSON.
 *
 * @module dsh-browser-tabs
 */

/** One browser tab entry returned by the host route. */
export interface BrowserTab {
  /** 1-based tab id as reported by chrome-devtools-mcp. */
  id: string;
  /** Tab title. */
  title: string;
  /** Tab URL. */
  url: string;
  /** Optional state marker (e.g. "selected"). */
  state?: string;
}

/** Response body of `GET /api/dsh-browser-tabs/pages`. */
export interface BrowserTabsResponse {
  pages: BrowserTab[];
}

/** Error response body. */
export interface BrowserTabsError {
  error: string;
}

/** Cordis plugin identity. */
export declare const name: string;
/** Services this host plugin injects. */
export declare const inject: string[];
/** Cordis apply entry. */
export declare function apply(ctx: unknown): void;