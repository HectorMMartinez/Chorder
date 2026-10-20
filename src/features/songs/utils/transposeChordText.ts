import { transposeChord, type AccidentalPreference } from './transposeChord';

export function transposeChordText(
  chordText: string,
  semitones: number,
  preference: AccidentalPreference = 'sharp'
) {
  return chordText.replace(
    /[A-G](#|b)?(?:m|maj7|7|sus2|sus4|add9|dim|aug)?(?:\/[A-G](#|b)?)?/g,
    (chord) => transposeChord(chord, semitones, preference)
  );
}