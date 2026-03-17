import { Box, Typography } from '@mui/material';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import FlightOutlinedIcon from '@mui/icons-material/FlightOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import type { Transaction, TransactionCategory } from '@/types/transaction';
import type { ReactNode } from 'react';
import { COLORS } from '@/constants/colors';

const CATEGORY_ICONS: Record<TransactionCategory, ReactNode> = {
  'business-finance': <BusinessCenterOutlinedIcon />,
  'flights': <FlightOutlinedIcon />,
  'file-storage': <StorageOutlinedIcon />,
  'megaphone': <CampaignOutlinedIcon />,
};

const CATEGORY_COLORS: Record<TransactionCategory, string> = {
  'business-finance': '#009DFF',
  'flights': '#00D6B5',
  'file-storage': '#F5A623',
  'megaphone': '#9B59B6',
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-SG', { day: 'numeric', month: 'short', year: 'numeric' });
}

interface TransactionItemProps {
  transaction: Transaction;
}

export default function TransactionItem({ transaction }: TransactionItemProps) {
  const isDebit = transaction.amount < 0;

  return (
    <Box
      role="listitem"
      sx={{
        display: 'flex',
        alignItems: 'center',
        py: 1.5,
        borderBottom: '1px solid #F0F0F0',
        '&:last-child': { borderBottom: 'none' },
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          bgcolor: CATEGORY_COLORS[transaction.category],
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontSize: 18,
          flexShrink: 0,
          mr: 2,
        }}
      >
        {CATEGORY_ICONS[transaction.category]}
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>
          {transaction.merchantName}
        </Typography>
        <Typography sx={{ fontSize: 12, color: COLORS.textSecondary }}>
          {formatDate(transaction.date)}
        </Typography>
        <Typography sx={{ fontSize: 11, color: COLORS.textSecondary }}>
          {transaction.description}
        </Typography>
      </Box>

      <Typography
        sx={{
          fontSize: 14,
          fontWeight: 700,
          color: isDebit ? COLORS.textPrimary : COLORS.primaryGreen,
          ml: 2,
          flexShrink: 0,
        }}
      >
        {isDebit ? '-' : '+'} {transaction.currency} {Math.abs(transaction.amount).toLocaleString()}
      </Typography>
    </Box>
  );
}
