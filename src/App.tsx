import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import theme from '@/theme/theme';
import { ROUTES } from '@/constants/routes';
import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import CardsPage from '@/pages/CardsPage';
import PaymentsPage from '@/pages/PaymentsPage';
import CreditPage from '@/pages/CreditPage';
import AccountPage from '@/pages/AccountPage';
import { CardProvider } from '@/context/CardContext';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CardProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.CARDS} element={<CardsPage />} />
            <Route path={ROUTES.PAYMENTS} element={<PaymentsPage />} />
            <Route path={ROUTES.CREDIT} element={<CreditPage />} />
            <Route path={ROUTES.ACCOUNT} element={<AccountPage />} />
            <Route path="*" element={<Navigate to={ROUTES.CARDS} replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </CardProvider>
    </ThemeProvider>
  );
}
