export const STORAGE_KEY = 'shortener_data_v1';

export function loadStore() {
     try{
          const raw = localStorage.getItem(STORAGE_KEY);
          return raw ? JSON.parse(raw): {urls: {}, clicks: {}};

     }catch(e){
          console.error("Failed to load from localStorage", e);
          return {urls: {}, clicks: {}};
     }
}
export function saveStore(state) {
     try{
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

     }catch(e){
          console.error("Failed to save to localStorage", e);
     }
}