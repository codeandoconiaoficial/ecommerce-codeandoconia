import { Drawer, Box, Typography, IconButton, Button } from '@mui/material';
import { Close } from '@mui/icons-material';
import { useFiltersDrawer } from './useFiltersDrawer';
import { FiltersDrawerFields } from './FiltersDrawerFields';

export const FiltersDrawer = (): JSX.Element => {
  const { drawerOpen, closeDrawer, localFilters, updateLocalFilter, applyFilters, clearFilters } =
    useFiltersDrawer();

  return (
    <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer}>
      <Box sx={{ width: 280, p: 3 }}>
        <Box
          component="header"
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}
        >
          <Typography variant="h6" component="h2">
            Filtros y Orden
          </Typography>
          <IconButton onClick={closeDrawer} aria-label="Cerrar filtros">
            <Close />
          </IconButton>
        </Box>

        <FiltersDrawerFields localFilters={localFilters} updateLocalFilter={updateLocalFilter} />

        <Button variant="contained" fullWidth onClick={applyFilters} sx={{ mb: 1 }}>
          Aplicar Filtros
        </Button>
        <Button variant="outlined" fullWidth onClick={clearFilters}>
          Limpiar Filtros
        </Button>
      </Box>
    </Drawer>
  );
};
