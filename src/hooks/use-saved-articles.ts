'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';

const SAVED_ARTICLES_KEY = 'elegance-reader-saved';

type SavedArticlesContextType = {
  savedArticleIds: string[];
  addArticle: (id: string) => void;
  removeArticle: (id: string) => void;
  isArticleSaved: (id: string) => boolean;
  isLoading: boolean;
};

const SavedArticlesContext = createContext<SavedArticlesContextType | undefined>(
  undefined
);

export function SavedArticlesProvider({ children }: { children: ReactNode }) {
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(SAVED_ARTICLES_KEY);
      if (item) {
        setSavedArticleIds(JSON.parse(item));
      }
    } catch (error) {
      console.warn('Error reading saved articles from localStorage', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateLocalStorage = (ids: string[]) => {
    try {
      window.localStorage.setItem(SAVED_ARTICLES_KEY, JSON.stringify(ids));
    } catch (error) {
      console.warn('Error writing saved articles to localStorage', error);
    }
  };

  const addArticle = useCallback((id: string) => {
    setSavedArticleIds(prevIds => {
      if (prevIds.includes(id)) {
        return prevIds;
      }
      const newIds = [...prevIds, id];
      updateLocalStorage(newIds);
      return newIds;
    });
  }, []);

  const removeArticle = useCallback((id: string) => {
    setSavedArticleIds(prevIds => {
      const newIds = prevIds.filter(prevId => prevId !== id);
      updateLocalStorage(newIds);
      return newIds;
    });
  }, []);

  const isArticleSaved = useCallback(
    (id: string) => savedArticleIds.includes(id),
    [savedArticleIds]
  );

  return (
    <SavedArticlesContext.Provider
      value={{
        savedArticleIds,
        addArticle,
        removeArticle,
        isArticleSaved,
        isLoading,
      }}
    >
      {children}
    </SavedArticlesContext.Provider>
  );
}

export function useSavedArticles() {
  const context = useContext(SavedArticlesContext);
  if (context === undefined) {
    throw new Error(
      'useSavedArticles must be used within a SavedArticlesProvider'
    );
  }
  return context;
}
