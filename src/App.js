import React from 'react';
import { Box, AppBar, Toolbar, Typography, Container } from '@mui/material';
import './App.css';

function App() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Project Management Dashboard
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome to your Project Dashboard
        </Typography>
        <Typography variant="body1">
          Start managing your projects here.
        </Typography>
      </Container>
    </Box>
  );
}

export default App;
