import { useState, useEffect } from 'react';
import { getDirectMp4Url, downloadFile } from './utils/downloadGif';

// Use IndexedDB or simple localStorage for favorites
type Favorite = { id: string; tweetUrl: string; fileName: string; savedAt: string };

function App() {
  const [url, setUrl] = useState('');
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('favoriteGifs');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const saveFavorite = (tweetUrl: string) => {
    const direct = getDirectMp4Url(tweetUrl);
    if (!direct) return alert('Invalid X tweet link');

    const id = crypto.randomUUID();
    const fileName = `gif-${id.slice(0,8)}.mp4`;

    // Download first
    downloadFile(direct, fileName);

    // Then save metadata
    const newFav: Favorite = { id, tweetUrl, fileName, savedAt: new Date().toISOString() };
    const updated = [...favorites, newFav];
    setFavorites(updated);
    localStorage.setItem('favoriteGifs', JSON.stringify(updated));
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Favorite GIFs</h1>
      
      <input
        type="text"
        value={url}
        onChange={e => setUrl(e.target.value)}
        placeholder="Paste X tweet link here..."
        style={{ width: '100%', padding: '12px', marginBottom: '12px' }}
      />
      
      <button
        onClick={() => { if (url) saveFavorite(url); setUrl(''); }}
        style={{ padding: '12px 24px', background: '#1d9bf0', color: 'white', border: 'none', borderRadius: '999px' }}
      >
        Save GIF
      </button>

      <h2>Your Favorites</h2>
      {favorites.length === 0 && <p>No GIFs saved yet.</p>}
      <div style={{ display: 'grid', gap: '16px' }}>
        {favorites.map(fav => (
          <div key={fav.id} style={{ border: '1px solid #ddd', padding: '12px', borderRadius: '8px' }}>
            <p>Saved: {new Date(fav.savedAt).toLocaleDateString()}</p>
            <a href={fav.tweetUrl} target="_blank" rel="noopener noreferrer">View original tweet</a>
            {/* Later: show <video src={URL from IndexedDB} loop controls /> if you store blobs */}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;