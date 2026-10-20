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
  name: string;
  lines: SongLine[];
}

export interface SongLine {
  chordText?: string;
  lyrics: string;
}