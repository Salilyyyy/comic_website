import React, { useState } from 'react';
import './Home.scss';
const Home = ({ comics, onSelectComic }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [isSearching, setIsSearching] = useState(false);
  const genres = comics.length > 0 ? ['All', ...new Set(comics.flatMap(comic => comic.genres))] : ['All'];
  const filteredComics = comics.filter(comic => {
    const matchesSearch = comic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comic.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comic.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || comic.genres.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  }).sort((a, b) => {
    switch(sortBy) {
      case 'newest': return b.releaseDate - a.releaseDate;
      case 'alphabetical': return a.title.localeCompare(b.title);
      case 'popular': default: return b.rating - a.rating;
    }
  });
  const featuredComics = comics
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
  const popularComics = comics
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const newReleases = comics
    .filter(comic => comic.releaseDate > thirtyDaysAgo)
    .sort((a, b) => b.releaseDate - a.releaseDate)
    .slice(0, 6);
  return (
    <div className="home-page">
      {}
      <section className="hero-section">
        {}
        <div className="floating-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
        {}
        <div className="animated-waves">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
        </div>
        {}
        <div className="gradient-overlay"></div>
        <div className="hero-content">
          <h1>Welcome to ComicVerse</h1>
          <p>Discover Amazing Stories from Our Vast Collection</p>
          <div className="hero-badge">
            <span className="premium-badge">✨ Premium Experience</span>
            <span className="free-badge">🎯 Free Forever</span>
          </div>
          {}
          <div className="search-container">
            <div className="search-bar">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search comics, authors, or genres..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="search-btn">
              <i className="fas fa-search"></i> Search
            </button>
          </div>
          {}
          <div className="stats">
            <span><strong>{comics.length}</strong> Comics Available</span>
            <span><strong>{newReleases.length}</strong> New This Month</span>
            <span><strong>95K+</strong> Happy Readers</span>
          </div>
        </div>
      </section>
      {}
      <section className="filters-section">
        <div className="filter-controls">
          {}
          <div className="filter-group">
            <label>Genre:</label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          {}
          <div className="filter-group">
            <label>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="alphabetical">A-Z</option>
            </select>
          </div>
        </div>
      </section>
      {}
      <section className="featured-section">
        <div className="section-header">
          <h2>⭐ Featured This Week</h2>
          <p>Hand-picked comics you can't miss</p>
        </div>
        <div className="comics-grid featured-grid">
          {featuredComics.map(comic => (
            <div
              key={comic.id}
              className="comic-card featured-card"
              onClick={() => onSelectComic(comic)}
            >
              <div
                className="comic-cover"
                style={{
                  background: comic.coverImage ?
                    `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${comic.coverImage}')` :
                    comic.coverColor
                }}
              >
                <div className="featured-badge">FEATURED</div>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>{parseFloat(comic.rating).toFixed(1)}</span>
                  </div>
                <div className="comic-info">
                  <h3>{comic.title}</h3>
                  <p className="author">{comic.author}</p>
                  <div className="genres">
                    {comic.genres.slice(0, 2).map(genre => (
                      <span key={genre} className="genre-tag">{genre}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {}
      <section className="popular-section">
        <div className="section-header">
          <h2>🔥 Trending Now</h2>
          <p>What everyone's reading right now</p>
        </div>
        <div className="comics-grid popular-grid">
          {popularComics.map(comic => (
            <div
              key={comic.id}
              className="comic-card"
              onClick={() => onSelectComic(comic)}
            >
              <div
                className="comic-cover"
                style={{
                  background: comic.coverImage ?
                    `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${comic.coverImage}')` :
                    comic.coverColor
                }}
              >
                <div className="comic-info">
                  <h3>{comic.title}</h3>
                  <p className="author">{comic.author}</p>
                  <div className="stats">
                    <span><i className="fas fa-eye"></i> {comic.views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="comic-details">
                <p className="description">{comic.description}</p>
                <div className="comic-footer">
                  <div className="meta-info">
                    <span className="chapters"><i className="fas fa-book"></i> {comic.chapters.length} Ch</span>
                    <div className="rating">
                      <i className="fas fa-star"></i>
                      <span>{parseFloat(comic.rating).toFixed(1)}</span>
                    </div>
                  </div>
                  <div className="genres">
                    {comic.genres && comic.genres.slice(0, 2).map(genre => (
                      <span key={genre} className="genre-tag">{genre.length > 6 ? genre.substring(0, 6) + '...' : genre}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {}
      {newReleases.length > 0 && (
        <section className="new-releases-section">
          <div className="section-header">
            <h2>🆕 New Releases</h2>
            <p>Fresh stories just added</p>
          </div>
          <div className="comics-grid">
            {newReleases.map(comic => (
              <div
                key={comic.id}
                className="comic-card"
                onClick={() => onSelectComic(comic)}
              >
                <div
                  className="comic-cover"
                  style={{
                    background: comic.coverImage ?
                      `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${comic.coverImage}')` :
                      comic.coverColor
                  }}
                >
                  <div className="new-badge">NEW</div>
                  <div className="comic-info">
                    <h3>{comic.title}</h3>
                    <p className="author">{comic.author}</p>
                  </div>
                </div>
                <div className="comic-details">
                  <p className="description">{comic.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {}
      {(searchTerm || selectedGenre !== 'All') && (
        <section className="results-section">
          <div className="section-header">
            <h2>🔍 Search Results</h2>
            <p>Found {filteredComics.length} comic{filteredComics.length === 1 ? '' : 's'}</p>
          </div>
          {filteredComics.length > 0 ? (
            <div className="comics-grid">
              {filteredComics.map(comic => (
                <div
                  key={comic.id}
                  className="comic-card"
                  onClick={() => onSelectComic(comic)}
                >
                  <div
                    className="comic-cover"
                    style={{
                      background: comic.coverImage ?
                        `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('${comic.coverImage}')` :
                        comic.coverColor
                    }}
                  >
                    <div className="comic-info">
                      <h3>{comic.title}</h3>
                      <p className="author">{comic.author}</p>
                    </div>
                  </div>
                  <div className="comic-details">
                    <p className="description">{comic.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <i className="fas fa-search"></i>
              <h3>No comics found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}
        </section>
      )}
      {}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <h3>ComicVerse</h3>
              <p>Your gateway to amazing comic stories from around the digital world.</p>
              <div className="social-links">
                <a href="#" className="social-link"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
                <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
                <a href="#" className="social-link"><i className="fab fa-discord"></i></a>
              </div>
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h4>Explore</h4>
                <ul>
                  <li><a href="#">Featured Comics</a></li>
                  <li><a href="#">New Releases</a></li>
                  <li><a href="#">Trending</a></li>
                  <li><a href="#">Categories</a></li>
                </ul>
              </div>
              <div className="link-group">
                <h4>Support</h4>
                <ul>
                  <li><a href="#">Help Center</a></li>
                  <li><a href="#">Contact Us</a></li>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Terms of Service</a></li>
                </ul>
              </div>
              <div className="link-group">
                <h4>Community</h4>
                <ul>
                  <li><a href="#">Forum</a></li>
                  <li><a href="#">Creators</a></li>
                  <li><a href="#">Guidelines</a></li>
                  <li><a href="#">DMCA</a></li>
                </ul>
              </div>
              <div className="newsletter">
                <h4>Join Our Newsletter</h4>
                <p>Get the latest updates on new comics and features.</p>
                <div className="newsletter-form">
                  <input
                    type="email"
                    placeholder="Enter your email"
                  />
                  <button type="submit">
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-stats">
            <div className="stat-item">
              <span className="stat-number">{comics.length}+</span>
              <span className="stat-label">Comics</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{comics.reduce((total, comic) => total + comic.chapters.length, 0)}+</span>
              <span className="stat-label">Chapters</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">95K+</span>
              <span className="stat-label">Readers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Creators</span>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="copyright">
              <p>&copy; 2025 ComicVerse. All rights reserved.</p>
            </div>
            <div className="tech-stack">
              <span>Built with ❤️ using React & SCSS</span>
            </div>
            <div className="language-switch">
              <button className="lang-btn">
                <i className="fas fa-globe"></i> EN
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Home;
