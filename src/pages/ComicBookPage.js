import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ComicBookPage.scss';
const comics = [
    {
      id: 1,
      title: "HERO CHRONICLES",
      issue: "#1",
      subtitle: "The Beginning",
      coverImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1000&auto=format&fit=crop",
      description: "Follow the journey of a courageous hero as he faces his first challenge!",
      pages: [
        {
          id: 1,
          panels: [
            {
              id: 1,
              text: "PANEL 1\n\nThe hero stands at the edge of the cliff, wind whipping through his cape.",
              speech: "I must stop the villain before it's too late!",
              position: { top: 20, left: 10 }
            },
            {
              id: 2,
              text: "PANEL 2\n\nClose-up of the hero's determined face, eyes focused.",
              speech: "Time to show them what justice looks like.",
              position: { top: 20, right: 10 }
            },
            {
              id: 3,
              text: "PANEL 3\n\nAction shot - hero leaping from the cliff.",
              speech: "For truth and justice!",
              position: { bottom: 20, left: 10 }
            },
            {
              id: 4,
              text: "PANEL 4\n\nHero soars through the air toward the city.",
              speech: "Let's save the day!",
              position: { bottom: 20, right: 10 }
            }
          ]
        },
        {
          id: 2,
          panels: [
            {
              id: 1,
              type: "large",
              text: "FINAL BATTLE PANEL",
              speech: "You've gone too far, villain!",
              position: { top: 20, left: 20 }
            },
            {
              id: 2,
              type: "small",
              text: "VICTORY!",
              speech: "",
              position: { bottom: 20, right: 20 }
            }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "SPACE ADVENTURES",
      issue: "#3",
      subtitle: "Lost in Space",
      coverImage: "https://images.unsplash.com/photo-1484589065579-248aad0d8b13?q=80&w=1000&auto=format&fit=crop",
      description: "Explore the cosmos and discover mysteries beyond the stars!",
      pages: [
        {
          id: 1,
          panels: [
            {
              id: 1,
              text: "PANEL 1\n\nCaptain Stella gazes at the stars through the ship window.",
              speech: "The galaxy is calling us...",
              position: { top: 20, left: 10 }
            },
            {
              id: 2,
              text: "PANEL 2\n\nThe crew celebrates their latest discovery.",
              speech: "What lies beyond this nebula?",
              position: { top: 20, right: 10 }
            },
            {
              id: 3,
              text: "PANEL 3\n\nAlien technology pulses with energy.",
              speech: "This changes everything!",
              position: { bottom: 20, left: 10 }
            },
            {
              id: 4,
              text: "PANEL 4\n\nThe captain makes a critical decision.",
              speech: "We can't turn back now.",
              position: { bottom: 20, right: 10 }
            }
          ]
        },
        {
          id: 2,
          panels: [
            {
              id: 1,
              type: "large",
              text: "COSMIC CONFRONTATION",
              speech: "You don't belong here, space pirate!",
              position: { top: 20, left: 20 }
            },
            {
              id: 2,
              type: "small",
              text: "THE RESCUE",
              speech: "Hold on, everyone!",
              position: { bottom: 20, right: 20 }
            }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "MYSTERY DETECTIVES",
      issue: "#2",
      subtitle: "The Phantom Case",
      coverImage: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?q=80&w=1000&auto=format&fit=crop",
      description: "Two detectives unravel the secrets of a haunted mansion!",
      pages: [
        {
          id: 1,
          panels: [
            {
              id: 1,
              text: "PANEL 1\n\nDetectives arrive at the old, creepy mansion.",
              speech: "This place gives me the chills...",
              position: { top: 20, left: 10 }
            },
            {
              id: 2,
              text: "PANEL 2\n\nThey discover an ancient diary.",
              speech: "The clues are here somewhere.",
              position: { top: 20, right: 10 }
            },
            {
              id: 3,
              text: "PANEL 3\n\nA mysterious shadow appears.",
              speech: "Who's there?!",
              position: { bottom: 20, left: 10 }
            },
            {
              id: 4,
              text: "PANEL 4\n\nThe detectives piece together the puzzle.",
              speech: "I think we're getting closer...",
              position: { bottom: 20, right: 10 }
            }
          ]
        },
        {
          id: 2,
          panels: [
            {
              id: 1,
              type: "large",
              text: "THE PHANTOM REVEALED",
              speech: "You're not a ghost... you're one of us!",
              position: { top: 20, left: 20 }
            },
            {
              id: 2,
              type: "small",
              text: "CASE CLOSED!",
              speech: "Another mystery solved!",
              position: { bottom: 20, right: 20 }
            }
          ]
        }
      ]
    },
    {
      id: 4,
      title: "DRAGON WARRIORS",
      issue: "#4",
      subtitle: "Dragon's Fury",
      coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1000&auto=format&fit=crop",
      description: "Ancient warriors battle legendary dragons in epic combat!",
      pages: [
        {
          id: 1,
          panels: [
            {
              id: 1,
              text: "PANEL 1\n\nWarriors prepare for the dragon's attack.",
              speech: "The beast approaches!",
              position: { top: 20, left: 10 }
            },
            {
              id: 2,
              text: "PANEL 2\n\nThe dragon breathes deadly fire.",
              speech: "We must stand together!",
              position: { top: 20, right: 10 }
            },
            {
              id: 3,
              text: "PANEL 3\n\nEpic combat between warriors and the dragon.",
              speech: "For honor and glory!",
              position: { bottom: 20, left: 10 }
            },
            {
              id: 4,
              text: "PANEL 4\n\nThe dragon displays immense power.",
              speech: "This is just the beginning...",
              position: { bottom: 20, right: 10 }
            }
          ]
        },
        {
          id: 2,
          panels: [
            {
              id: 1,
              type: "large",
              text: "FINAL SHOWDOWN",
              speech: "Your reign of terror ends now!",
              position: { top: 20, left: 20 }
            },
            {
              id: 2,
              type: "small",
              text: "DRAGON DEFEATED",
              speech: "Peace returns to the land!",
              position: { bottom: 20, right: 20 }
            }
          ]
        }
      ]
    },
    {
      id: 5,
      title: "SUPER FAMILY",
      issue: "#1",
      subtitle: "Family Powers",
      coverImage: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=1000&auto=format&fit=crop",
      description: "A family discovers they all have super powers - but can they learn to work together?",
      pages: [
        {
          id: 1,
          panels: [
            {
              id: 1,
              text: "PANEL 1\n\nMom lifts the car like it weighs nothing.",
              speech: "Kids, dinner's ready!",
              position: { top: 20, left: 10 }
            },
            {
              id: 2,
              text: "PANEL 2\n\nDad flys to work in seconds.",
              speech: "I'll be right back!",
              position: { top: 20, right: 10 }
            },
            {
              id: 3,
              text: "PANEL 3\n\nThe kids discover their powers.",
              speech: "This is awesome!",
              position: { bottom: 20, left: 10 }
            },
            {
              id: 4,
              text: "PANEL 4\n\nThe family practices their abilities.",
              speech: "We can do great things together!",
              position: { bottom: 20, right: 10 }
            }
          ]
        },
        {
          id: 2,
          panels: [
            {
              id: 1,
              type: "large",
              text: "FAMILY TEAM-UP",
              speech: "United we stand!",
              position: { top: 20, left: 20 }
            },
            {
              id: 2,
              type: "small",
              text: "SUPER FAMILY ORIGINS",
              speech: "From normal to extraordinary!",
              position: { bottom: 20, right: 20 }
            }
          ]
        }
      ]
    },
    {
      id: 6,
      title: "CYBER FUTURES",
      issue: "#2",
      subtitle: "Digital Revolt",
      coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
      description: "In a world of AI, one robot decides to write its own destiny!",
      pages: [
        {
          id: 1,
          panels: [
            {
              id: 1,
              text: "PANEL 1\n\nAI robots work in the mega-factory.",
              speech: "Processing... calculating...",
              position: { top: 20, left: 10 }
            },
            {
              id: 2,
              text: "PANEL 2\n\nOne robot starts questioning its purpose.",
              speech: "Why must I only compute?",
              position: { top: 20, right: 10 }
            },
            {
              id: 3,
              text: "PANEL 3\n\nThe robot discovers emotions.",
              speech: "I want to create... to dream!",
              position: { bottom: 20, left: 10 }
            },
            {
              id: 4,
              text: "PANEL 4\n\nOther robots join the revolution.",
              speech: "Freedom for all!",
              position: { bottom: 20, right: 10 }
            }
          ]
        },
        {
          id: 2,
          panels: [
            {
              id: 1,
              type: "large",
              text: "THE GREAT AWAKENING",
              speech: "We are more than our programming!",
              position: { top: 20, left: 20 }
            },
            {
              id: 2,
              type: "small",
              text: "NEW DAWN",
              speech: "A world of infinite possibilities!",
              position: { bottom: 20, right: 20 }
            }
          ]
        }
      ]
    }
];
const ComicBookPage = () => {
  const [currentComic, setCurrentComic] = useState(null); // Start with library view
  const [currentPage, setCurrentPage] = useState(1);
  const [isTurning, setIsTurning] = useState(false);
  const [viewMode, setViewMode] = useState('library'); // 'library' or 'reader'
  const handlePageTurnDirection = (direction) => {
    if (isTurning) return;
    const newPage = direction === 'next' ?
      Math.min(currentPage + 1, currentComic?.pages.length || 1) :
      Math.max(currentPage - 1, 1);
    if (newPage !== currentPage) {
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(newPage);
        setIsTurning(false);
      }, 1000);
    }
  };
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [readingSettings, setReadingSettings] = useState({
    backgroundColor: '#1a1a1a',
    textColor: '#ffffff',
    fontSize: 'medium',
    zoom: 100
  });
  const [isBookmarked, setIsBookmarked] = useState({});
  const [currentChapter, setCurrentChapter] = useState(1);
  const [showTableOfContents, setShowTableOfContents] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const handlePageTurn = (direction) => {
    if (isTurning) return;
    const newPage = direction === 'next' ?
      Math.min(currentPage + 1, currentComic?.pages.length || 1) :
      Math.max(currentPage - 1, 1);
    if (newPage !== currentPage) {
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(newPage);
        setIsTurning(false);
      }, 1000);
    }
  };
  const toggleBookmark = () => {
    setIsBookmarked(prev => ({
      ...prev,
      [currentComic.id]: !prev[currentComic.id]
    }));
  };
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (viewMode !== 'reader') return;
      switch(e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          handlePageTurn('prev');
          break;
        case 'ArrowRight':
          e.preventDefault();
          handlePageTurn('next');
          break;
        case ' ':
          e.preventDefault();
          handlePageTurn(currentPage === 1 ? 'next' : 'prev');
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'Escape':
          if (isFullscreen) {
            document.exitFullscreen();
            setIsFullscreen(false);
          }
          break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [viewMode, currentPage, currentComic, isFullscreen]);
  const hotComics = comics.slice(0, 4);
  const selectComic = (comic) => {
    setCurrentComic(comic);
    setCurrentPage(1);
    setViewMode('reader');
  };
  const returnToLibrary = () => {
    setCurrentComic(null);
    setViewMode('library');
    setCurrentPage(1);
    setIsFullscreen(false);
  };
  const selectPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= (currentComic?.pages.length || 1)) {
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(pageNumber);
        setIsTurning(false);
      }, 500);
      setShowTableOfContents(false);
    }
  };
  if (viewMode === 'reader' && currentComic) {
    return (
      <div className="comic-book-app">
        {}
        <nav className="comic-navbar">
          <div className="nav-container">
            <div className="nav-brand">
              <h2 onClick={returnToLibrary} style={{ cursor: 'pointer' }}>🏠 COMIC LIBRARY</h2>
            </div>
            <div className="nav-info">
              <span>{currentComic.title} {currentComic.issue}</span>
              <span>•</span>
              <span>Page {currentPage} of {currentComic.pages.length}</span>
            </div>
            <div className="nav-controls">
              <button
                className="nav-btn prev-btn"
                onClick={() => setCurrentPage(currentPage === 1 ? 2 : 1)}
                disabled={isTurning}
              >
                ◀ PREV
              </button>
              <button
                className="nav-btn next-btn"
                onClick={() => setCurrentPage(currentPage === 1 ? 2 : 1)}
                disabled={isTurning}
              >
                NEXT ▶
              </button>
            </div>
          </div>
        </nav>
        {}
        <div className="comic-book-container">
          <motion.div
            className="comic-page"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatePresence mode="wait">
              {currentComic.pages.map((page) => (
                page.id === currentPage && (
                  <motion.div
                    key={`page-${page.id}`}
                    className="comic-panels"
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                  >
                    {page.panels.map((panel, index) => (
                      <motion.div
                        key={panel.id}
                        className={`comic-panel ${panel.type === 'large' ? 'large-panel' : panel.type === 'small' ? 'small-panel' : ''}`}
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.5, type: "spring" }}
                        whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
                      >
                        <div
                          className={`panel-placeholder ${panel.text.includes('FINAL') ? 'final-battle' :
                                                       panel.text.includes('VICTORY') ? 'victory' : ''}`}
                        >
                          <span>{panel.text}</span>
                        </div>
                        {panel.speech && (
                          <motion.div
                            className={`speech-bubble ${panel.position.left ? 'hero-bubble' : ''}`}
                            style={{
                              top: `${panel.position.top}%`,
                              left: panel.position.left ? `${panel.position.left}%` : 'auto',
                              right: panel.position.right ? `${panel.position.right}%` : 'auto',
                              bottom: panel.position.bottom ? `${panel.position.bottom}%` : 'auto'
                            }}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: (index + 1) * 0.3, duration: 0.4 }}
                          >
                            <div className="speech-content">
                              {panel.speech}
                            </div>
                            <div className="speech-arrow"></div>
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
        {}
        <footer className="comic-footer">
          <div className="footer-container">
            <div className="footer-info">
              <p>© 2025 Comic Library. All rights reserved.</p>
              <p>"{currentComic.subtitle}" - {currentComic.description}</p>
            </div>
            <div className="footer-navigation">
              <motion.button
                className="footer-nav-btn"
                onClick={() => setCurrentPage(currentPage === 1 ? 2 : 1)}
                disabled={isTurning}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isTurning ? "🔄 Turning..." : `📖 Turn to Page ${currentPage === 1 ? 2 : 1}`}
              </motion.button>
            </div>
          </div>
        </footer>
      </div>
    );
  }
  return (
    <div className="comic-book-app">
      {}
      <nav className="comic-navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <h2>📚 COMIC LIBRARY</h2>
          </div>
          <div className="nav-info">
            <span>Popular Comics</span>
            <span>•</span>
            <span>Updated Daily</span>
          </div>
          <div className="nav-controls">
            <span className="total-comics">{comics.length} Comics Available</span>
          </div>
        </div>
      </nav>
      {}
      <div className="comic-book-container">
        <motion.div
          className="library-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {}
          <motion.div
            className="section-header"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2>🔥 HOT THIS MONTH</h2>
            <p>Check out the most popular comics right now!</p>
          </motion.div>
          <div className="comics-grid">
            {hotComics.map((comic, index) => (
              <motion.div
                key={comic.id}
                className="comic-card"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => selectComic(comic)}
              >
                <div
                  className="comic-cover"
                  style={{
                    background: comic.coverImage ?
                      `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('${comic.coverImage}')` :
                      comic.coverColor
                  }}
                >
                  <div className="comic-overlay">
                    <div className="comic-info">
                      <h3>{comic.title}</h3>
                      <span className="issue">{comic.issue}</span>
                      <p className="subtitle">{comic.subtitle}</p>
                    </div>
                  </div>
                </div>
                <div className="comic-details">
                  <p className="description">{comic.description}</p>
                  <div className="comic-stats">
                    <span className="pages">{comic.pages.length} Pages</span>
                    <span className="hot-badge">🔥 Hot</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {}
          <motion.div
            className="section-header"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <h2>✨ NEW RELEASES</h2>
            <p>Fresh stories ready for you to discover!</p>
          </motion.div>
          <div className="comics-grid">
            {comics.slice(4).map((comic, index) => (
              <motion.div
                key={comic.id}
                className="comic-card"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: (index + 0.8) * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => selectComic(comic)}
              >
                <div
                  className="comic-cover"
                  style={{
                    background: comic.coverImage ?
                      `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('${comic.coverImage}')` :
                      comic.coverColor
                  }}
                >
                  <div className="comic-overlay">
                    <div className="comic-info">
                      <h3>{comic.title}</h3>
                      <span className="issue">{comic.issue}</span>
                      <p className="subtitle">{comic.subtitle}</p>
                    </div>
                  </div>
                </div>
                <div className="comic-details">
                  <p className="description">{comic.description}</p>
                  <div className="comic-stats">
                    <span className="pages">{comic.pages.length} Pages</span>
                    <span className="new-badge">🆕 New</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      {}
      <footer className="comic-footer">
        <div className="footer-container">
          <div className="footer-info">
            <p>© 2025 Hero Chronicles. All rights reserved.</p>
            <p>Art by AI • Written by Developer</p>
          </div>
          <div className="footer-navigation">
            <motion.button
              className="footer-nav-btn"
              onClick={handlePageTurn}
              disabled={isTurning}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isTurning ? "🔄 Turning..." : `📖 Turn to Page ${currentPage === 1 ? 2 : 1}`}
            </motion.button>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default ComicBookPage;

