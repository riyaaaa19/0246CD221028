import React from 'react';
import { Box, Grid, Typography, Card, CardContent, Button } from '@mui/material';
import ShortenRow from '../widgets/ShortenRow';
import logger from '../utils/logger';

const safeLog = (stack, level, pkg, message, details = {}) => {
  try {
    logger.log(stack, level, pkg, message, details);
  } catch (e) {}
};

export default function ShortnerPage() {
  const [state, setState] = React.useState({ urls: {} });
  const [error, setError] = React.useState('');

  const addShorts = (newObjs) => {
    setState(prev => {
      const copy = { ...prev, urls: { ...prev.urls } };
      Object.entries(newObjs).forEach(([k, v]) => { copy.urls[k] = v; });
      safeLog('frontend', 'info', 'ShortnerPage', 'UrlsCreated', { keys: Object.keys(newObjs) });
      return copy;
    });
  };

  const remove = (id) => {
    setState(prev => {
      const copy = { ...prev, urls: { ...prev.urls } };
      delete copy.urls[id];
      safeLog('frontend', 'info', 'ShortnerPage', 'UrlDeleted', { id });
      return copy;
    });
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>URL Shortener</Typography>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <ShortenRow existingUrls={state.urls} onCreate={addShorts} setError={setError} />
          {error && <Typography color="error">{error}</Typography>}
        </CardContent>
      </Card>

      <Typography variant="h6">Your Shortened URLs</Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        {Object.keys(state.urls).length === 0 && (
          <Grid item xs={12}>
            <Typography>No shortened URLs yet.</Typography>
          </Grid>
        )}
        {Object.entries(state.urls).map(([k, v]) => (
          <Grid item xs={12} md={6} key={k}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">
                  Short: <a href={`/r/${k}`} target="_blank" rel="noreferrer">{window.location.origin + '/r/' + k}</a>
                </Typography>
                <Typography variant="body2">Original: {v.longUrl}</Typography>
                <Typography variant="body2">Created: {new Date(v.createdAt).toLocaleString()}</Typography>
                <Typography variant="body2">Expires: {v.expiresAt ? new Date(v.expiresAt).toLocaleString() : 'Never'}</Typography>
                <Box sx={{ mt: 1 }}>
                  <Button size="small" onClick={() => navigator.clipboard?.writeText(window.location.origin + '/r/' + k)}>Copy</Button>
                  <Button size="small" onClick={() => remove(k)}>Delete</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
