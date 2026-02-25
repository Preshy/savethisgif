export function getDirectMp4Url(tweetUrl: string): string | null {
    try {
      const url = new URL(tweetUrl);
      let path = url.pathname;
  
      // Normalize x.com → twitter.com style, remove extras
      if (path.startsWith('/i/') || path.includes('/status/') === false) return null;
  
      // Keep only /username/status/ID
      const match = path.match(/\/([^/]+)\/status\/(\d+)/);
      if (!match) return null;
  
      const username = match[1];
      const id = match[2];
  
      // Use fxtwitter (most reliable variant in 2026)
      return `https://fxtwitter.com/${username}/status/${id}.mp4`;
      // Alternatives: https://fixupx.com/...mp4  or d.fxtwitter.com/... (direct without embed page)
    } catch {
      return null;
    }
  }
  
  export async function downloadFile(url: string, filename: string) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Download failed');
  
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
  
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename || 'favorite-gif.mp4';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error(err);
      alert('Could not download — try another tweet or check if public.');
    }
  }