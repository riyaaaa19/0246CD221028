import React from 'react';
import { Box, Grid, TextField, Button } from '@mui/material';
import { isValidUrl, isValidIntegerStr, generateShortcode, nowPlusMinutes } from '../utils/helpers';
import logger from '../utils/logger';

// Safe wrapper for async logger to avoid blocking UI
const safeLog = (stack, level, pkg, message, details = {}) => {
  try {
    logger.log(stack, level, pkg, message, details);
  } catch (e) {
    // Fail silently
  }
};

export default function ShortenRow({ existingUrls, onCreate, setError }) {
  const [rows, setRows] = React.useState([{ longUrl: '', minutes: '', shortcode: '' }]);

  React.useEffect(() => {
    if (setError) setError('');
  }, [rows, setError]);

  const addRow = () => {
    if (rows.length < 5) setRows(r => [...r, { longUrl: '', minutes: '', shortcode: '' }]);
  };

  const removeRow = (i) => setRows(r => r.filter((_, idx) => idx !== i));

  const update = (i, field, value) => setRows(r => {
    const copy = [...r];
    copy[i] = { ...copy[i], [field]: value };
    return copy;
  });

  const submit = () => {
    const existingSet = new Set(Object.keys(existingUrls || {}));
    const created = {};

    for (let i = 0; i < rows.length; i++) {
      const { longUrl, minutes, shortcode } = rows[i];

      if (!longUrl || !isValidUrl(longUrl)) {
        setError(`Row ${i + 1}: invalid URL`);
        safeLog('frontend', 'error', 'ShortenRow', 'ValidationFailed', { row: i + 1, reason: 'invalid_url' });
        return;
      }

      const validity = minutes === '' ? 30 : (isValidIntegerStr(minutes) ? parseInt(minutes, 10) : null);
      if (validity === null) {
        setError(`Row ${i + 1}: validity must be integer minutes`);
        safeLog('frontend', 'error', 'ShortenRow', 'ValidationFailed', { row: i + 1, reason: 'invalid_minutes' });
        return;
      }

      let code = shortcode?.trim();
      if (code) {
        if (!/^[A-Za-z0-9]{4,10}$/.test(code) || existingSet.has(code) || created[code]) {
          setError(`Row ${i + 1}: shortcode collision or invalid`);
          safeLog('frontend', 'error', 'ShortenRow', 'ValidationFailed', { row: i + 1, reason: 'shortcode_invalid_or_collision' });
          return;
        }
      } else {
        code = generateShortcode(existingSet, 6);
        while (existingSet.has(code) || created[code]) code = generateShortcode(existingSet, 6);
      }

      created[code] = {
        longUrl,
        createdAt: Date.now(),
        expiresAt: validity ? nowPlusMinutes(validity) : null,
        clicks: []
      };
    }

    onCreate(created);
    setError('');
    safeLog('frontend', 'info', 'ShortenRow', 'CreateSuccess', { count: Object.keys(created).length });
  };

  return (
    <Box>
      {rows.map((r, idx) => (
        <Grid container spacing={2} key={idx} sx={{ mb: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label={`Original URL ${idx + 1}`} value={r.longUrl} onChange={e => update(idx, 'longUrl', e.target.value)} />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField fullWidth label="Validity (minutes, optional)" value={r.minutes} onChange={e => update(idx, 'minutes', e.target.value)} />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField fullWidth label="Custom shortcode (optional)" value={r.shortcode} onChange={e => update(idx, 'shortcode', e.target.value)} />
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {rows.length > 1 && <Button color="error" onClick={() => removeRow(idx)}>Remove</Button>}
              {idx === rows.length - 1 && rows.length < 5 && <Button onClick={addRow}>Add another</Button>}
            </Box>
          </Grid>
        </Grid>
      ))}
      <Box sx={{ mt: 2 }}>
        <Button variant="contained" onClick={submit}>Create Short Links</Button>
      </Box>
    </Box>
  );
}
