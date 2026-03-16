import { Box, Typography } from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { COLORS } from '@/constants/colors';

interface ShowCardNumberProps {
  show: boolean;
  onToggle: () => void;
}

export default function ShowCardNumber({ show, onToggle }: ShowCardNumberProps) {
  return (
    <Box
      component="button"
      onClick={onToggle}
      aria-label={show ? 'Hide card number' : 'Show card number'}
      aria-pressed={show}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.75,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: COLORS.primaryGreen,
        fontSize: 13,
        fontWeight: 600,
        fontFamily: 'inherit',
        p: 0,
        '&:hover': { opacity: 0.8 },
      }}
    >
      {show ? <VisibilityOffOutlinedIcon sx={{ fontSize: 18 }} /> : <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />}
      <Typography component="span" sx={{ fontSize: 'inherit', fontWeight: 'inherit', color: 'inherit' }}>
        {show ? 'Hide card number' : 'Show card number'}
      </Typography>
    </Box>
  );
}
