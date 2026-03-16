import { Box, Typography } from '@mui/material';
import { COLORS } from '@/constants/colors';

interface Tab {
  label: string;
  value: string;
}

interface TabSwitcherProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

export default function TabSwitcher({ tabs, activeTab, onTabChange }: TabSwitcherProps) {
  return (
    <Box sx={{ display: 'flex', gap: 3, mb: 2 }} role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <Typography
            key={tab.value}
            component="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.value)}
            sx={{
              background: 'none',
              border: 'none',
              borderBottom: isActive ? `2px solid ${COLORS.navy}` : '2px solid transparent',
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: isActive ? 700 : 400,
              color: isActive ? COLORS.navy : COLORS.textSecondary,
              pb: 1,
              fontFamily: 'inherit',
              '&:hover': { color: COLORS.navy },
            }}
          >
            {tab.label}
          </Typography>
        );
      })}
    </Box>
  );
}
