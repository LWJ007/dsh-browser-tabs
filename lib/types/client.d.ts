/**
 * Type declarations for dsh-browser-tabs client side.
 *
 * The client registers `/tabs` as a popupSelect command. Typing `/tabs` opens
 * a picker listing browser tabs; selecting one writes its URL into the
 * composer via `conversation.input.setDraft`.
 *
 * @module dsh-browser-tabs/client
 */

/** One popupSelect option row. */
export interface TabSelectOption {
  /** Stable option id (the tab id). */
  id: string;
  /** Display label (tab title). */
  label: string;
  /** Detail line (tab URL). */
  detail?: string;
}

/** Cordis client plugin identity. */
export declare const name: string;
/** Services this client plugin injects. */
export declare const inject: string[];
/** Cordis client apply entry. */
export declare function apply(ctx: unknown): void;