export interface Word {
  text: string;
  start: number;  // seconds
  end: number;    // seconds
  type: string;   // "word" | "punct" etc.
}

export interface Transcript {
  text: string;
  words: Word[];
}

export interface PlayerState {
  currentTime: number;
  isPlaying: boolean;
  duration: number;        // set from video loadedmetadata
  padding: number;         // 0–40
  rounding: number;        // 0–32
  skippedWordIds: number[];
  selectedWordIds: number[];
}
