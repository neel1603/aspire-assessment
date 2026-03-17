import { Box, Typography } from '@mui/material';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import type { Card } from '@/types/card';
import CollapsibleSection from '@/components/common/CollapsibleSection';
import { COLORS } from '@/constants/colors';

interface CardDetailsProps {
  card: Card;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
      <Typography sx={{ fontSize: 13, color: COLORS.textSecondary }}>{label}</Typography>
      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{value}</Typography>
    </Box>
  );
}

export default function CardDetails({ card }: CardDetailsProps) {
  return (
    <CollapsibleSection title="Card details" icon={<CreditCardOutlinedIcon />}>
      <DetailRow label="Card name" value={card.cardholderName} />
      <DetailRow
        label="Card number"
        value={`**** **** **** ${card.cardNumber.slice(-4)}`}
      />
      <DetailRow label="Expiry" value={card.expiry} />
      <DetailRow label="Status" value={card.status === 'active' ? 'Active' : 'Frozen'} />
    </CollapsibleSection>
  );
}
