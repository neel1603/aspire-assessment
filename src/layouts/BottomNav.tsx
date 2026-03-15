import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import { ROUTES } from '@/constants/routes';

const NAV_ITEMS = [
  { label: 'Home', path: ROUTES.HOME, icon: <HomeOutlinedIcon /> },
  { label: 'Cards', path: ROUTES.CARDS, icon: <CreditCardOutlinedIcon /> },
  { label: 'Payments', path: ROUTES.PAYMENTS, icon: <PaymentsOutlinedIcon /> },
  { label: 'Credit', path: ROUTES.CREDIT, icon: <BarChartOutlinedIcon /> },
  { label: 'Account', path: ROUTES.ACCOUNT, icon: <AccountBalanceWalletOutlinedIcon /> },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentIndex = NAV_ITEMS.findIndex((item) => item.path === location.pathname);

  return (
    <Paper
      component="nav"
      aria-label="Main navigation"
      sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }}
      elevation={3}
    >
      <BottomNavigation
        value={currentIndex}
        onChange={(_, newIndex) => navigate(NAV_ITEMS[newIndex].path)}
        showLabels
      >
        {NAV_ITEMS.map((item) => (
          <BottomNavigationAction
            key={item.label}
            label={item.label}
            icon={item.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
