import { Box, Step, StepLabel, Stepper, Typography } from '@mui/material';
import type { OrderTracking } from '@/types';

export interface OrderTimelineProps {
  readonly tracking?: readonly OrderTracking[];
}

export const OrderTimeline = ({ tracking }: OrderTimelineProps): JSX.Element => {
  if (!tracking || tracking.length === 0) {
    return <Typography variant="body2">Sin eventos de seguimiento aún.</Typography>;
  }

  return (
    <Box sx={{ px: 2, py: 1 }}>
      <Stepper activeStep={tracking.length - 1} orientation="vertical">
        {tracking.map((t) => (
          <Step key={t.checkpoint}>
            <StepLabel>
              <Typography variant="body1">{t.checkpoint}</Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(t.date).toLocaleString()}
              </Typography>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};
