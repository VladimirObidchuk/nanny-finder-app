import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useAuth } from './AuthContext';
import { Nanny } from '../types';

interface FavoritesContextType {
  favorites: Nanny[];
  addFavorite: (nanny: Nanny) => void;
  removeFavorite: (nannyId: number) => void;
  isFavorite: (nannyId: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Nanny[]>([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchFavorites = async () => {
      if (currentUser) {
        const docRef = doc(db, 'favorites', currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFavorites(docSnap.data().nannies);
        }
      }
    };

    fetchFavorites();
  }, [currentUser]);

  const addFavorite = async (nanny: Nanny) => {
    if (currentUser) {
      const newFavorites = [...favorites, nanny];
      setFavorites(newFavorites);
      const docRef = doc(db, 'favorites', currentUser.uid);
      await setDoc(docRef, { nannies: newFavorites });
    }
  };

  const removeFavorite = async (nannyId: number) => {
    if (currentUser) {
      const newFavorites = favorites.filter((nanny) => nanny.id !== nannyId);
      setFavorites(newFavorites);
      const docRef = doc(db, 'favorites', currentUser.uid);
      await setDoc(docRef, { nannies: newFavorites });
    }
  };

  const isFavorite = (nannyId: number) => {
    return favorites.some((nanny) => nanny.id === nannyId);
  };

  const value = {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
