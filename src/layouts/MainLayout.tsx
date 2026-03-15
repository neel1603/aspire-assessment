import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { useResponsive } from '@/hooks/useResponsive';

export default function MainLayout() {
  const { isMobile } = useResponsive();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {!isMobile && <Sidebar />}

      <Box
        component="main"
        sx={{
          flex: 1,
          p: { xs: 2, md: 4 },
          pb: { xs: '80px', md: 4 },
          maxWidth: { md: 'calc(100vw - 340px)' },
        }}
      >
        <Outlet />
      </Box>

      {isMobile && <BottomNav />}
    </Box>
  );
}
