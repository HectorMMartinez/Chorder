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
//[FALTA SOPORTE DE BEMOLES]
export function transposeChord(chord: string, semitones: number) {
  // Ej: G/B → parts = ["G", "B"]
  // Ej: G → parts = ["G"]
  const parts = chord.split('/');

  const transposedParts = parts.map((part) => {
    const match = part.match(/^([A-G]#?)(.*)$/);

    if (!match) return part
    const [, root, suffix] = match;

    const index = NOTES.indexOf(root);

    if (index === -1) return part;

    let newIndex = index + semitones;

    if (newIndex < 0) newIndex += 12;
    if (newIndex >= 12) newIndex -= 12;

    return NOTES[newIndex] + suffix;
  });

  return transposedParts.join('/');
}