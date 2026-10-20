import type { AccidentalPreference } from './transposeChord';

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
}