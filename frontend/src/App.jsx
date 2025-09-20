// src/App.jsx
import React from 'react';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Routes, Route, Link as RouterLink } from 'react-router-dom';
import ShortnerPage from './pages/ShortnerPage';
import StatsPage from './pages/StatsPage';
import Redirector from './redirector/Redirector';
import logger from './utils/logger';

// Safe wrapper for async logger
const safeLog = (stack, level, pkg, message, details = {}) => {
  try {
    logger.log(stack, level, pkg, message, details);
  } catch (e) {
    // Fail silently
  }
};

export default function App() {
  React.useEffect(() => {
    safeLog("frontend", "info", "app", "App loaded", { ts: Date.now() });
  }, []);

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>URL Shortener</Typography>
          <Button color="inherit" component={RouterLink} to="/">Shorten</Button>
          <Button color="inherit" component={RouterLink} to="/stats">Statistics</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<ShortnerPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/r/:code" element={<Redirector />} />
        </Routes>
      </Container>
    </div>
  );
}
