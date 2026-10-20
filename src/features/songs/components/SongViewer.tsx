import type { Song } from '../../../types/song';
import type { AccidentalPreference } from '../utils/transposeChord';
import { transposeChordText } from '../utils/transposeChordText';

const FLAT_KEYS = [
  'F',
  'Bb',
  'Eb',
  'Ab',
  'Db',
  'Gb',
  'Cb',
];

export function getAccidentalPreference(key: string): AccidentalPreference {
  return FLAT_KEYS.includes(key) ? 'flat' : 'sharp';
}interface SongViewerProps {
  song: Song;
  semitones?: number;
  accidentalPreference: AccidentalPreference;
}

export function SongViewer({
  song,
  semitones = 0,
  accidentalPreference = 'sharp',
}: SongViewerProps) {
  return (
    <div className="space-y-6">
      {song.sections.map((section) => (
        <section key={section.id}>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
            {section.name}
          </h3>

          <div className="space-y-3 font-mono">
            {section.lines.map((line, index) => {
              const hasChordText = Boolean(line.chordText?.trim());

              return (
                <div key={index}>
                  {hasChordText && (
                    <p className="whitespace-pre text-sm font-semibold text-emerald-400">
                      {transposeChordText(line.chordText || '', semitones, accidentalPreference)}
                    </p>
                  )}

                  <p className="whitespace-pre text-slate-100">
                    {line.lyrics || ' '}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}