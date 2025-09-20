export const logger = (...args) => console.log(...args);

export function isValidUrl(url){
  try{
    const obj = new URL(url);
    return obj.protocol === 'http:' || obj.protocol === 'https:';
  }catch(e){
    return false;
  }
}

export function isValidIntegerStr(s){
  if(s === '' || s === null || s === undefined) return false;
  return /^\d+$/.test(String(s));
}

export function generateShortcode(existingSet, length=6){
  // base62 generator
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for(let attempt=0; attempt<10000; attempt++){
    let code = '';
    const L = Math.max(4, Math.min(10, length));
    for(let i=0;i<L;i++) code += alphabet[Math.floor(Math.random()*alphabet.length)];
    if(!existingSet.has(code)) return code;
  }
  // fallback
  let i = 1;
  while(true){
    const code = 'k' + i++;
    if(!existingSet.has(code)) return code;
  }
}

export function nowPlusMinutes(minutes){
  return Date.now() + minutes*60*1000;
}

export function formatTs(ts){
  if(!ts) return '-';
  return new Date(ts).toLocaleString();
}

export function coarseGeo(){
  // coarse proxy: timezone
  try{ return Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown'; }catch(e){ return 'unknown'; }
}
