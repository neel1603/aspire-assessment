import { useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useCards } from '@/hooks/useCards';
import AvailableBalance from '@/components/cards/AvailableBalance';
import TabSwitcher from '@/components/common/TabSwitcher';
import ShowCardNumber from '@/components/cards/ShowCardNumber';
import CardCarousel from '@/components/cards/CardCarousel';

const TABS = [
  { label: 'My debit cards', value: 'my' },
  { label: 'All company cards', value: 'all' },
];

export default function CardsPage() {
  const {
    cards,
    selectedCardId,
    isLoading,
    showCardNumber,
    setShowCardNumber,
    selectCard,
  } = useCards();

  const [activeTab, setActiveTab] = useState('my');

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
    </Box>
  );
}
