import { Box } from '@mui/material';
import type { Card } from '@/types/card';
import DebitCard from './DebitCard';
import { COLORS } from '@/constants/colors';

interface CardCarouselProps {
  cards: Card[];
  selectedCardId: string | null;
  onSelectCard: (id: string) => void;
  showNumber: boolean;
}

export default function CardCarousel({ cards, selectedCardId, onSelectCard, showNumber }: CardCarouselProps) {
  const selectedIndex = cards.findIndex((c) => c.id === selectedCardId);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft' && selectedIndex > 0) {
      onSelectCard(cards[selectedIndex - 1].id);
    } else if (e.key === 'ArrowRight' && selectedIndex < cards.length - 1) {
      onSelectCard(cards[selectedIndex + 1].id);
    }
  };

  return (
    <Box
      role="region"
      aria-label="Debit cards"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      sx={{ outline: 'none', mb: 3 }}
    >
      <Box
        sx={{
          display: 'flex',
          transition: 'transform 0.3s ease',
          transform: `translateX(-${selectedIndex * 100}%)`,
        }}
      >
        {cards.map((card) => (
          <Box key={card.id} sx={{ minWidth: '100%', px: { xs: 0, md: 0 } }}>
            <DebitCard card={card} showNumber={showNumber && card.id === selectedCardId} />
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 2 }}>
        {cards.map((card, index) => (
          <Box
            key={card.id}
            component="button"
            onClick={() => onSelectCard(card.id)}
            aria-label={`Go to card ${index + 1}`}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer',
              bgcolor: index === selectedIndex ? COLORS.primaryGreen : COLORS.border,
              p: 0,
              transition: 'background-color 0.2s',
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
