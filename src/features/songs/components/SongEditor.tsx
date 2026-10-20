import { useState } from 'react';
import type { Song, SongSection } from '../../../types/song';

interface SongEditorProps {
  onCreateSong: (
    song: Omit<Song, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>;
}

function parseLyricsToSections(text: string): SongSection[] {
  const lines = text.split('\n');

  const sections: SongSection[] = [];

  let currentSection: SongSection = {
    id: crypto.randomUUID(),
    name: 'Section',
    lines: [],
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    const match = trimmed.match(/^\[(.+)\]$/);

    if (match) {
      if (currentSection.lines.length > 0) {
        sections.push(currentSection);
      }

      currentSection = {
        id: crypto.randomUUID(),
        name: match[1],
        lines: [],
      };

      continue;
    }

    currentSection.lines.push({
    lyrics: rawLine,
    chordText: '',
    chords: [],
    });
  }

  if (currentSection.lines.length > 0) {
    sections.push(currentSection);
  }

  return sections;
}

export function SongEditor({ onCreateSong }: SongEditorProps) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [originalKey, setOriginalKey] = useState('G');
  const [lyrics, setLyrics] = useState('');

  async function handleSave() {
    if (!title.trim() || !lyrics.trim()) return;

    const sections = parseLyricsToSections(lyrics);

    await onCreateSong({
      title: title.trim(),
      artist: artist.trim(),
      originalKey,
      currentKey: originalKey,
      sections,
    });

    setTitle('');
    setArtist('');
    setOriginalKey('G');
    setLyrics('');
  }

  return (
    <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <h2 className="text-xl font-semibold">New Song</h2>
        <p className="mt-2 text-sm text-slate-400">
            To automatically detect sections correctly, write section names between brackets, like
            <span className="font-mono text-emerald-300"> [Verse 1]</span>,
            <span className="font-mono text-emerald-300"> [Chorus]</span>, etc.
        </p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="rounded bg-slate-950 p-2"
        />

        <input
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          placeholder="Artist"
          className="rounded bg-slate-950 p-2"
        />

        <input
          value={originalKey}
          onChange={(e) => setOriginalKey(e.target.value)}
          placeholder="Key"
          className="rounded bg-slate-950 p-2"
        />
      </div>

      <textarea
        value={lyrics}
        onChange={(e) => setLyrics(e.target.value)}
        placeholder="Paste your lyrics here..."
        className="mt-4 h-60 w-full rounded bg-slate-950 p-3"
      />

      <button
        onClick={handleSave}
        className="mt-4 rounded bg-emerald-500 px-4 py-2 text-black"
      >
        Create Song
      </button>
      
    </div>
    
  );
}