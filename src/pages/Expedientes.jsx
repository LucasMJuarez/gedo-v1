import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  IconButton,
  Chip,
  TextField,
  InputAdornment,
  LinearProgress,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';

const Expedientes = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Datos de ejemplo
  const expedientes = [
    {
      id: 'EXP-2024-001',
      caratula: 'Licitación Pública - Servicios de Limpieza',
      area: 'Contrataciones',
      fecha: '2024-09-15',
      estado: 'En Trámite',
      progreso: 60,
      documentos: 12,
    },
    {
      id: 'EXP-2024-002',
      caratula: 'Solicitud de Personal - Área IT',
      area: 'Recursos Humanos',
      fecha: '2024-09-20',
      estado: 'Iniciado',
      progreso: 25,
      documentos: 5,
    },
    {
      id: 'EXP-2024-003',
      caratula: 'Reclamo Vecinal - Calle 123',
      area: 'Atención Ciudadana',
      fecha: '2024-09-10',
      estado: 'Finalizado',
      progreso: 100,
      documentos: 18,
    },
    {
      id: 'EXP-2024-004',
      caratula: 'Compra de Equipamiento Informático',
      area: 'Compras',
      fecha: '2024-09-25',
      estado: 'En Trámite',
      progreso: 45,
      documentos: 8,
    },
    {
      id: 'EXP-2024-005',
      caratula: 'Auditoría Anual 2024',
      area: 'Auditoría Interna',
      fecha: '2024-08-30',
      estado: 'En Trámite',
      progreso: 70,
      documentos: 25,
    },
  ];

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Finalizado':
        return 'success';
      case 'En Trámite':
        return 'primary';
      case 'Iniciado':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Gestión de Expedientes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Administra y consulta todos los expedientes electrónicos
        </Typography>
      </Box>

      {/* Barra de búsqueda y acciones */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Buscar expedientes..."
          variant="outlined"
          size="medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          size="large"
        >
          Nuevo Expediente
        </Button>
      </Box>

      {/* Tabla de expedientes */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Número</strong></TableCell>
              <TableCell><strong>Carátula</strong></TableCell>
              <TableCell><strong>Área</strong></TableCell>
              <TableCell><strong>Fecha Inicio</strong></TableCell>
              <TableCell><strong>Estado</strong></TableCell>
              <TableCell><strong>Progreso</strong></TableCell>
              <TableCell><strong>Docs</strong></TableCell>
              <TableCell align="center"><strong>Acciones</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {expedientes.map((exp) => (
              <TableRow
                key={exp.id}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
              >
                <TableCell>{exp.id}</TableCell>
                <TableCell>{exp.caratula}</TableCell>
                <TableCell>{exp.area}</TableCell>
                <TableCell>{exp.fecha}</TableCell>
                <TableCell>
                  <Chip
                    label={exp.estado}
                    color={getEstadoColor(exp.estado)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={exp.progreso}
                      sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {exp.progreso}%
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell align="center">{exp.documentos}</TableCell>
                <TableCell align="center">
                  <IconButton size="small" color="primary" title="Ver Detalles">
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="primary" title="Abrir Expediente">
                    <FolderOpenIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Expedientes;
