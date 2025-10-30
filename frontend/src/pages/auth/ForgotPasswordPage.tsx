import { Button, Container, TextField, Typography } from '@mui/material';
import { useForgotPasswordPage } from './useForgotPasswordPage';

export const ForgotPasswordPage = (): JSX.Element => {
  const { email, setEmail, loading, success, error, onSubmit } = useForgotPasswordPage();

  return (
    <Container maxWidth="xs" sx={{ py: 4 }}>
      <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
        Recuperar contraseña
      </Typography>
      {success ? (
        <Typography variant="body2" color="success.main">
          Te enviamos un correo con instrucciones para restablecer tu contraseña.
        </Typography>
      ) : (
        <>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          {error && (
            <Typography color="error" variant="body2" sx={{ mb: 1 }}>
              {error}
            </Typography>
          )}
          <Button variant="contained" disabled={loading} onClick={onSubmit} fullWidth>
            Enviar enlace
          </Button>
        </>
      )}
    </Container>
  );
};


