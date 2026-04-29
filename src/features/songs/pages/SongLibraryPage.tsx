import { useSongs } from '../hooks/useSongs';
import { SongView } from '../components/SongView';

export function SongLibraryPage() {
  const { songs, isLoading, createSong, deleteSong, updateSong, } = useSongs();

  async function handleAddSong() {
    await createSong({
      title: 'Canción completa',
      artist: 'Demo',
      originalKey: 'G',
      currentKey: 'G',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      sections: [
        {
          id: crypto.randomUUID(),
          name: 'Verso',
          lines: [
            {
              lyrics: 'Digno eres tú Señor',
              chords: [
                { chord: 'G', index: 0 },
                { chord: 'D', index: 6 },
                { chord: 'Em', index: 13 },
              ],
            },
          ],
        },
      ],
    });
  }
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="text-3xl font-bold">Chorder</h1>

      <button
        onClick={handleAddSong}
        className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 text-black"
      >
        Add Song
      </button>
      <div className="mt-8 space-y-6">
      {songs.map((song) => (
        <SongView
          key={song.id}
          song={song}
        />
      ))}
    </div>

      {isLoading && <p className="mt-4">Loading...</p>}

      <ul className="mt-6 space-y-2">
        {songs.map((song) => (
          <li
            key={song.id}
            className="flex items-center justify-between rounded-lg bg-slate-800 p-3"
          >
            <div>
              <p className="font-semibold">{song.title}</p>
              <p className="text-sm text-slate-400">{song.artist}</p>
            </div>

            <button
              onClick={() => deleteSong(song.id)}
              className="text-red-400"
            >
              Delete
            </button>
            <button
                onClick={() =>
                  updateSong(song.id, {
                    title: song.title + ' (editado)',
                  })
                }
              >
                Edit
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}