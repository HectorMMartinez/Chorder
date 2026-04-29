import type { Song } from '../../../types/song';
import { SongLineView } from './SongLineView';

interface SongViewProps {
  song: Song;
  semitones?: number;
}

export function SongView({ song, semitones = 0 }: SongViewProps) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white">{song.title}</h2>

        {song.artist && (
          <p className="mt-1 text-sm text-slate-400">{song.artist}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
            Original: {song.originalKey || 'N/A'}
          </span>

          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
            Current: {song.currentKey || 'N/A'}
          </span>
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
                <SongLineView key={index} line={line} semitones={semitones} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}