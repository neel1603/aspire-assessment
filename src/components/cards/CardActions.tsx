import { Box } from '@mui/material';
import AcUnitOutlinedIcon from '@mui/icons-material/AcUnitOutlined';
import CreditScoreOutlinedIcon from '@mui/icons-material/CreditScoreOutlined';
import GoogleIcon from '@mui/icons-material/Google';
import FindReplaceOutlinedIcon from '@mui/icons-material/FindReplaceOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import type { Card } from '@/types/card';
import CardActionButton from './CardActionButton';

interface CardActionsProps {
  card: Card;
  onFreeze: () => void;
  onUnfreeze: () => void;
  onCancel: () => void;
  onAddCard: () => void;
}

export default function CardActions({ card, onFreeze, onUnfreeze, onCancel, onAddCard }: CardActionsProps) {
  const isFrozen = card.status === 'frozen';

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        bgcolor: '#EDF3FF',
        borderRadius: '12px',
        p: 2.5,
        mb: 3,
      }}
    >
      <CardActionButton
        icon={<AcUnitOutlinedIcon sx={{ fontSize: 20 }} />}
        label={isFrozen ? 'Unfreeze card' : 'Freeze card'}
        onClick={isFrozen ? onUnfreeze : onFreeze}
        ariaPressed={isFrozen}
      />
      <CardActionButton
        icon={<CreditScoreOutlinedIcon sx={{ fontSize: 20 }} />}
        label="Set spend limit"
        onClick={() => {}}
      />
      <CardActionButton
        icon={<GoogleIcon sx={{ fontSize: 20 }} />}
        label="Add to GPay"
        onClick={() => {}}
      />
      <CardActionButton
        icon={<FindReplaceOutlinedIcon sx={{ fontSize: 20 }} />}
        label="Replace card"
        onClick={onAddCard}
      />
      <CardActionButton
        icon={<CancelOutlinedIcon sx={{ fontSize: 20 }} />}
        label="Cancel card"
        onClick={onCancel}
      />
    </Box>
  );
}
