import type { SongLine } from '../../../types/song';
import { transposeChord } from '../../../utils/transposeChord';
import { useState } from 'react';

interface SongLineViewProps {
  line: SongLine;
  semitones?: number;
}

export function SongLineView({ line, semitones = 0}: SongLineViewProps) {
  const sortedChords = [...line.chords].sort((a, b) => a.index - b.index);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState('');

  return (
    <div className="font-mono">
      <div className="relative h-6">
        {sortedChords.map((chordPosition, i) => {
            const displayedChord = transposeChord(
                chordPosition.chord,
                semitones
            );

            const isEditing = editingIndex === i;

            return (
                <span
                key={`${chordPosition.chord}-${chordPosition.index}`}
                className="absolute text-sm font-semibold text-emerald-400"
                style={{ left: `${chordPosition.index}ch` }}
                onClick={() => {
                    setEditingIndex(i);
                    setEditingValue(chordPosition.chord);
                }}
                >
                {isEditing ? (
                    <input
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onBlur={() => {
                        setEditingIndex(null);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                        setEditingIndex(null);
                        }
                    }}
                    className="w-12 bg-slate-800 text-white text-xs outline-none"
                    autoFocus
                    />
                ) : (
                    displayedChord
                )}
                </span>
            );
            })}
      </div>

      <p className="whitespace-pre text-slate-100">{line.lyrics}</p>
    </div>
  );
}