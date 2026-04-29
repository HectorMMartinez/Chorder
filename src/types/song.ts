export interface Song {
  id: string;
  title: string;
  artist?: string;
  originalKey?: string;
  currentKey?: string;
  sections: SongSection[];
  createdAt: number;
  updatedAt: number;
}

export interface SongSection {
  id: string;
  name: string; // "Verso", "Coro", "Intro" etc
  lines: SongLine[];
}

export interface SongLine {
  lyrics: string;
  chords: ChordPosition[];
}

export interface ChordPosition {
  chord: string;
  index: number; // posición dentro del texto
}