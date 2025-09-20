import React from 'react';
import { useParams } from 'react-router-dom';
import { loadStore, saveStore } from '../utils/storage';
import logger from '../utils/logger';
import { coarseGeo } from '../utils/helpers';

export default function Redirector() {
  const { code } = useParams();

  React.useEffect(() => {
    const store = loadStore();
    const entry = store.urls && store.urls[code];
    if (!entry) {
      logger.warn('redirect', `Code not found: ${code}`);
      return;
    }

    const now = Date.now();
    if (entry.expiresAt && now > entry.expiresAt) {
      logger.warn('redirect', `Code expired: ${code}`);
      delete store.urls[code];
      saveStore(store);
      return;
    }

    if (!entry.clicks) entry.clicks = [];
    const click = { ts: now, referrer: document.referrer || 'direct', geo: coarseGeo(), ua: navigator.userAgent };
    entry.clicks.push(click);
    store.urls[code] = entry;
    saveStore(store);

    logger.info('redirect', `Redirect success for code: ${code}`);

    setTimeout(() => {
      window.location.href = entry.longUrl;
    }, 200);
  }, [code]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Redirecting...</h2>
      <p>
        If you are not redirected,{' '}
        <button
          onClick={(e) => {
            e.preventDefault();
            const s = loadStore();
            if (s.urls && s.urls[code]) window.location.href = s.urls[code].longUrl;
          }}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            margin: 0,
            color: '#1976d2',
            textDecoration: 'underline',
            cursor: 'pointer'
          }}
        >
          click here
        </button>
        .
      </p>
    </div>
  );
}
