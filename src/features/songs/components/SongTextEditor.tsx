interface SongTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function SongTextEditor({ value, onChange }: SongTextEditorProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <div className="mb-3 rounded-xl bg-slate-900 p-3 text-sm text-slate-400">
        Use brackets to define sections, for example{' '}
        <span className="font-mono text-emerald-300">[Verse 1]</span>,{' '}
        <span className="font-mono text-emerald-300">[Chorus]</span>. Chord
        lines should be placed directly above the lyric line.
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[28rem] w-full resize-y rounded-xl bg-slate-950 p-4 font-mono text-sm leading-7 text-slate-100 outline-none ring-1 ring-slate-800 focus:ring-emerald-400"
        placeholder={`[Verse 1]
Am                                    G               Am
Santo, Santo, Santo, es el señor x2
G                       Am
Dios del universo x2

[Chorus]
Am
Oh hosanna x2
Dm
Oh hosanna x2`}
      />
    </div>
  );
}