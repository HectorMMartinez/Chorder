const SHARP_NOTES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
];

const FLAT_NOTES = [
  'C',
  'Db',
  'D',
  'Eb',
  'E',
  'F',
  'Gb',
  'G',
  'Ab',
  'A',
  'Bb',
  'B',
];

const FLAT_TO_SHARP: Record<string, string> = {
  Db: 'C#',
  Eb: 'D#',
  Gb: 'F#',
  Ab: 'G#',
  Bb: 'A#',
};

export type AccidentalPreference = 'sharp' | 'flat';

function normalizeIndex(index: number) {
  return ((index % 12) + 12) % 12;
}

function normalizeRoot(root: string) {
  return FLAT_TO_SHARP[root] || root;
}

function getNotes(preference: AccidentalPreference) {
  return preference === 'flat' ? FLAT_NOTES : SHARP_NOTES;
}

export function transposeChord(
  chord: string,
  semitones: number,
  preference: AccidentalPreference = 'sharp'
) {
  const parts = chord.split('/');

  const transposedParts = parts.map((part) => {
    const match = part.match(/^([A-G](#|b)?)(.*)$/);

    if (!match) return part;

    const [, root, , suffix] = match;

    const normalizedRoot = normalizeRoot(root);
    const index = SHARP_NOTES.indexOf(normalizedRoot);

    if (index === -1) return part;

    const newIndex = normalizeIndex(index + semitones);
    const outputNotes = getNotes(preference);

    return outputNotes[newIndex] + suffix;
  });

  return transposedParts.join('/');
}