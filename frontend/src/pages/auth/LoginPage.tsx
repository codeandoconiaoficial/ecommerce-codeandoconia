import { Box, Button, Checkbox, Container, Divider, FormControlLabel, Link, TextField, Typography } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { useLoginPage } from './useLoginPage';

export const LoginPage = (): JSX.Element => {
  const { email, password, remember, setEmail, setPassword, setRemember, loading, error, onSubmitEmail, onGoogle } =
    useLoginPage();

  return (
    <Container maxWidth="xs" sx={{ py: 4 }}>
      <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
        Iniciar sesión
      </Typography>
      <Box component="form" onSubmit={(e) => e.preventDefault()} sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
          required
        />
        <TextField
          label="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          required
        />
        {error && (
          <Typography color="error" variant="body2">
            {error}
          </Typography>
        )}
        <Button variant="contained" color="primary" disabled={loading} onClick={onSubmitEmail}>
          Entrar
        </Button>
        <FormControlLabel
          control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />}
          label="Recordar sesión"
        />
        <Link href="/forgot-password" underline="hover" variant="body2">
          ¿Olvidaste tu contraseña?
        </Link>
      </Box>
      <Divider sx={{ my: 2 }}>o</Divider>
      <Button variant="outlined" color="inherit" startIcon={<GoogleIcon />} disabled={loading} onClick={onGoogle} fullWidth>
        Continuar con Google
      </Button>
    </Container>
  );
};


