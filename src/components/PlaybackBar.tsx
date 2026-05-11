import { useCallback, useRef, useMemo, memo } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { togglePlay, seekTo } from '../store/playerSlice';

function fmt(t: number): string {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const PlaybackBar = memo(() => {
  const dispatch = useAppDispatch();
  const isPlaying = useAppSelector((s) => s.player.isPlaying);
  const currentTime = useAppSelector((s) => s.player.currentTime);
  const duration = useAppSelector((s) => s.player.duration);
  const skippedCount = useAppSelector((s) => s.player.skippedWordIds.length);

  const timelineRef = useRef<HTMLDivElement>(null);

  const progress = duration > 0 ? currentTime / duration : 0;

  // Build tick marks every 15 seconds
  const ticks = useMemo(() => {
    if (duration <= 0) return [];
    const step = duration > 120 ? 30 : 15;
    const t: number[] = [];
    for (let s = 0; s <= duration; s += step) t.push(s);
    return t;
  }, [duration]);

  const seekFromX = useCallback(
    (clientX: number) => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      dispatch(seekTo(ratio * duration));
    },
    [dispatch, duration]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      seekFromX(e.clientX);
      const onMove = (ev: MouseEvent) => seekFromX(ev.clientX);
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [seekFromX]
  );

  return (
    <Box
      sx={{
        px: 2.5,
        pt: 1.5,
        pb: 2,
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: '#161a22',
        flexShrink: 0,
      }}
    >
      {/* ── Timeline ────────────────────────────────────────────────────── */}
      <Box sx={{ mb: 1.5 }}>
        <Box
          ref={timelineRef}
          onMouseDown={handleMouseDown}
          sx={{
            position: 'relative',
            height: 4,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.1)',
            cursor: 'pointer',
            mb: 0.75,
            '&:hover .thumb': { transform: 'translate(-50%,-50%) scale(1.3)' },
          }}
        >
          {/* Filled progress */}
          <Box
            sx={{
              position: 'absolute', left: 0, top: 0,
              height: '100%', width: `${progress * 100}%`,
              background: '#6c63ff', borderRadius: 10,
              pointerEvents: 'none', transition: 'width 0.05s linear',
            }}
          />
          {/* Scrub thumb */}
          <Box
            className="thumb"
            sx={{
              position: 'absolute', top: '50%', left: `${progress * 100}%`,
              transform: 'translate(-50%,-50%)',
              width: 13, height: 13, borderRadius: '50%',
              background: '#6c63ff', border: '2px solid #0d0f14',
              boxShadow: '0 0 0 3px rgba(108,99,255,0.25)',
              pointerEvents: 'none', transition: 'transform 0.1s',
            }}
          />
        </Box>

        {/* Tick marks */}
        {ticks.length > 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', px: '1px' }}>
            {ticks.map((s) => (
              <Box key={s} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                <Box sx={{ width: 1, height: 4, background: 'rgba(255,255,255,0.15)' }} />
                <Typography sx={{ fontSize: 9, fontFamily: 'DM Mono, monospace', color: 'rgba(122,130,153,0.7)' }}>
                  {fmt(s)}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* ── Controls row ─────────────────────────────────────────────────── */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>

        {/* Play / Pause */}
        <IconButton
          onClick={() => dispatch(togglePlay())}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          sx={{
            width: 38, height: 38, borderRadius: '50%',
            background: '#6c63ff',
            boxShadow: '0 0 0 4px rgba(108,99,255,0.2)',
            color: 'white',
            '&:hover': { background: '#7c74ff', boxShadow: '0 0 0 6px rgba(108,99,255,0.25)' },
          }}
        >
          {isPlaying
            ? <PauseIcon sx={{ fontSize: 18 }} />
            : <PlayArrowIcon sx={{ fontSize: 20 }} />
          }
        </IconButton>

        {/* Time display */}
        <Typography sx={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'rgba(122,130,153,1)' }}>
          <Box component="strong" sx={{ color: '#e8eaf0', fontWeight: 500 }}>
            {fmt(currentTime)}
          </Box>
          {' / '}{fmt(duration)}
        </Typography>

        <Box sx={{ flex: 1 }} />

        {/* Skipped words indicator */}
        {skippedCount > 0 && (
          <Typography sx={{ fontSize: 11, fontFamily: 'DM Mono, monospace', color: 'rgba(255,101,132,0.75)' }}>
            {skippedCount} word{skippedCount !== 1 ? 's' : ''} skipped
          </Typography>
        )}
      </Box>
    </Box>
  );
});

PlaybackBar.displayName = 'PlaybackBar';
export default PlaybackBar;
