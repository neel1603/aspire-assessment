import { useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useCards } from '@/hooks/useCards';
import AvailableBalance from '@/components/cards/AvailableBalance';
import TabSwitcher from '@/components/common/TabSwitcher';
import ShowCardNumber from '@/components/cards/ShowCardNumber';
import CardCarousel from '@/components/cards/CardCarousel';
import CardActions from '@/components/cards/CardActions';
import CardDetails from '@/components/cards/CardDetails';
import AddCardModal from '@/components/cards/AddCardModal';
import RecentTransactions from '@/components/transactions/RecentTransactions';

const TABS = [
  { label: 'My debit cards', value: 'my' },
  { label: 'All company cards', value: 'all' },
];

export default function CardsPage() {
  const {
    cards,
    selectedCardId,
    selectedCard,
    isLoading,
    showCardNumber,
    setShowCardNumber,
    selectCard,
    addCard,
    freezeCard,
    unfreezeCard,
    cancelCard,
    transactions,
  } = useCards();

  const [activeTab, setActiveTab] = useState('my');
  const [addModalOpen, setAddModalOpen] = useState(false);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <AvailableBalance amount={3000} />
      <TabSwitcher tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 414px) minmax(0, 1fr)' },
          gap: 3,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
            <ShowCardNumber
              show={showCardNumber}
              onToggle={() => setShowCardNumber(!showCardNumber)}
            />
          </Box>

          <Box sx={{ overflow: 'hidden' }}>
            <CardCarousel
              cards={cards}
              selectedCardId={selectedCardId}
              onSelectCard={selectCard}
              showNumber={showCardNumber}
            />
          </Box>

          {selectedCard && (
            <CardActions
              card={selectedCard}
              onFreeze={() => freezeCard(selectedCard.id)}
              onUnfreeze={() => unfreezeCard(selectedCard.id)}
              onCancel={() => cancelCard(selectedCard.id)}
              onAddCard={() => setAddModalOpen(true)}
            />
          )}
        </Box>

        <Box>
          {selectedCard && <CardDetails card={selectedCard} />}
          <RecentTransactions transactions={transactions} />
        </Box>
      </Box>

      <AddCardModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={addCard}
      />
    </Box>
  );
}
