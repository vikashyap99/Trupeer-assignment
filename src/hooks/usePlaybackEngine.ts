import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from './useRedux';
import { setCurrentTime, setIsPlaying } from '../store/playerSlice';
import type { Word } from '../types';

/**
 * RAF-based playback engine.
 *
 * - Drives currentTime forward in real time using requestAnimationFrame
 * - Automatically jumps over skipped words
 * - Dispatches to Redux at ~30fps (throttled) to avoid flooding re-renders
 * - Three.js player reads currentTimeRef directly at 60fps — zero extra renders
 * - Also syncs the real <video> element via videoRef when provided
 */
export function usePlaybackEngine(
  words: Word[],
  currentTimeRef: React.MutableRefObject<number>,
  videoRef?: React.MutableRefObject<HTMLVideoElement | null>
) {
  const dispatch = useAppDispatch();
  const isPlaying = useAppSelector((s) => s.player.isPlaying);
  const duration = useAppSelector((s) => s.player.duration);
  const skippedWordIds = useAppSelector((s) => s.player.skippedWordIds);

  const skippedSet = useRef(new Set<number>());
  const rafRef = useRef<number>(0);
  const lastNowRef = useRef<number>(0);
  const lastDispatchedTime = useRef<number>(-1);

  // Keep skipped set in sync (no effect re-run needed)
  skippedSet.current = new Set(skippedWordIds);

  useEffect(() => {
    if (!isPlaying) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    lastNowRef.current = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastNowRef.current) / 1000;
      lastNowRef.current = now;

      let next = currentTimeRef.current + dt;

      // Jump over every skipped word in order
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (skippedSet.current.has(i) && next >= w.start && next < w.end) {
          next = w.end + 0.01;
        }
      }

      // End of video
      if (duration > 0 && next >= duration) {
        currentTimeRef.current = 0;
        if (videoRef?.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
        dispatch(setCurrentTime(0));
        dispatch(setIsPlaying(false));
        return;
      }

      currentTimeRef.current = next;

      // Sync real video element time if it drifts more than 0.3s
      if (videoRef?.current) {
        const vid = videoRef.current;
        if (Math.abs(vid.currentTime - next) > 0.3) {
          vid.currentTime = next;
        }
      }

      // Throttle Redux dispatch to ~30fps
      const frame30 = Math.floor(next * 30);
      if (frame30 !== Math.floor(lastDispatchedTime.current * 30)) {
        lastDispatchedTime.current = next;
        dispatch(setCurrentTime(next));
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying, duration, words, dispatch, currentTimeRef, videoRef]);
}
