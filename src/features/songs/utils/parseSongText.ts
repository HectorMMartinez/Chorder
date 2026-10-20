import type { SongSection, SongLine } from '../../../types/song';
function isChordToken(token: string) {
  return /^[A-G](#|b)?(m|maj7|7|sus2|sus4|add9|dim|aug)?(\/[A-G](#|b)?)?$/.test(
    token
  );
}

function isChordLine(line: string) {
  const tokens = line.trim().split(/\s+/).filter(Boolean);

  if (tokens.length === 0) return false;

  const validChordCount = tokens.filter(isChordToken).length;

  return validChordCount / tokens.length > 0.7;
}

export function parseSongText(text: string): SongSection[] {
  const rawLines = text.split('\n');

  const sections: SongSection[] = [];
  let currentSection: SongSection = {
    id: crypto.randomUUID(),
    name: 'Song',
    lines: [],
  };

  let pendingChordText = '';

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();

    const sectionMatch = trimmed.match(/^\[(.+)\]$/);

    if (sectionMatch) {
      if (currentSection.lines.length > 0) {
        sections.push(currentSection);
      }

      currentSection = {
        id: crypto.randomUUID(),
        name: sectionMatch[1],
        lines: [],
      };

      pendingChordText = '';
      continue;
    }

    if (trimmed === '') {
      currentSection.lines.push({
        chordText: '',
        lyrics: '',
      });
      continue;
    }

    if (isChordLine(rawLine)) {
      pendingChordText = rawLine;
      continue;
    }

    const line: SongLine = {
      chordText: pendingChordText,
      lyrics: rawLine,
    };

    currentSection.lines.push(line);
    pendingChordText = '';
  }

  if (currentSection.lines.length > 0) {
    sections.push(currentSection);
  }

  return sections;
}