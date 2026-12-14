import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'techhome-favorites';
const FavoritesContext = createContext(null);

function readSavedFavorites() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(readSavedFavorites);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const toggleFavorite = useCallback((productId) => {
    setFavoriteIds((current) => (current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]));
  }, []);

  const clearFavorites = useCallback(() => setFavoriteIds([]), []);

  const isFavorite = useCallback((productId) => favoriteIds.includes(productId), [favoriteIds]);

  const value = useMemo(
    () => ({ favoriteIds, count: favoriteIds.length, toggleFavorite, clearFavorites, isFavorite }),
    [favoriteIds, toggleFavorite, clearFavorites, isFavorite],
  );
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites должен использоваться внутри FavoritesProvider');
  return context;
}
