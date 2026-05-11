import type { Transcript } from '../types';

/**
 * ── Transcript Data ──────────────────────────────────────────────────────────
 *
 * src/data/transcript.json contains the real word-level timestamp data.
 * Spacing tokens (type: "spacing") are pre-filtered — the JSON only
 * contains type: "word" entries so no runtime filtering is needed.
 *
 * To swap in a different transcript, replace transcript.json with your own
 * file following the same shape:
 *
 * {
 *   "text": "Full transcript string",
 *   "words": [
 *     { "text": "Hi,", "start": 0.24, "end": 0.5, "type": "word" },
 *     ...
 *   ]
 * }
 *
 * Duration is derived automatically from the last word's end time.
 * The real video element also calls onDurationReady() which syncs the
 * true duration into Redux once video metadata loads.
 */
import transcriptJson from './transcript.json';

export const TRANSCRIPT_DATA: Transcript = transcriptJson as Transcript;

/**
 * fetchTranscript — mock API wrapper.
 *
 * Replace the body with a real fetch() call when your backend is ready:
 *   const res = await fetch('https://your-api.com/transcript/123');
 *   return res.json();
 */
export async function fetchTranscript(): Promise<Transcript> {
  return new Promise((resolve) => setTimeout(() => resolve(TRANSCRIPT_DATA), 150));
}
