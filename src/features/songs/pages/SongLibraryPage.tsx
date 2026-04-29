import { useSongs } from '../hooks/useSongs';
import { SongView } from '../components/SongView';
import type { Song } from '../../../types/song';
import { transposeKey } from '../../../utils/transposeKey';
import { useState } from 'react';

export function SongLibraryPage() {
  const { songs, isLoading, createSong, deleteSong, updateSong, } = useSongs();
  const [semitones, setSemitones] = useState(0);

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

  const demoSong: Song = {
    id: 'demo-song',
    title: 'Digno eres tú',
    artist: 'Demo',
    originalKey: 'G',
    currentKey: 'A',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    sections: [
      {
        id: 'verse-1',
        name: 'Verso 1',
        lines: [
          {
            lyrics: 'Digno eres tú Señor',
            chords: [
              { chord: 'G', index: 0 },
              { chord: 'D', index: 6 },
              { chord: 'Em', index: 13 },
            ],
          },
          {
            lyrics: 'Toda gloria es para ti',
            chords: [
              { chord: 'C', index: 0 },
              { chord: 'G/B', index: 5 },
              { chord: 'D', index: 16 },
            ],
          },
        ],
      },
      {
        id: 'chorus',
        name: 'Coro',
        lines: [
          {
            lyrics: 'Santo, santo, santo',
            chords: [
              { chord: 'Cadd9', index: 0 },
              { chord: 'D/F#', index: 7 },
              { chord: 'G', index: 14 },
            ],
          },
        ],
      },
    ],
  };

  const currentKey = transposeKey(
  demoSong.originalKey || 'C',
  semitones
);
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="text-3xl font-bold">Chorder</h1>

      <button
        onClick={handleAddSong}
        className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 text-black"
      >
        Add Song
      </button>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm text-slate-300">
          Key: {currentKey}
        </span>

        <button
          onClick={() => setSemitones((prev) => prev - 1)}
          className="rounded bg-slate-700 px-2 py-1"
        >
          -
        </button>

        <button
          onClick={() => setSemitones((prev) => prev + 1)}
          className="rounded bg-slate-700 px-2 py-1"
        >
          +
        </button>

        <button
          onClick={() => setSemitones(0)}
          className="rounded bg-red-500 px-2 py-1 text-black"
        >
          Reset
        </button>
      </div>
      <div className="mt-8">
        <SongView song={demoSong} semitones={semitones} />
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