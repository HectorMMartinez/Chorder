import type { Song } from '../../../types/song';
import { SongLineView } from './SongLineView';
import { useState } from 'react';
import { transposeKey } from '../../../utils/transposeKey';

interface SongViewProps {
  song: Song;
}

export function SongView({ song }: SongViewProps) {
  const [semitones, setSemitones] = useState(0);
  const [capo, setCapo] = useState(0);
  const currentKey = transposeKey(song.originalKey || 'C', semitones);
  const displaySemitones = semitones - capo;

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <header className="mb-6">
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
                Original: {song.originalKey || 'N/A'}
            </span>

            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
                Key: {currentKey}
            </span>

            <button
                onClick={() => setSemitones((prev) => prev - 1)}
                className="rounded-lg bg-slate-800 px-3 py-1 text-white hover:bg-slate-700"
            >
                -
            </button>

            <button
                onClick={() => setSemitones((prev) => prev + 1)}
                className="rounded-lg bg-slate-800 px-3 py-1 text-white hover:bg-slate-700"
            >
                +
            </button>

            {semitones !== 0 && (
                <button
                onClick={() => setSemitones(0)}
                className="rounded-lg bg-red-500/20 px-3 py-1 text-red-300 hover:bg-red-500/30"
                >
                Reset
                </button>
            )}
            <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">Capo</span>

                <button
                    onClick={() => setCapo((prev) => Math.max(prev - 1, 0))}
                    className="rounded bg-slate-700 px-2 py-1"
                >
                    -
                </button>

                <span className="text-white">{capo}</span>

                <button
                    onClick={() => setCapo((prev) => prev + 1)}
                    className="rounded bg-slate-700 px-2 py-1"
                >
                    +
                </button>
            </div>
        </div>
      </header>
    
      <div className="space-y-6">
        {song.sections.map((section) => (
          <section key={section.id}>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
              {section.name}
            </h3>

            <div className="space-y-3">
              {section.lines.map((line, index) => (
                <SongLineView key={index} line={line} semitones={displaySemitones} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}