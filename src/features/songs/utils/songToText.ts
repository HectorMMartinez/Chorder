import type { Song } from '../../../types/song';

export function songToText(song: Song) {
  return song.sections
    .map((section) => {
      const lines = section.lines.flatMap((line) => {
        const output: string[] = [];

        if (line.chordText?.trim()) {
          output.push(line.chordText);
        }

        output.push(line.lyrics);

        return output;
      });

      return [`[${section.name}]`, ...lines].join('\n');
    })
    .join('\n\n');
}