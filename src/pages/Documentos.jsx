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
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const Documentos = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Datos de ejemplo
  const documentos = [
    {
      id: 'DOC-001',
      titulo: 'Resolución Administrativa',
      tipo: 'Resolución',
      fecha: '2024-10-10',
      estado: 'Aprobado',
      autor: 'Juan Pérez',
    },
    {
      id: 'DOC-002',
      titulo: 'Informe Técnico Q3',
      tipo: 'Informe',
      fecha: '2024-10-08',
      estado: 'En Revisión',
      autor: 'María García',
    },
    {
      id: 'DOC-003',
      titulo: 'Acta de Reunión',
      tipo: 'Acta',
      fecha: '2024-10-05',
      estado: 'Aprobado',
      autor: 'Carlos López',
    },
    {
      id: 'DOC-004',
      titulo: 'Nota de Pedido',
      tipo: 'Nota',
      fecha: '2024-10-03',
      estado: 'Pendiente',
      autor: 'Ana Martínez',
    },
    {
      id: 'DOC-005',
      titulo: 'Dictamen Legal',
      tipo: 'Dictamen',
      fecha: '2024-10-01',
      estado: 'Aprobado',
      autor: 'Roberto Sánchez',
    },
  ];

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Aprobado':
        return 'success';
      case 'En Revisión':
        return 'warning';
      case 'Pendiente':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Gestión de Documentos
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Administra y consulta todos los documentos del sistema
        </Typography>
      </Box>

      {/* Barra de búsqueda y acciones */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Buscar documentos..."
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
          Nuevo Documento
        </Button>
      </Box>

      {/* Tabla de documentos */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Título</strong></TableCell>
              <TableCell><strong>Tipo</strong></TableCell>
              <TableCell><strong>Fecha</strong></TableCell>
              <TableCell><strong>Autor</strong></TableCell>
              <TableCell><strong>Estado</strong></TableCell>
              <TableCell align="center"><strong>Acciones</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {documentos.map((doc) => (
              <TableRow
                key={doc.id}
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
              >
                <TableCell>{doc.id}</TableCell>
                <TableCell>{doc.titulo}</TableCell>
                <TableCell>{doc.tipo}</TableCell>
                <TableCell>{doc.fecha}</TableCell>
                <TableCell>{doc.autor}</TableCell>
                <TableCell>
                  <Chip
                    label={doc.estado}
                    color={getEstadoColor(doc.estado)}
                    size="small"
                  />
                </TableCell>
                <TableCell align="center">
                  <IconButton size="small" color="primary" title="Ver">
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="primary" title="Descargar">
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="primary" title="Editar">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error" title="Eliminar">
                    <DeleteIcon fontSize="small" />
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

export default Documentos;
