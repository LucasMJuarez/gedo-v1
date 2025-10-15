import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Menu, MenuItem } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const Header = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="sticky" color="primary">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 0, mr: 4 }}>
          GEDO
        </Typography>
        
        {/* Desktop Navigation */}
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            Inicio
          </Button>
          <Button color="inherit" component={Link} to="/documentos">
            Documentos
          </Button>
          <Button color="inherit" component={Link} to="/expedientes">
            Expedientes
          </Button>
          <Button color="inherit" component={Link} to="/consultas">
            Consultas
          </Button>
        </Box>

        {/* Mobile Navigation */}
        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleMenu}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose} component={Link} to="/">
              Inicio
            </MenuItem>
            <MenuItem onClick={handleClose} component={Link} to="/documentos">
              Documentos
            </MenuItem>
            <MenuItem onClick={handleClose} component={Link} to="/expedientes">
              Expedientes
            </MenuItem>
            <MenuItem onClick={handleClose} component={Link} to="/consultas">
              Consultas
            </MenuItem>
          </Menu>
        </Box>

        <Button color="inherit" variant="outlined" sx={{ ml: 'auto', borderColor: 'white' }}>
          Iniciar Sesión
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
