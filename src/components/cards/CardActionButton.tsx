import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface CardActionButtonProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  ariaLabel?: string;
  ariaPressed?: boolean;
}

export default function CardActionButton({ icon, label, onClick, ariaLabel, ariaPressed }: CardActionButtonProps) {
  return (
    <Box
      component="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      aria-pressed={ariaPressed}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        p: 1,
        minWidth: 56,
        fontFamily: 'inherit',
        '&:hover': { opacity: 0.7 },
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          bgcolor: '#EDF3FF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#325BAF',
          fontSize: 20,
        }}
      >
        {icon}
      </Box>
      <Typography sx={{ fontSize: 11, color: '#0C365A', textAlign: 'center' }}>
        {label}
      </Typography>
    </Box>
  );
}
