import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../../../config/firebase';
import type { Song } from '../../../types/song';

type CreateSongInput = Omit<Song, 'id' | 'createdAt' | 'updatedAt'>;

export function useSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const songsQuery = query(
      collection(db, 'songs'),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(songsQuery, (snapshot) => {
      const songsData: Song[] = snapshot.docs.map((document) => ({
        id: document.id,
        ...(document.data() as Omit<Song, 'id'>),
      }));

      setSongs(songsData);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function createSong(song: CreateSongInput) {
    const now = Date.now();

    await addDoc(collection(db, 'songs'), {
      ...song,
      createdAt: now,
      updatedAt: now,
    });
  }

  async function deleteSong(id: string) {
    await deleteDoc(doc(db, 'songs', id));
  }

  async function updateSong(id: string, updates: Partial<Song>) {
    const songRef = doc(db, 'songs', id);

    await updateDoc(songRef, {
      ...updates,
      updatedAt: Date.now(),
    });
  }

  return {
    songs,
    isLoading,
    createSong,
    deleteSong,
    updateSong,
  };
}