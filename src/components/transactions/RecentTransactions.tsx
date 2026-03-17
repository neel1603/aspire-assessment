import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import type { Transaction } from '@/types/transaction';
import CollapsibleSection from '@/components/common/CollapsibleSection';
import TransactionList from './TransactionList';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <CollapsibleSection
      title="Recent transactions"
      icon={<ReceiptLongOutlinedIcon />}
      defaultExpanded
    >
      <TransactionList transactions={transactions} />
    </CollapsibleSection>
  );
}
