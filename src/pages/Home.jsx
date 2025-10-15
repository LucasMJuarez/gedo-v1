import React from 'react';
import { Container, Typography, Box, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import FolderIcon from '@mui/icons-material/Folder';
import SearchIcon from '@mui/icons-material/Search';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Home = () => {
  const features = [
    {
      icon: <DescriptionIcon sx={{ fontSize: 48 }} />,
      title: 'Gestión de Documentos',
      description: 'Crea, edita y administra documentos oficiales de forma digital.',
      action: 'Ver Documentos',
      link: '/documentos',
    },
    {
      icon: <FolderIcon sx={{ fontSize: 48 }} />,
      title: 'Expedientes Electrónicos',
      description: 'Organiza y gestiona expedientes de manera eficiente y segura.',
      action: 'Ver Expedientes',
      link: '/expedientes',
    },
    {
      icon: <SearchIcon sx={{ fontSize: 48 }} />,
      title: 'Búsqueda Avanzada',
      description: 'Encuentra documentos y expedientes rápidamente con filtros avanzados.',
      action: 'Buscar',
      link: '/consultas',
    },
    {
      icon: <CloudUploadIcon sx={{ fontSize: 48 }} />,
      title: 'Carga de Archivos',
      description: 'Sube y digitaliza documentos en formatos múltiples.',
      action: 'Cargar Archivo',
      link: '/documentos',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          py: 8,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          color="primary"
          sx={{ fontWeight: 700 }}
        >
          Bienvenido a GEDO
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Sistema de Gestión Documental Electrónica
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
          Gestiona todos tus documentos y expedientes oficiales de manera digital, 
          eficiente y segura en un único lugar.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<DescriptionIcon />}
            sx={{ px: 4, py: 1.5 }}
          >
            Nuevo Documento
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<FolderIcon />}
            sx={{ px: 4, py: 1.5 }}
          >
            Nuevo Expediente
          </Button>
        </Box>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 6 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ mb: 6 }}>
          Funcionalidades Principales
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box
                    sx={{
                      color: 'primary.main',
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                  <Button size="small" color="primary">
                    {feature.action}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Stats Section */}
      <Box
        sx={{
          py: 6,
          bgcolor: 'primary.main',
          color: 'white',
          borderRadius: 2,
          my: 6,
        }}
      >
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4} textAlign="center">
            <Typography variant="h3" fontWeight="bold">
              15,432
            </Typography>
            <Typography variant="body1">
              Documentos Procesados
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4} textAlign="center">
            <Typography variant="h3" fontWeight="bold">
              8,921
            </Typography>
            <Typography variant="body1">
              Expedientes Activos
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4} textAlign="center">
            <Typography variant="h3" fontWeight="bold">
              1,234
            </Typography>
            <Typography variant="body1">
              Usuarios Registrados
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Home;
