import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    // Retorna dados mockados reais do Spotify se não tiver chave (para o dev testar a UI)
    return NextResponse.json([
      { id: "7qEHsqek33rTcFNT9PFqLf", name: "Yellow", artist: "Coldplay", cover: "https://i.scdn.co/image/ab67616d0000b27386a8ab51563b11c4d9b7cb0a", time: "4:26" },
      { id: "0tgVpDi06ZXfFAM14h9CU2", name: "Perfect", artist: "Ed Sheeran", cover: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96", time: "4:23" },
      { id: "4uLU6hMCjMI75M1A2tKUQC", name: "Never Gonna Give You Up", artist: "Rick Astley", cover: "https://i.scdn.co/image/ab67616d0000b27341053db3881ca7d75a896683", time: "3:32" }
    ]);
  }

  try {
    // 1. Get Access Token (Client Credentials Flow)
    const authResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64')
      },
      body: 'grant_type=client_credentials'
    });

    if (!authResponse.ok) {
      throw new Error('Failed to get Spotify token');
    }

    const authData = await authResponse.json();
    const token = authData.access_token;

    // 2. Search Tracks
    const searchResponse = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=5`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!searchResponse.ok) {
      throw new Error('Failed to search Spotify');
    }

    const searchData = await searchResponse.json();

    const formattedTracks = searchData.tracks.items.map((track: any) => {
      // Format duration (ms to mm:ss)
      const minutes = Math.floor(track.duration_ms / 60000);
      const seconds = ((track.duration_ms % 60000) / 1000).toFixed(0);
      const time = minutes + ":" + (Number(seconds) < 10 ? '0' : '') + seconds;

      return {
        id: track.id,
        name: track.name,
        artist: track.artists.map((a: any) => a.name).join(', '),
        cover: track.album.images[2]?.url || track.album.images[0]?.url, // get smaller image if possible
        time: time
      };
    });

    return NextResponse.json(formattedTracks);
  } catch (error) {
    console.error("Spotify API Error:", error);
    return NextResponse.json({ error: 'Failed to fetch from Spotify' }, { status: 500 });
  }
}
