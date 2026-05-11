import { memo, useCallback } from 'react';
import { Box, Slider, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { setPadding, setRounding } from '../store/playerSlice';

const sliderSx = {
  color: '#6c63ff',
  height: 3,
  '& .MuiSlider-thumb': {
    width: 14,
    height: 14,
    backgroundColor: '#6c63ff',
    border: '2px solid #0d0f14',
    boxShadow: '0 0 0 3px rgba(108,99,255,0.2)',
    transition: 'box-shadow 0.1s',
    '&:hover': { boxShadow: '0 0 0 5px rgba(108,99,255,0.25)' },
  },
  '& .MuiSlider-track': { border: 'none' },
  '& .MuiSlider-rail': { opacity: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
};

const VideoControls = memo(() => {
  const dispatch = useAppDispatch();
  const padding = useAppSelector((s) => s.player.padding);
  const rounding = useAppSelector((s) => s.player.rounding);

  const handlePadding = useCallback(
    (_: Event, v: number | number[]) => dispatch(setPadding(v as number)),
    [dispatch]
  );

  const handleRounding = useCallback(
    (_: Event, v: number | number[]) => dispatch(setRounding(v as number)),
    [dispatch]
  );

  const labelRow = (label: string, value: number) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
      <Typography
        sx={{
          fontSize: 11, fontWeight: 500, letterSpacing: '0.05em',
          textTransform: 'uppercase', color: 'rgba(122,130,153,1)',
          fontFamily: 'Sora, sans-serif',
        }}
      >
        {label}
      </Typography>
      <Typography sx={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#6c63ff' }}>
        {Math.round(value)}
      </Typography>
    </Box>
  );

  const endLabel = (text: string) => (
    <Typography sx={{ fontSize: 10, color: 'rgba(122,130,153,0.5)', fontFamily: 'DM Mono, monospace', minWidth: 12 }}>
      {text}
    </Typography>
  );

  return (
    <Box sx={{ px: 2, py: 1.5, borderTop: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }}>

      {/* Padding slider */}
      <Box sx={{ mb: 1.5 }}>
        {labelRow('Padding', padding)}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {endLabel('0')}
          <Slider min={0} max={40} step={1} value={padding} onChange={handlePadding} sx={{ ...sliderSx, flex: 1 }} />
          {endLabel('40')}
        </Box>
      </Box>

      {/* Rounding slider */}
      <Box>
        {labelRow('Rounding', rounding)}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {endLabel('0')}
          <Slider min={0} max={32} step={1} value={rounding} onChange={handleRounding} sx={{ ...sliderSx, flex: 1 }} />
          {endLabel('32')}
        </Box>
      </Box>
    </Box>
  );
});

VideoControls.displayName = 'VideoControls';
export default VideoControls;
