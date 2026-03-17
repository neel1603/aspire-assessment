import { Box, Typography } from '@mui/material';
import type { Transaction } from '@/types/transaction';
import TransactionItem from './TransactionItem';
import { COLORS } from '@/constants/colors';

interface TransactionListProps {
  transactions: Transaction[];
}

export default function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <Typography sx={{ fontSize: 13, color: COLORS.textSecondary, py: 2 }}>
        No transactions yet
      </Typography>
    );
  }

  return (
    <Box role="list" sx={{ maxHeight: 300, overflowY: 'auto' }}>
      {transactions.map((tx) => (
        <TransactionItem key={tx.id} transaction={tx} />
      ))}
    </Box>
  );
}
