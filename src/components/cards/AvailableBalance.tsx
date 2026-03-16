import { Box, Typography } from '@mui/material';
import { COLORS } from '@/constants/colors';

interface AvailableBalanceProps {
  amount: number;
  currency?: string;
}

export default function AvailableBalance({ amount, currency = 'S$' }: AvailableBalanceProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography sx={{ fontSize: 14, color: COLORS.textPrimary, mb: 1 }}>
        Available balance
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            bgcolor: COLORS.primaryGreen,
            color: COLORS.white,
            borderRadius: '4px',
            px: 1.5,
            py: 0.25,
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {currency}
        </Box>
        <Typography sx={{ fontSize: 24, fontWeight: 700 }}>
          {amount.toLocaleString()}
        </Typography>
      </Box>
    </Box>
  );
}
