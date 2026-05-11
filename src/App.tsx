import { useEffect, useRef, useState, useCallback } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import ThreePlayer from './components/ThreePlayer';
import TranscriptSidebar from './components/TranscriptSidebar';
import VideoControls from './components/VideoControls';
import PlaybackBar from './components/PlaybackBar';
import { useAppSelector, useAppDispatch } from './hooks/useRedux';
import { usePlaybackEngine } from './hooks/usePlaybackEngine';
import { fetchTranscript } from './data/transcript';
import { setDuration, setCurrentTime } from './store/playerSlice';
import type { Transcript } from './types';

export default function App() {
  const dispatch = useAppDispatch();
  const [transcript, setTranscript] = useState<Transcript | null>(null);
  const [loading, setLoading] = useState(true);

  const padding = useAppSelector((s) => s.player.padding);
  const rounding = useAppSelector((s) => s.player.rounding);
  const isPlaying = useAppSelector((s) => s.player.isPlaying);

  /**
   * currentTimeRef — shared between App, usePlaybackEngine, and ThreePlayer.
   * Three.js reads this directly at 60fps. Redux receives throttled updates at ~30fps.
   */
  const currentTimeRef = useRef(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Keep ref in sync when Redux time changes (e.g. from scrubbing in PlaybackBar)
  const reduxTime = useAppSelector((s) => s.player.currentTime);
  useEffect(() => {
    currentTimeRef.current = reduxTime;
  }, [reduxTime]);

  // Called by ThreePlayer once the video element fires loadedmetadata
  const handleDurationReady = useCallback(
    (duration: number) => {
      dispatch(setDuration(duration));
      dispatch(setCurrentTime(0));
    },
    [dispatch]
  );

  // Fetch transcript via mock API on mount
  useEffect(() => {
    fetchTranscript().then((t) => {
      setTranscript(t);
      setLoading(false);
    });
  }, []);

  // RAF-based playback engine — advances currentTimeRef, dispatches to Redux,
  // jumps over skipped words, and syncs the real <video> element
  usePlaybackEngine(transcript?.words ?? [], currentTimeRef, videoRef);

  if (loading) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0d0f14',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <CircularProgress sx={{ color: '#6c63ff' }} />
        <Typography sx={{ fontSize: 13, color: 'rgba(122,130,153,0.8)', fontFamily: 'Sora, sans-serif' }}>
          Loading transcript…
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#0d0f14', overflow: 'hidden' }}>

      {/* ── Top Bar ──────────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          height: 48,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          background: '#161a22',
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 28, height: 28, borderRadius: '8px',
              background: 'rgba(108,99,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="8" width="2.5" height="6" rx="1" fill="#6c63ff" />
              <rect x="6.5" y="4.5" width="2.5" height="9.5" rx="1" fill="#6c63ff" opacity="0.7" />
              <rect x="11" y="2" width="2.5" height="12" rx="1" fill="#6c63ff" opacity="0.4" />
            </svg>
          </Box>
          <Typography
            sx={{ fontSize: 14, fontWeight: 600, color: '#6c63ff', fontFamily: 'Sora, sans-serif', letterSpacing: '0.04em' }}
          >
            CanvasStudio
          </Typography>
        </Box>

        {/* Tech badge */}
        <Box
          sx={{
            fontSize: 11, color: 'rgba(122,130,153,0.7)', fontFamily: 'DM Mono, monospace',
            background: '#1e2330', px: 1.5, py: 0.5, borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          Three.js · Redux Toolkit · MUI
        </Box>
      </Box>

      {/* ── Main Layout ──────────────────────────────────────────────────── */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ── Left Sidebar ─────────────────────────────────────────────── */}
        <Box
          sx={{
            width: 300,
            flexShrink: 0,
            borderRight: '1px solid rgba(255,255,255,0.08)',
            background: '#161a22',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Transcript — takes all remaining height */}
          <Box sx={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {transcript && <TranscriptSidebar words={transcript.words} />}
          </Box>

          {/* Padding + Rounding controls */}
          <VideoControls />
        </Box>

        {/* ── Right Player Panel ────────────────────────────────────────── */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

          {/* Three.js canvas area */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 3,
              overflow: 'hidden',
            }}
          >
            <ThreePlayer
              padding={padding}
              rounding={rounding}
              isPlaying={isPlaying}
              currentTimeRef={currentTimeRef}
              videoRef={videoRef}
              onDurationReady={handleDurationReady}
            />
          </Box>

          {/* Playback bar — timeline + play/pause */}
          <PlaybackBar />
        </Box>
      </Box>
    </Box>
  );
}
