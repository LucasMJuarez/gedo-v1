import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  Chip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

const Consultas = () => {
  const [tipoDocumento, setTipoDocumento] = useState('');
  const [estado, setEstado] = useState('');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');

  // Resultados de ejemplo
  const resultados = [
    {
      id: 'DOC-001',
      tipo: 'Documento',
      titulo: 'Resolución Administrativa',
      fecha: '2024-10-10',
      estado: 'Aprobado',
    },
    {
      id: 'EXP-2024-001',
      tipo: 'Expediente',
      titulo: 'Licitación Pública - Servicios de Limpieza',
      fecha: '2024-09-15',
      estado: 'En Trámite',
    },
    {
      id: 'DOC-003',
      tipo: 'Documento',
      titulo: 'Acta de Reunión',
      fecha: '2024-10-05',
      estado: 'Aprobado',
    },
  ];

  const handleBuscar = () => {
    console.log('Buscando con filtros...');
  };

  const handleLimpiar = () => {
    setTipoDocumento('');
    setEstado('');
    setFechaDesde('');
    setFechaHasta('');
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Consultas Avanzadas
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Busca documentos y expedientes con filtros personalizados
        </Typography>
      </Box>

      {/* Formulario de búsqueda */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <FilterListIcon sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6">Filtros de Búsqueda</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Búsqueda por texto"
              placeholder="Ingrese palabras clave..."
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Tipo de Documento</InputLabel>
              <Select
                value={tipoDocumento}
                label="Tipo de Documento"
                onChange={(e) => setTipoDocumento(e.target.value)}
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="resolucion">Resolución</MenuItem>
                <MenuItem value="informe">Informe</MenuItem>
                <MenuItem value="acta">Acta</MenuItem>
                <MenuItem value="nota">Nota</MenuItem>
                <MenuItem value="dictamen">Dictamen</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Estado</InputLabel>
              <Select
                value={estado}
                label="Estado"
                onChange={(e) => setEstado(e.target.value)}
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="aprobado">Aprobado</MenuItem>
                <MenuItem value="revision">En Revisión</MenuItem>
                <MenuItem value="pendiente">Pendiente</MenuItem>
                <MenuItem value="finalizado">Finalizado</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="Fecha Desde"
              type="date"
              value={fechaDesde}
              onChange={(e) => setFechaDesde(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="Fecha Hasta"
              type="date"
              value={fechaHasta}
              onChange={(e) => setFechaHasta(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            onClick={handleLimpiar}
          >
            Limpiar
          </Button>
          <Button
            variant="contained"
            startIcon={<SearchIcon />}
            onClick={handleBuscar}
          >
            Buscar
          </Button>
        </Box>
      </Paper>

      {/* Resultados */}
      <Box>
        <Typography variant="h6" gutterBottom>
          Resultados de la Búsqueda ({resultados.length})
        </Typography>

        <Grid container spacing={2}>
          {resultados.map((resultado) => (
            <Grid item xs={12} key={resultado.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {resultado.titulo}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                        <Chip label={resultado.tipo} size="small" color="primary" variant="outlined" />
                        <Chip label={resultado.id} size="small" variant="outlined" />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Fecha: {resultado.fecha}
                      </Typography>
                    </Box>
                    <Box>
                      <Chip
                        label={resultado.estado}
                        color={resultado.estado === 'Aprobado' ? 'success' : 'warning'}
                        size="small"
                      />
                    </Box>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Button size="small" variant="text">
                      Ver Detalles
                    </Button>
                    <Button size="small" variant="text">
                      Descargar
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default Consultas;
