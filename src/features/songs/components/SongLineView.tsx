import type { SongLine } from '../../../types/song';
import { transposeChord } from '../../../utils/transposeChord';

interface SongLineViewProps {
  line: SongLine;
  semitones?: number;
}

export function SongLineView({ line, semitones = 0}: SongLineViewProps) {
  const sortedChords = [...line.chords].sort((a, b) => a.index - b.index);

  return (
    <div className="font-mono">
      <div className="relative h-6">
        {sortedChords.map((chordPosition) => {
        const displayedChord= transposeChord(
            chordPosition.chord,
            semitones
        );
        return(
        <span
            key={`${chordPosition.chord}-${chordPosition.index}`}
            className="absolute text-sm font-semibold text-emerald-400"
            style={{
              left: `${chordPosition.index}ch`,
            }}
          >
            {displayedChord}
          </span>
        );
        })}
      </div>

      <p className="whitespace-pre text-slate-100">{line.lyrics}</p>
    </div>
  );
}