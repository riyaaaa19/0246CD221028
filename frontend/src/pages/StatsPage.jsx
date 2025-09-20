import React from 'react';
import { Typography, Card, CardContent, Grid, Button, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { loadStore } from '../utils/storage';
import logger from '../utils/logger';
import { formatTs } from '../utils/helpers';

export default function StatsPage(){
  const [store, setStore] = React.useState(()=> loadStore());

  React.useEffect(()=>{
    logger.log('StatsViewed', {});
  },[]);

  const refresh = ()=> setStore(loadStore());

  return (
    <div>
      <Typography variant="h5">URL Statistics</Typography>
      <Button sx={{ mt:1, mb:2 }} variant="outlined" onClick={refresh}>Refresh</Button>

      <Grid container spacing={2}>
        {Object.entries(store.urls).length===0 && <Grid item xs={12}><Typography>No data available.</Typography></Grid>}
        {Object.entries(store.urls).map(([k,v])=> (
          <Grid item xs={12} md={6} key={k}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">{window.location.origin + '/r/' + k}</Typography>
                <Typography variant="body2">Original: {v.longUrl}</Typography>
                <Typography variant="body2">Created: {formatTs(v.createdAt)}</Typography>
                <Typography variant="body2">Expires: {v.expiresAt ? formatTs(v.expiresAt) : 'Never'}</Typography>
                <Typography variant="body2">Total Clicks: {v.clicks ? v.clicks.length : 0}</Typography>

                <Table size="small" sx={{ mt:1 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Time</TableCell>
                      <TableCell>Source (referrer)</TableCell>
                      <TableCell>Geo (tz)</TableCell>
                      <TableCell>User Agent</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(v.clicks || []).slice().reverse().map((c,idx)=> (
                      <TableRow key={idx}>
                        <TableCell>{formatTs(c.ts)}</TableCell>
                        <TableCell>{c.referrer}</TableCell>
                        <TableCell>{c.geo}</TableCell>
                        <TableCell style={{ maxWidth:300, overflow:'hidden', textOverflow:'ellipsis' }}>{c.ua}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt:3 }}>
        <CardContent>
          <Typography variant="h6">Logs</Typography>
          <pre style={{ maxHeight:200, overflow:'auto' }}>{JSON.stringify(logger.getAll().slice(-200), null, 2)}</pre>
        </CardContent>
      </Card>
    </div>
  );
}