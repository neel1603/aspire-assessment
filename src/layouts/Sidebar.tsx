import { Box, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { COLORS } from '@/constants/colors';
import { ROUTES } from '@/constants/routes';
import type { NavItem } from '@/types/navigation';

const NAV_ITEMS: NavItem[] = [
  { section: 'home', label: 'Home', path: ROUTES.HOME, icon: <HomeOutlinedIcon /> },
  { section: 'cards', label: 'Cards', path: ROUTES.CARDS, icon: <CreditCardOutlinedIcon /> },
  { section: 'payments', label: 'Payments', path: ROUTES.PAYMENTS, icon: <PaymentsOutlinedIcon /> },
  { section: 'credit', label: 'Credit', path: ROUTES.CREDIT, icon: <BarChartOutlinedIcon /> },
  { section: 'account', label: 'Account', path: ROUTES.ACCOUNT, icon: <AccountBalanceWalletOutlinedIcon /> },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        width: 340,
        minHeight: '100vh',
        bgcolor: COLORS.navy,
        display: 'flex',
        flexDirection: 'column',
        pt: 4,
        px: 2,
      }}
    >
      <Box sx={{ px: 2, mb: 4 }}>
        <Box
          component="span"
          sx={{
            color: COLORS.primaryGreen,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          aspire
        </Box>
        <Box sx={{ color: COLORS.white, fontSize: 13, mt: 0.5, opacity: 0.6 }}>
          Trusted way of banking for 3,000+ SMEs and startups in Singapore
        </Box>
      </Box>

      <List>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.section}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                color: isActive ? COLORS.primaryGreen : COLORS.white,
                opacity: isActive ? 1 : 0.6,
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.08)',
                  opacity: 1,
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 14, fontWeight: isActive ? 700 : 400 }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}
