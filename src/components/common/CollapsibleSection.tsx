import type { ReactNode } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface CollapsibleSectionProps {
  title: string;
  icon?: ReactNode;
  defaultExpanded?: boolean;
  children: ReactNode;
}

export default function CollapsibleSection({ title, icon, defaultExpanded = false, children }: CollapsibleSectionProps) {
  return (
    <Accordion
      defaultExpanded={defaultExpanded}
      disableGutters
      elevation={0}
      sx={{
        border: '1px solid #F0F0F0',
        borderRadius: '12px !important',
        mb: 2,
        '&::before': { display: 'none' },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          px: 3,
          '& .MuiAccordionSummary-content': {
            alignItems: 'center',
            gap: 1.5,
          },
        }}
      >
        {icon && (
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#325BAF' }}>
            {icon}
          </Box>
        )}
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{title}</Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 3, pb: 3 }}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
}
