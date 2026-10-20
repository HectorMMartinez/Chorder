import { useState } from 'react';
import { useSongs } from '../hooks/useSongs';
import { SongView } from '../components/SongView';
import { SongEditor } from '../components/SongEditor';

export function SongLibraryPage() {
  const { songs, isLoading, createSong, updateSong, deleteSong } = useSongs();

  const [searchTerm, setSearchTerm] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);

  const filteredSongs = songs.filter((song) => {
    const search = searchTerm.toLowerCase();

    return (
      song.title.toLowerCase().includes(search) ||
      song.artist?.toLowerCase().includes(search)
    );
  });

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <section className="mx-auto max-w-5xl">
        <header>
          <h1 className="text-3xl font-bold">Chorder</h1>
          <p className="mt-2 text-sm text-slate-400">
            Your personal chord library.
          </p>
        </header>

        {/* Add Song */}
        <div className="mt-8">
          <button
            onClick={() => setShowEditor((prev) => !prev)}
            className="rounded-full bg-emerald-500 px-4 py-2 font-medium text-slate-950 hover:bg-emerald-400"
          >
            {showEditor ? 'Close form' : 'Add Song'}
          </button>

          {showEditor && (
            <SongEditor
              onCreateSong={async (song) => {
                await createSong(song);
                setShowEditor(false);
              }}
            />
          )}
        </div>

        {/* Search */}
        <div className="mt-6">
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by song or artist..."
            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white outline-none ring-1 ring-slate-800 focus:ring-emerald-400"
          />
        </div>

        {/* Loading */}
        {isLoading && (
          <p className="mt-8 text-slate-400">Loading songs...</p>
        )}

        {/* No songs */}
        {!isLoading && songs.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-700 p-6 text-center text-slate-400">
            No songs yet. Create your first song.
          </div>
        )}

        {/* No results */}
        {!isLoading && songs.length > 0 && filteredSongs.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-700 p-6 text-center text-slate-400">
            No songs found for "{searchTerm}".
          </div>
        )}

        {/* Song cards */}
        {!isLoading && filteredSongs.length > 0 && (
          <div className="mt-8 space-y-4">
            {filteredSongs.map((song) => {
              const isSelected = selectedSongId === song.id;

              return (
                <div
                  key={song.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900"
                >
                  <button
                    onClick={() =>
                      setSelectedSongId((current) =>
                        current === song.id ? null : song.id
                      )
                    }
                    className="flex w-full items-center justify-between p-5 text-left"
                  >
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        {song.title}
                      </h2>

                      {song.artist && (
                        <p className="mt-1 text-sm text-slate-400">
                          {song.artist}
                        </p>
                      )}

                      <p className="mt-2 text-sm text-emerald-300">
                        Key: {song.originalKey || 'N/A'}
                      </p>
                    </div>

                    <span className="text-slate-400">
                      {isSelected ? 'Close' : 'Open'}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="border-t border-slate-800 p-5">
                      <SongView
                        song={song}
                        onUpdateSong={updateSong}
                        onDeleteSong={deleteSong}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}