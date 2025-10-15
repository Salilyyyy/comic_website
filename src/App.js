import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import ComicReader from './pages/ComicReader';
import FontAwesomeLoader from './pages/FontAwesomeLoader';
import { comicApi } from './services/comicApi';
import './App.scss';
function App() {
  const [selectedComic, setSelectedComic] = useState(null);
  const [viewMode, setViewMode] = useState('home');
  const [comics, setComics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const loadComics = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Starting to load comics...');
        const trendingComics = await comicApi.getTrendingManga(20);
        console.log('Trending comics loaded:', trendingComics.length);
        const allComics = new Map();
        trendingComics.forEach(comic => allComics.set(comic.id, comic));
        if (allComics.size === 0) {
          console.warn('API failed, using mock data');
          setComics([]);
        }
        const finalComics = Array.from(allComics.values());
        console.log('Final comics count:', finalComics.length);
        console.log('First comic:', finalComics[0]);
        setComics(finalComics);
      } catch (err) {
        console.error('Failed to load comics:', err);
        setError('Failed to load comics. Using offline data.');
        setComics([]);
      } finally {
        setLoading(false);
      }
    };
    loadComics();
  }, []);
  <FontAwesomeLoader />;
  const handleComicSelect = (comic) => {
    setSelectedComic(comic);
    setViewMode('reader');
  };
  const handleBackToHome = () => {
    setSelectedComic(null);
    setViewMode('home');
  };
  if (viewMode === 'reader' && selectedComic) {
    return <ComicReader comic={selectedComic} onBackToHome={handleBackToHome} />;
  }
  return <Home comics={comics} onSelectComic={handleComicSelect} />;
}
export default App;

