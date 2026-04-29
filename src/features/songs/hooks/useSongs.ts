import { useEffect, useState } from 'react';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '../../../config/firebase';
import { updateDoc } from 'firebase/firestore';
import type { Song } from '../../../types/song';

export function useSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'songs'),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Song[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Song, 'id'>),
      }));

      setSongs(data);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function createSong(song: Omit<Song, 'id'>) {
    await addDoc(collection(db, 'songs'), {
      ...song,
      createdAt: Date.now(),
      updatedAt: Date.now(),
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