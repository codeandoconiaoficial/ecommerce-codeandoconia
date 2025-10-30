import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import { theme } from '@/theme';
import { componentsOverrides } from '@/theme/components';
import type { ReactNode } from 'react';

interface ProvidersProps {
  children: ReactNode;
}

const themeWithComponents = { ...theme, components: componentsOverrides };

export const Providers = ({ children }: ProvidersProps): JSX.Element => {
  return (
    <BrowserRouter>
      <ThemeProvider theme={themeWithComponents}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </BrowserRouter>
  );
};
