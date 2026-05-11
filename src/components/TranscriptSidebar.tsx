import { useRef, useEffect, useMemo, useCallback, memo } from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import RestoreIcon from '@mui/icons-material/Restore';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { seekTo, toggleWordSelect, skipWords, unskipWords } from '../store/playerSlice';
import type { Word } from '../types';

// ── Single word chip — memoized with custom equality to avoid mass re-renders ──
interface WordChipProps {
  word: Word;
  idx: number;
  isActive: boolean;
  isSkipped: boolean;
  isSelected: boolean;
  onClick: (idx: number) => void;
}

const WordChip = memo(
  ({ word, idx, isActive, isSkipped, isSelected, onClick }: WordChipProps) => (
    <Box
      component="span"
      data-word-idx={idx}
      onClick={() => onClick(idx)}
      title={`${word.start.toFixed(2)}s – ${word.end.toFixed(2)}s`}
      sx={{
        display: 'inline',
        cursor: 'pointer',
        borderRadius: '3px',
        px: '2px',
        py: '1px',
        transition: 'background 0.1s, color 0.1s',
        fontFamily: 'Sora, sans-serif',
        fontSize: '13.5px',
        lineHeight: 1.95,
        textDecoration: isSkipped ? 'line-through' : 'none',
        color: isActive
          ? '#ffd166'
          : isSkipped
          ? '#ff6584'
          : isSelected
          ? '#e8eaf0'
          : 'rgba(232,234,240,0.72)',
        fontWeight: isActive ? 500 : 400,
        background: isSelected ? 'rgba(108,99,255,0.22)' : 'transparent',
        outline: isSelected ? '1px solid rgba(108,99,255,0.55)' : 'none',
        opacity: isSkipped ? 0.65 : 1,
        '&:hover': {
          background: isSelected ? 'rgba(108,99,255,0.3)' : 'rgba(255,255,255,0.07)',
        },
      }}
    >
      {word.text}
    </Box>
  ),
  // Custom equality — only re-render when relevant flags change
  (prev, next) =>
    prev.isActive === next.isActive &&
    prev.isSkipped === next.isSkipped &&
    prev.isSelected === next.isSelected
);
WordChip.displayName = 'WordChip';

// ── Main Transcript Sidebar ────────────────────────────────────────────────────
interface TranscriptSidebarProps {
  words: Word[];
}

const TranscriptSidebar = memo(({ words }: TranscriptSidebarProps) => {
  const dispatch = useAppDispatch();
  const currentTime = useAppSelector((s) => s.player.currentTime);
  const skippedWordIds = useAppSelector((s) => s.player.skippedWordIds);
  const selectedWordIds = useAppSelector((s) => s.player.selectedWordIds);

  const scrollRef = useRef<HTMLDivElement>(null);

  const skippedSet = useMemo(() => new Set(skippedWordIds), [skippedWordIds]);
  const selectedSet = useMemo(() => new Set(selectedWordIds), [selectedWordIds]);

  // ── Active word index ──────────────────────────────────────────────────────
  const activeIdx = useMemo(() => {
    // First try: word whose range contains currentTime
    for (let i = 0; i < words.length; i++) {
      if (!skippedSet.has(i) && currentTime >= words[i].start && currentTime <= words[i].end) {
        return i;
      }
    }
    // Fallback: last non-skipped word whose start is before currentTime
    for (let i = words.length - 1; i >= 0; i--) {
      if (!skippedSet.has(i) && currentTime >= words[i].start) return i;
    }
    return -1;
  }, [currentTime, words, skippedSet]);

  // Auto-scroll active word into view (smooth, centred in scroll area)
  useEffect(() => {
    if (activeIdx < 0 || !scrollRef.current) return;
    const container = scrollRef.current;
    const wordEl = container.querySelector(`[data-word-idx="${activeIdx}"]`) as HTMLElement | null;
    if (!wordEl) return;
    const offsetTop = wordEl.offsetTop - container.offsetTop;
    container.scrollTo({ top: offsetTop - container.clientHeight / 3, behavior: 'smooth' });
  }, [activeIdx]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleWordClick = useCallback(
    (idx: number) => {
      // Seek to word timestamp AND toggle selection
      dispatch(seekTo(words[idx].start));
      dispatch(toggleWordSelect(idx));
    },
    [dispatch, words]
  );

  const handleSkip = useCallback(() => {
    dispatch(skipWords(selectedWordIds));
  }, [dispatch, selectedWordIds]);

  const handleUnskip = useCallback(() => {
    dispatch(unskipWords(selectedWordIds));
  }, [dispatch, selectedWordIds]);

  const hasSelection = selectedWordIds.length > 0;
  const someSelectedAreSkipped = selectedWordIds.some((i) => skippedSet.has(i));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <Box
        sx={{
          px: 2, py: 1.5,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <Typography
          sx={{
            fontSize: 11, fontWeight: 500, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'rgba(122,130,153,1)',
            fontFamily: 'Sora, sans-serif',
          }}
        >
          Script
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {/* Skipped count badge */}
          {skippedWordIds.length > 0 && (
            <Chip
              label={`${skippedWordIds.length} skipped`}
              size="small"
              sx={{
                fontSize: 10, height: 20,
                background: 'rgba(255,101,132,0.12)', color: '#ff6584',
                border: '1px solid rgba(255,101,132,0.3)',
                fontFamily: 'DM Mono, monospace',
              }}
            />
          )}

          {/* Skip / Unskip action button — appears when words are selected */}
          {hasSelection && (
            someSelectedAreSkipped ? (
              <Button
                size="small"
                startIcon={<RestoreIcon sx={{ fontSize: '12px !important' }} />}
                onClick={handleUnskip}
                sx={{
                  fontSize: 11, py: 0.3, px: 1, minWidth: 0, borderRadius: '20px',
                  border: '1px solid #6c63ff', color: '#6c63ff',
                  textTransform: 'none', fontFamily: 'Sora, sans-serif',
                  '&:hover': { background: '#6c63ff', color: 'white' },
                }}
              >
                Unskip
              </Button>
            ) : (
              <Button
                size="small"
                startIcon={<SkipNextIcon sx={{ fontSize: '12px !important' }} />}
                onClick={handleSkip}
                sx={{
                  fontSize: 11, py: 0.3, px: 1, minWidth: 0, borderRadius: '20px',
                  border: '1px solid #6c63ff', color: '#6c63ff',
                  textTransform: 'none', fontFamily: 'Sora, sans-serif',
                  '&:hover': { background: '#6c63ff', color: 'white' },
                }}
              >
                Skip
              </Button>
            )
          )}

          {!hasSelection && (
            <Typography sx={{ fontSize: 10, color: 'rgba(122,130,153,0.6)', fontFamily: 'Sora, sans-serif' }}>
              Click words to select
            </Typography>
          )}
        </Box>
      </Box>

      {/* ── Scrollable transcript ─────────────────────────────────────────── */}
      <Box
        ref={scrollRef}
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: 2,
          py: 1.5,
          userSelect: 'text',
          '&::-webkit-scrollbar': { width: 3 },
          '&::-webkit-scrollbar-track': { background: 'transparent' },
          '&::-webkit-scrollbar-thumb': { background: 'rgba(255,255,255,0.12)', borderRadius: 10 },
        }}
      >
        {words.map((w, i) => (
          <span key={i}>
            <WordChip
              word={w}
              idx={i}
              isActive={i === activeIdx}
              isSkipped={skippedSet.has(i)}
              isSelected={selectedSet.has(i)}
              onClick={handleWordClick}
            />
            {' '}
          </span>
        ))}
      </Box>
    </Box>
  );
});

TranscriptSidebar.displayName = 'TranscriptSidebar';
export default TranscriptSidebar;
