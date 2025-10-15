import React from 'react';
import { Container, Paper, Typography, Button, Box } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error boundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="md">
          <Box sx={{ py: 8 }}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                textAlign: 'center',
                borderTop: '4px solid #f44336',
              }}
            >
              <ErrorOutlineIcon
                sx={{ fontSize: 80, color: 'error.main', mb: 2 }}
              />
              <Typography variant="h4" gutterBottom color="error">
                ¡Oops! Algo salió mal
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Ha ocurrido un error inesperado. Por favor, intenta nuevamente.
              </Typography>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <Paper
                  sx={{
                    p: 2,
                    mt: 3,
                    bgcolor: 'grey.100',
                    textAlign: 'left',
                  }}
                >
                  <Typography variant="body2" component="pre">
                    {this.state.error.toString()}
                  </Typography>
                </Paper>
              )}
              <Button
                variant="contained"
                onClick={this.handleReset}
                sx={{ mt: 3 }}
              >
                Volver al Inicio
              </Button>
            </Paper>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
