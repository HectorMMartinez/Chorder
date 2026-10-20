const NOTES = [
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

function normalizeIndex(index: number) {
  return ((index % 12) + 12) % 12;
}

export function transposeKey(key: string, semitones: number) {
  const index = NOTES.indexOf(key);

  if (index === -1) return key;

  const newIndex = normalizeIndex(index + semitones);

  return NOTES[newIndex];
}