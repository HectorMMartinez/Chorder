import Dexie, { type Table } from 'dexie';

export interface Song {
  id?: number;
  title: string;
  artist?: string;
  originalKey?: string;
  currentKey?: string;
  createdAt: string;
  updatedAt: string;
}

export class ChorderDatabase extends Dexie {
  songs!: Table<Song>;

  constructor() {
    super('chorderDatabase');

    this.version(1).stores({
      songs: '++id, title, artist, currentKey, createdAt, updatedAt',
    });
  }
}

export const db = new ChorderDatabase();