import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ComicReader.scss';
const ComicReader = ({ comic, onBackToHome }) => {
  const [currentChapter, setCurrentChapter] = useState(comic.chapters[0]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isChangingPage, setIsChangingPage] = useState(false);
  const [showTOC, setShowTOC] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [settings, setSettings] = useState({
    zoom: 100,
    backgroundColor: '#1a1a1a',
    textColor: '#ffffff',
    fontSize: 'medium'
  });
  const getTotalPages = () => comic.chapters.reduce((total, chapter) => total + chapter.pages, 0);
  const getCurrentGlobalPage = () => {
    const beforeCurrentChapter = comic.chapters
      .slice(0, comic.chapters.indexOf(currentChapter))
      .reduce((total, chapter) => total + chapter.pages, 0);
    return beforeCurrentChapter + currentPage;
  };
  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    } else if (comic.chapters.indexOf(currentChapter) > 0) {
      const prevChapter = comic.chapters[comic.chapters.indexOf(currentChapter) - 1];
      setCurrentChapter(prevChapter);
      setCurrentPage(prevChapter.pages);
    }
  };
  const goToNextPage = () => {
    if (currentPage < currentChapter.pages) {
      setCurrentPage(prev => prev + 1);
    } else if (comic.chapters.indexOf(currentChapter) < comic.chapters.length - 1) {
      setCurrentChapter(comic.chapters[comic.chapters.indexOf(currentChapter) + 1]);
      setCurrentPage(1);
    }
  };
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (showTOC || showSettings) return;
      switch(e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goToPrevPage();
          break;
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          goToNextPage();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'Escape':
          e.preventDefault();
          setIsFullscreen(false);
          break;
        case 't':
        case 'T':
          e.preventDefault();
          setShowTOC(!showTOC);
          break;
        case 's':
        case 'S':
          e.preventDefault();
          setShowSettings(!showSettings);
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage, currentChapter, showTOC, showSettings]);
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };
  const selectChapter = (chapter) => {
    setCurrentChapter(chapter);
    setCurrentPage(1);
    setShowTOC(false);
  };
  const selectPage = (chapter, pageNum) => {
    setCurrentChapter(chapter);
    setCurrentPage(pageNum);
    setIsChangingPage(true);
    setTimeout(() => setIsChangingPage(false), 1000);
  };
  const updateSettings = (newSettings) => {
    setSettings({ ...settings, ...newSettings });
  };
  return (
    <div className={`comic-reader ${isFullscreen ? 'fullscreen' : ''}`}>
      {}
      <div className="reader-navbar">
        <div className="nav-left">
          <button
            className="nav-btn back-btn"
            onClick={onBackToHome}
            title="Back to Library"
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <h2 className="comic-title">{comic.title}</h2>
          <span className="comic-author">by {comic.author}</span>
        </div>
        <div className="nav-center">
          <div className="progress-container">
            <span className="progress-text">
              {currentChapter.title} • Page {currentPage} of {currentChapter.pages}
            </span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${(getCurrentGlobalPage() / getTotalPages()) * 100}%`
                }}
              ></div>
            </div>
            <span className="total-pages">{getCurrentGlobalPage()} / {getTotalPages()}</span>
          </div>
        </div>
        <div className="nav-right">
          <button
            className={`nav-btn ${showTOC ? 'active' : ''}`}
            onClick={() => setShowTOC(!showTOC)}
            title="Table of Contents (T)"
          >
            <i className="fas fa-list"></i>
          </button>
          <button
            className={`nav-btn ${showSettings ? 'active' : ''}`}
            onClick={() => setShowSettings(!showSettings)}
            title="Reading Settings (S)"
          >
            <i className="fas fa-cog"></i>
          </button>
          <button
            className={`nav-btn ${isFullscreen ? 'active' : ''}`}
            onClick={toggleFullscreen}
            title="Fullscreen (F)"
          >
            <i className="fas fa-expand"></i>
          </button>
        </div>
      </div>
      {}
      <div className="reader-content">
        {}
        <AnimatePresence>
          {showTOC && (
            <motion.div
              className="toc-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
            >
              <div className="toc-header">
                <h3>Chapters</h3>
                <button onClick={() => setShowTOC(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="chapter-list">
                {comic.chapters.map((chapter, index) => (
                  <div
                    key={chapter.id}
                    className={`chapter-item ${chapter === currentChapter ? 'active' : ''}`}
                    onClick={() => selectChapter(chapter)}
                  >
                    <div className="chapter-number">#{chapter.id}</div>
                    <div className="chapter-info">
                      <h4>{chapter.title}</h4>
                      <span>{chapter.pages} pages</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              className="settings-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween' }}
            >
              <div className="settings-header">
                <h3>Reading Settings</h3>
                <button onClick={() => setShowSettings(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="settings-content">
                <div className="setting-group">
                  <label>Zoom Level: {settings.zoom}%</label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={settings.zoom}
                    onChange={(e) => updateSettings({ zoom: parseInt(e.target.value) })}
                  />
                </div>
                <div className="setting-group">
                  <label>Font Size</label>
                  <select
                    value={settings.fontSize}
                    onChange={(e) => updateSettings({ fontSize: e.target.value })}
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
                <div className="setting-group">
                  <label>Background</label>
                  <div className="color-options">
                    {['#1a1a1a', '#121212', '#ffffff', '#f5f5f5'].map(color => (
                      <button
                        key={color}
                        className={`color-btn ${settings.backgroundColor === color ? 'active' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => updateSettings({ backgroundColor: color, textColor: color === '#ffffff' || color === '#f5f5f5' ? '#333333' : '#ffffff' })}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {}
        <div className="comic-display" style={{
          zoom: `${settings.zoom}%`,
          backgroundColor: settings.backgroundColor,
          color: settings.textColor,
          fontSize: settings.fontSize === 'small' ? '14px' : settings.fontSize === 'large' ? '18px' : '16px'
        }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentChapter.id}-${currentPage}`}
              className="comic-page-wrapper"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.5 }}
            >
              <div className="comic-panel-large">
                <div className="panel-content">
                  <h2 className="chapter-title">{currentChapter.title}</h2>
                  <p className="page-info">Page {currentPage} of {currentChapter.pages}</p>
                  {}
                  <div className="panel-placeholder">
                    <div className="panel-text">
                      <p>This is where the comic panel content would be displayed.</p>
                      <p>In a real application, you would have:</p>
                      <ul>
                        <li>Actual comic panel images</li>
                        <li>Speech bubbles integrated with the images</li>
                        <li>Panel layouts and compositions</li>
                        <li>Sound effects and visual effects</li>
                      </ul>
                      <p><strong>Chapter:</strong> {currentChapter.title}</p>
                      <p><strong>Page:</strong> {currentPage}</p>
                      <p><strong>Panel Description:</strong> Action scene with dynamic visuals</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        {}
        <div className="reader-bottom-nav">
          <button
            className="nav-btn-large prev"
            onClick={goToPrevPage}
            disabled={comic.chapters.indexOf(currentChapter) === 0 && currentPage === 1}
          >
            <i className="fas fa-chevron-left"></i>
            Prev
          </button>
          <div className="chapter-indicator">
            <span className="chapter-name">{currentChapter.title}</span>
            <span className="page-count">{currentPage}/{currentChapter.pages}</span>
          </div>
          <button
            className="nav-btn-large next"
            onClick={goToNextPage}
            disabled={comic.chapters.indexOf(currentChapter) === comic.chapters.length - 1 && currentPage === currentChapter.pages}
          >
            Next
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
      {}
      <div className="reader-footer">
        <div className="footer-content">
          <div className="comic-meta">
            <span className="rating">
              <i className="fas fa-star"></i> {comic.rating}
            </span>
            <span className="views">
              <i className="fas fa-eye"></i> {comic.views.toLocaleString()}
            </span>
          </div>
          <div className="genres">
            {comic.genres.map(genre => (
              <span key={genre} className="genre-tag">{genre}</span>
            ))}
          </div>
          <div className="reading-tips">
            <span>Use ← → arrow keys or Space to navigate pages</span>
            <span>Press T for Table of Contents, S for Settings, F for Fullscreen</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ComicReader;

