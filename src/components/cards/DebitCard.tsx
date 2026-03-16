import { Box, Typography } from '@mui/material';
import type { Card } from '@/types/card';
import { COLORS } from '@/constants/colors';

interface DebitCardProps {
  card: Card;
  showNumber: boolean;
}

function formatCardNumber(cardNumber: string, show: boolean): string {
  const groups = cardNumber.match(/.{1,4}/g) ?? [];
  if (show) return groups.join('  ');
  return groups.map((g, i) => (i < 3 ? '****' : g)).join('  ');
}

export default function DebitCard({ card, showNumber }: DebitCardProps) {
  const isFrozen = card.status === 'frozen';

  return (
    <Box
      role="group"
      aria-roledescription="slide"
      aria-label={`Card ending in ${card.cardNumber.slice(-4)}`}
      sx={{
        width: { xs: '100%', md: 414 },
        height: 248,
        borderRadius: '12px',
        bgcolor: COLORS.primaryGreen,
        color: COLORS.white,
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {isFrozen && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(255,255,255,0.45)',
            borderRadius: 'inherit',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Typography sx={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
          aspire
        </Typography>
      </Box>

      <Typography sx={{ fontSize: 22, fontWeight: 700 }}>
        {card.cardholderName}
      </Typography>

      <Typography
        sx={{
          fontSize: 14,
          letterSpacing: '3.46px',
          fontFamily: 'monospace',
        }}
      >
        {formatCardNumber(card.cardNumber, showNumber)}
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={{ fontSize: 13, letterSpacing: '1.5px' }}>
          Thru: {card.expiry}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography sx={{ fontSize: 13, letterSpacing: '1.5px' }}>
            CVV: {showNumber ? card.cvv : '***'}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Typography sx={{ fontSize: 20, fontWeight: 700, fontStyle: 'italic' }}>
          VISA
        </Typography>
      </Box>
    </Box>
  );
}
