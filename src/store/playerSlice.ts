import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { PlayerState } from '../types';

const initialState: PlayerState = {
  currentTime: 0,
  isPlaying: false,
  duration: 0,
  padding: 8,
  rounding: 16,
  skippedWordIds: [],
  selectedWordIds: [],
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setDuration(state, action: PayloadAction<number>) {
      state.duration = action.payload;
    },
    setCurrentTime(state, action: PayloadAction<number>) {
      state.currentTime = Math.max(0, Math.min(state.duration || Infinity, action.payload));
    },
    setIsPlaying(state, action: PayloadAction<boolean>) {
      state.isPlaying = action.payload;
    },
    togglePlay(state) {
      state.isPlaying = !state.isPlaying;
    },
    seekTo(state, action: PayloadAction<number>) {
      state.currentTime = Math.max(0, Math.min(state.duration || Infinity, action.payload));
    },
    setPadding(state, action: PayloadAction<number>) {
      state.padding = action.payload;
    },
    setRounding(state, action: PayloadAction<number>) {
      state.rounding = action.payload;
    },
    skipWords(state, action: PayloadAction<number[]>) {
      const toSkip = action.payload.filter((id) => !state.skippedWordIds.includes(id));
      state.skippedWordIds.push(...toSkip);
      state.selectedWordIds = [];
    },
    unskipWords(state, action: PayloadAction<number[]>) {
      const toRemove = new Set(action.payload);
      state.skippedWordIds = state.skippedWordIds.filter((id) => !toRemove.has(id));
      state.selectedWordIds = [];
    },
    toggleWordSelect(state, action: PayloadAction<number>) {
      const idx = state.selectedWordIds.indexOf(action.payload);
      if (idx >= 0) {
        state.selectedWordIds.splice(idx, 1);
      } else {
        state.selectedWordIds.push(action.payload);
      }
    },
    clearSelection(state) {
      state.selectedWordIds = [];
    },
    resetPlayer(state) {
      state.currentTime = 0;
      state.isPlaying = false;
    },
  },
});

export const {
  setDuration,
  setCurrentTime,
  setIsPlaying,
  togglePlay,
  seekTo,
  setPadding,
  setRounding,
  skipWords,
  unskipWords,
  toggleWordSelect,
  clearSelection,
  resetPlayer,
} = playerSlice.actions;

export default playerSlice.reducer;
