import { useState } from 'react';
import type { Song } from '../../../types/song';
import { transposeKey } from '../utils/transposeKey';
import { SongViewer } from './SongViewer';
import { SongTextEditor } from './SongTextEditor';
import { songToText } from '../utils/songToText';
import { parseSongText } from '../utils/parseSongText';
import { getAccidentalPreference } from '../utils/getAccidentalPreference';

interface SongViewProps {
  song: Song;
  onUpdateSong?: (songId: string, updates: Partial<Song>) => Promise<void>;
  onDeleteSong?: (songId: string) => Promise<void>;
}

export function SongView({ song, onUpdateSong, onDeleteSong }: SongViewProps) {
  const [semitones, setSemitones] = useState(0);
  const [capo, setCapo] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState('');

  const currentKey = transposeKey(song.originalKey || 'C', semitones);
  const accidentalPreference = getAccidentalPreference(currentKey);
  const displaySemitones = semitones - capo;

  function startEditing() {
    setDraftText(songToText(song));
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftText('');
    setIsEditing(false);
  }

  async function saveEditing() {
    const sections = parseSongText(draftText);

    await onUpdateSong?.(song.id, {
      sections,
    });

    setDraftText('');
    setIsEditing(false);
  }

  async function handleDeleteSong() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${song.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    await onDeleteSong?.(song.id);
  }

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <header className="mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">{song.title}</h2>

            {song.artist && (
              <p className="mt-1 text-sm text-slate-400">{song.artist}</p>
            )}
          </div>

          {!isEditing ? (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={startEditing}
                className="rounded-full bg-emerald-500 px-4 py-1 text-sm font-medium text-slate-950 hover:bg-emerald-400"
              >
                Edit
              </button>

              <button
                onClick={handleDeleteSong}
                className="rounded-full bg-red-500/20 px-4 py-1 text-sm font-medium text-red-300 hover:bg-red-500/30"
              >
                Delete
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={cancelEditing}
                className="rounded-full bg-red-500/20 px-4 py-1 text-sm font-medium text-red-300 hover:bg-red-500/30"
              >
                Cancel
              </button>

              <button
                onClick={saveEditing}
                className="rounded-full bg-emerald-500 px-4 py-1 text-sm font-medium text-slate-950 hover:bg-emerald-400"
              >
                Save
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
            Original: {song.originalKey || 'N/A'}
          </span>

          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
            Key: {currentKey}
          </span>

          <div className="flex items-center gap-2 rounded-full bg-slate-800 px-2 py-1">
            <button
              onClick={() => setSemitones((prev) => prev - 1)}
              className="rounded-full px-2 text-white hover:bg-slate-700"
            >
              -
            </button>

            <span className="text-slate-400">Transpose</span>

            <button
              onClick={() => setSemitones((prev) => prev + 1)}
              className="rounded-full px-2 text-white hover:bg-slate-700"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-slate-800 px-2 py-1">
            <button
              onClick={() => setCapo((prev) => Math.max(prev - 1, 0))}
              className="rounded-full px-2 text-white hover:bg-slate-700"
            >
              -
            </button>

            <span className="text-slate-300">Capo {capo}</span>

            <button
              onClick={() => setCapo((prev) => prev + 1)}
              className="rounded-full px-2 text-white hover:bg-slate-700"
            >
              +
            </button>
          </div>

          {(semitones !== 0 || capo !== 0) && (
            <button
              onClick={() => {
                setSemitones(0);
                setCapo(0);
              }}
              className="rounded-full bg-red-500/20 px-3 py-1 text-red-300 hover:bg-red-500/30"
            >
              Reset
            </button>
          )}
        </div>
      </header>

      {isEditing ? (
        <SongTextEditor value={draftText} onChange={setDraftText} />
      ) : (
        <SongViewer
          song={song}
          semitones={displaySemitones}
          accidentalPreference={accidentalPreference}
        />
      )}
    </article>
  );
}