import React from 'react';
import { Box, Container, Typography, Grid, Link, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.main',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              GEDO
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Sistema de Gestión Documental Electrónica del Gobierno de la Ciudad de Buenos Aires
            </Typography>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Enlaces Rápidos
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="/" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Inicio
              </Link>
              <Link href="/documentos" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Documentos
              </Link>
              <Link href="/expedientes" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Expedientes
              </Link>
              <Link href="/consultas" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Consultas
              </Link>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Ayuda
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Preguntas Frecuentes
              </Link>
              <Link href="#" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Soporte Técnico
              </Link>
              <Link href="#" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Manual de Usuario
              </Link>
              <Link href="#" color="inherit" underline="hover" sx={{ opacity: 0.8 }}>
                Contacto
              </Link>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Síguenos
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton color="inherit" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }}>
                <FacebookIcon />
              </IconButton>
              <IconButton color="inherit" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }}>
                <TwitterIcon />
              </IconButton>
              <IconButton color="inherit" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }}>
                <LinkedInIcon />
              </IconButton>
              <IconButton color="inherit" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }}>
                <InstagramIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
        
        <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
          <Typography variant="body2" align="center" sx={{ opacity: 0.8 }}>
            © {new Date().getFullYear()} GCBA - Gobierno de la Ciudad de Buenos Aires. Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
