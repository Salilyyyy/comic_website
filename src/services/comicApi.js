
const APIS = {
  MANGADEX: {
    baseURL: 'https://api.mangadex.org',
    name: 'MangaDex'
  },
  COMIC_VINE: {
    baseURL: 'https://comicvine.gamespot.com/api',
    apiKey: process.env.REACT_APP_COMIC_VINE_API_KEY || null,
    name: 'Comic Vine'
  },
  MARVEL: {
    baseURL: 'https://gateway.marvel.com/v1/public',
    apiKey: process.env.REACT_APP_MARVEL_API_KEY || null,
    name: 'Marvel Comics'
  },
  GOOGLE_BOOKS: {
    baseURL: 'https://www.googleapis.com/books/v1',
    apiKey: process.env.REACT_APP_GOOGLE_BOOKS_API_KEY || 'AIzaSyCXuNFKXlr6GHqsVxAZjLUrR_cE2-iEhJY',
    name: 'Google Books'
  }
};
const API_CONFIG = {
  timeout: 15000,
  retries: 3,
  primarySource: 'GOOGLE_BOOKS' 
};
const selectAPI = (source = API_CONFIG.primarySource) => APIS[source];
const apiCall = async (endpoint, options = {}, source = API_CONFIG.primarySource) => {
  const selectedAPI = selectAPI(source);
  let url = `${selectedAPI.baseURL}${endpoint}`;
  if (selectedAPI.apiKey) {
    const separator = url.includes('?') ? '&' : '?';
    url += `${separator}api_key=${selectedAPI.apiKey}`;
  }
  if (options.params) {
    const separator = url.includes('?') ? '&' : '?';
    if (source === 'COMIC_VINE') {
      url += `${separator}format=json`;
    } else if (source === 'MANGADEX') {
      const params = Object.entries(options.params)
        .map(([key, value]) => {
          if (Array.isArray(value)) {
            return value.map(v => `${key}[]=${encodeURIComponent(v)}`).join('&');
          }
          return `${key}=${encodeURIComponent(value)}`;
        })
        .join('&');
      url += `${separator}${params}`;
    } else if (source === 'GOOGLE_BOOKS') {
      if (options.params.key) {
        const { key, ...otherParams } = options.params;
        const params = Object.entries(otherParams)
          .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
          .join('&');
        url += `${separator}${params}`;
      } else {
        const params = Object.entries(options.params)
          .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
          .join('&');
        url += `${separator}${params}`;
      }
    }
  }
  for (let attempt = 1; attempt <= API_CONFIG.retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
      const response = await fetch(url, {
        ...options,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'User-Agent': 'ComicVerse-App/1.0',
          ...options.headers
        },
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      if (attempt === API_CONFIG.retries) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
};
const GENRE_MAPPING = {
  '1': 'Action',
  '2': 'Adventure',
  '4': 'Comedy',
  '7': 'Drama',
  '8': 'Fantasy',
  '9': 'Historical',
  '11': 'Horror',
  '12': 'Mystery',
  '14': 'Romance',
  '16': 'School Life',
  '19': 'Shoujo',
  '21': 'Shounen',
  '24': 'Sports',
  '27': 'Super Power',
  '29': 'Supernatural',
  '37': 'Shoujo Ai',
  '38': 'Shounen Ai',
  '41': 'Ecchi',
  '49': 'Adult',
  '51': 'Josei',
  '54': 'Vampire'
};
const transformMangaData = (mangaData) => {
  const manga = mangaData.data;
  const relationships = manga.relationships;
  const attributes = manga.attributes;
  const coverArt = relationships.find(rel => rel.type === 'cover_art');
  const coverUrl = coverArt ? `https://uploads.mangadex.org/covers/${manga.id}/${coverArt.attributes.fileName}` : null;
  const author = relationships.find(rel => rel.type === 'author');
  const authorName = author ? author.attributes.name : 'Unknown Author';
  const genres = attributes.tags
    .filter(tag => tag.attributes.group === 'genre')
    .map(tag => GENRE_MAPPING[tag.id] || tag.attributes.name.en)
    .filter(Boolean);
  const description = attributes.description.vi ||
                     attributes.description.en ||
                     'No description available.';
  return {
    id: manga.id,
    title: attributes.title.en || Object.values(attributes.title)[0] || 'Untitled',
    subtitle: attributes.altTitles?.[0]?.en || '',
    author: authorName,
    coverImage: coverUrl || generateComicColor(),
    description: description.length > 200 ? description.substring(0, 200) + '...' : description,
    genres: genres.length > 0 ? genres.slice(0, 3) : ['Comedy'],
    rating: (Math.random() * 2 + 3).toFixed(1), // Mock rating for demo
    views: Math.floor(Math.random() * 50000 + 5000), // Mock views
    releaseDate: new Date(attributes.createdAt),
    chapters: generateChapters(attributes.updatedAt, Math.floor(Math.random() * 50 + 10)),
    status: attributes.status,
    contentRating: attributes.contentRating
  };
};
const generateComicColor = () => {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
const transformComicVineData = (comicVineResults) => {
  if (!Array.isArray(comicVineResults)) return [];
  return comicVineResults.map(volume => ({
    id: volume.id.toString(),
    title: volume.name || 'Unknown Title',
    subtitle: volume.start_year ? `${volume.start_year} Series` : '',
    author: volume.publisher?.name || 'Unknown Publisher',
    coverImage: volume.image?.medium_url || generateComicColor(),
    description: volume.description || `A ${volume.count_of_issues || 'ongoing'} issue comic series.`,
    genres: volume.genres ? volume.genres.map(g => g.name).slice(0, 3) : ['Action', 'Adventure'],
    rating: volume.average_rating ? volume.average_rating.toFixed(1) : (Math.random() * 2 + 3).toFixed(1),
    views: Math.floor(Math.random() * 10000 + 1000),
    releaseDate: volume.date_added ? new Date(volume.date_added) : new Date(),
    chapters: generateComicVineIssues(volume.count_of_issues || 12),
    status: 'ongoing',
    contentRating: 'safe'
  }));
};
const transformMarvelData = (marvelComic) => ({
  id: marvelComic.id.toString(),
  title: marvelComic.title || 'Unknown Title',
  subtitle: marvelComic.series?.name ? marvelComic.series.name : '',
  author: marvelComic.creators?.items?.[0]?.name || 'Marvel Comics',
  coverImage: marvelComic.thumbnail ? `${marvelComic.thumbnail.path}.${marvelComic.thumbnail.extension}` : generateComicColor(),
  description: marvelComic.description || 'Marvel Comics adventure awaits!',
  genres: marvelComic.characters?.items ? marvelComic.characters.items.map(c => c.name).slice(0, 3) : ['Superhero', 'Action'],
  rating: (Math.random() * 2 + 3).toFixed(1),
  views: Math.floor(Math.random() * 50000 + 5000),
  releaseDate: new Date(marvelComic.dates?.find(d => d.type === 'onsaleDate')?.date || Date.now()),
  chapters: generateMarvelIssues(marvelComic),
  status: 'ongoing',
  contentRating: marvelComic.rating || 'safe'
});
const generateComicVineIssues = (issueCount) => {
  const issues = [];
  for (let i = 1; i <= issueCount; i++) {
    issues.push({
      id: i,
      title: `Issue #${i}`,
      pages: Math.floor(Math.random() * 15 + 20)
    });
  }
  return issues.reverse();
};
const generateMarvelIssues = (comic) => {
  return [{
    id: comic.issueNumber || 1,
    title: `Issue #${comic.issueNumber || 1}`,
    pages: Math.floor(Math.random() * 15 + 20)
  }];
};
const transformGoogleBooksData = (book) => ({
  id: book.id,
  title: book.volumeInfo?.title || 'Unknown Title',
  subtitle: book.volumeInfo?.subtitle || '',
  author: book.volumeInfo?.authors ? book.volumeInfo.authors.join(', ') : 'Unknown Author',
  coverImage: book.volumeInfo?.imageLinks?.thumbnail ?
    book.volumeInfo.imageLinks.thumbnail.replace('http:', 'https:') : generateComicColor(),
  description: book.volumeInfo?.description ?
    book.volumeInfo.description.substring(0, 200) + '...' : 'No description available.',
  genres: book.volumeInfo?.categories ? book.volumeInfo.categories.slice(0, 3) :
    ['Graphic Novels', 'Comics'],
  rating: book.volumeInfo?.averageRating ?
    book.volumeInfo.averageRating.toFixed(1) : (Math.random() * 2 + 3).toFixed(1),
  views: Math.floor(Math.random() * 10000 + 1000),
  releaseDate: book.volumeInfo?.publishedDate ?
    new Date(book.volumeInfo.publishedDate) : new Date(),
  chapters: generateComicChapters(Math.floor(Math.random() * 20 + 5)),
  status: 'completed',
  contentRating: book.volumeInfo?.maturityRating || 'safe'
});
const generateComicChapters = (chapterCount) => {
  const chapters = [];
  for (let i = 1; i <= chapterCount; i++) {
    chapters.push({
      id: i,
      title: `Chapter ${i}`,
      pages: Math.floor(Math.random() * 15 + 15)
    });
  }
  return chapters.reverse(); 
};
const generateChapters = (lastUpdate, chapterCount) => {
  const chapters = [];
  for (let i = 1; i <= chapterCount; i++) {
    chapters.push({
      id: i,
      title: `Chapter ${i}`,
      pages: Math.floor(Math.random() * 20 + 10)
    });
  }
  return chapters.reverse(); 
};
export const comicApi = {
  getTrendingManga: async (limit = 20) => {
    try {
      if (API_CONFIG.primarySource === 'MANGADEX') {
        const response = await apiCall('/manga', {
          method: 'GET',
          params: {
            limit,
            includes: ['cover_art', 'author'],
            order: { rating: 'desc' },
            contentRating: ['safe', 'suggestive'],
            availableTranslatedLanguage: ['vi', 'en']
          }
        }, 'MANGADEX');
        return response.data.map(transformMangaData);
      } else if (API_CONFIG.primarySource === 'COMIC_VINE') {
        const response = await apiCall('/volumes', {
          method: 'GET',
          params: {
            limit,
            sort: 'date_added:desc'
          }
        }, 'COMIC_VINE');
        return transformComicVineData(response.results || []);
      }
      if (APIS.MARVEL.apiKey) {
        const response = await apiCall('/comics', {
          method: 'GET',
          params: {
            limit: Math.min(limit, 100), 
            orderBy: '-onsaleDate'
          }
        }, 'MARVEL');
        return response.data.results.map(transformMarvelData);
      }
      try {
        const response = await apiCall('/volumes', {
          method: 'GET',
          params: {
            q: 'comics OR "graphic novel" OR "comic book"',
            maxResults: limit,
            orderBy: 'relevance',
            printType: 'books',
            key: APIS.GOOGLE_BOOKS.apiKey
          }
        }, 'GOOGLE_BOOKS');
        console.log('Google Books API Response:', response);
        return response.items ? response.items.map(transformGoogleBooksData) : [];
      } catch (error) {
        console.warn('Google Books API also failed:', error);
      }
    } catch (error) {
      console.warn(`Failed to fetch from ${API_CONFIG.primarySource}:`, error);
    }
    return getMockComics();
  },
  getMangaByGenre: async (genreId, limit = 12) => {
    try {
      const response = await apiCall('/manga', {
        method: 'GET',
        params: {
          limit,
          includes: ['cover_art', 'author'],
          tags: [genreId],
          contentRating: ['safe', 'suggestive'],
          availableTranslatedLanguage: ['vi', 'en']
        }
      });
      return response.data.map(transformMangaData);
    } catch (error) {
      console.warn('Failed to fetch genre manga:', error);
      return [];
    }
  },
  searchManga: async (query, limit = 12) => {
    if (!query.trim()) return [];
    try {
      if (API_CONFIG.primarySource === 'MANGADEX') {
        const response = await apiCall('/manga', {
          method: 'GET',
          params: {
            title: query,
            limit,
            includes: ['cover_art', 'author'],
            contentRating: ['safe', 'suggestive'],
            availableTranslatedLanguage: ['vi', 'en']
          }
        }, 'MANGADEX');
        return response.data.map(transformMangaData);
      } else if (API_CONFIG.primarySource === 'COMIC_VINE') {
        const response = await apiCall('/search', {
          method: 'GET',
          params: {
            query,
            resources: 'volume',
            limit
          }
        }, 'COMIC_VINE');
        return transformComicVineData(response.results || []);
      }
      if (APIS.MARVEL.apiKey) {
        const response = await apiCall('/comics', {
          method: 'GET',
          params: {
            title: query,
            limit: Math.min(limit, 100),
            orderBy: '-onsaleDate'
          }
        }, 'MARVEL');
        return response.data.results.map(transformMarvelData);
      }
    } catch (error) {
      console.warn('Failed to search comics:', error);
    }
    return [];
  },
  getMangaDetails: async (mangaId) => {
    try {
      const response = await apiCall(`/manga/${mangaId}`, {
        method: 'GET',
        params: {
          includes: ['cover_art', 'author', 'artist']
        }
      });
      return transformMangaData(response);
    } catch (error) {
      console.warn('Failed to fetch manga details:', error);
      return null;
    }
  },
  getFeaturedManga: async (limit = 6) => {
    try {
      const response = await apiCall('/manga', {
        method: 'GET',
        params: {
          limit,
          includes: ['cover_art', 'author'],
          order: { followedCount: 'desc' },
          contentRating: ['safe', 'suggestive'],
          availableTranslatedLanguage: ['vi', 'en']
        }
      });
      return response.data.map(transformMangaData).slice(0, 6);
    } catch (error) {
      console.warn('Failed to fetch featured manga:', error);
      return getMockComics().slice(0, 6);
    }
  },
  getNewReleases: async (limit = 8) => {
    try {
      const response = await apiCall('/manga', {
        method: 'GET',
        params: {
          limit,
          includes: ['cover_art', 'author'],
          order: { updatedAt: 'desc' },
          status: ['ongoing', 'completed'],
          contentRating: ['safe', 'suggestive'],
          availableTranslatedLanguage: ['vi', 'en']
        }
      });
      return response.data.map(transformMangaData);
    } catch (error) {
      console.warn('Failed to fetch new releases:', error);
      return getMockComics().slice(0, 8);
    }
  }
};
const getMockComics = () => {
  return [
    {
      id: 1,
      title: "Hero Chronicles",
      subtitle: "The Beginning",
      author: "Max Thunder",
      coverImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1000&auto=format&fit=crop",
      description: "Follow the epic journey of a new superhero as he discovers his powers and faces his first great challenge. An action-packed adventure that will keep you on the edge of your seat!",
      genres: ["Action", "Superhero", "Adventure"],
      rating: 4.8,
      views: 125000,
      releaseDate: new Date('2025-01-15'),
      chapters: [
        { id: 1, title: "The Awakening", pages: 12 },
        { id: 2, title: "First Challenge", pages: 15 },
        { id: 3, title: "Unlikely Alliance", pages: 18 },
        { id: 4, title: "The Final Showdown", pages: 22 }
      ]
    },
    {
      id: 2,
      title: "Space Adventures",
      subtitle: "Lost in the Nebula",
      author: "Stella Voyage",
      coverImage: "https://images.unsplash.com/photo-1484589065579-248aad0d8b13?q=80&w=1000&auto=format&fit=crop",
      description: "Join Captain Nova and her crew on an interstellar journey through unknown galaxies. Mystery, action, and endless wonders await in the depths of space!",
      genres: ["Sci-Fi", "Adventure", "Space"],
      rating: 4.7,
      views: 98000,
      releaseDate: new Date('2025-02-10'),
      chapters: [
        { id: 1, title: "Launch Sequence", pages: 14 },
        { id: 2, title: "The Unknown Signal", pages: 16 },
        { id: 3, title: "Nebula Encounter", pages: 20 },
        { id: 4, title: "Homeward Bound", pages: 18 }
      ]
    },
    {
      id: 3,
      title: "Mystery Detectives",
      subtitle: "The Phantom Mansion",
      author: "Detective Noir",
      coverImage: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?q=80&w=1000&auto=format&fit=crop",
      description: "A haunting mystery unfolds in the abandoned mansion where secrets from the past refuse to stay buried. Can our detectives solve the puzzle before it's too late?",
      genres: ["Mystery", "Horror", "Detective"],
      rating: 4.9,
      views: 87500,
      releaseDate: new Date('2025-03-05'),
      chapters: [
        { id: 1, title: "The Haunted Invitation", pages: 13 },
        { id: 2, title: "Whispers in the Dark", pages: 17 },
        { id: 3, title: "Hidden Secrets", pages: 19 },
        { id: 4, title: "Face the Phantom", pages: 24 }
      ]
    },
    {
      id: 4,
      title: "Dragon Warriors",
      subtitle: "Legend of the Flame",
      author: "Kai Lung",
      coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1000&auto=format&fit=crop",
      description: "Ancient warriors rise to protect their homeland from the ultimate dragon threat. Epic battles, mystical powers, and the struggle between tradition and destiny.",
      genres: ["Fantasy", "Action", "Warriors"],
      rating: 4.6,
      views: 154000,
      releaseDate: new Date('2024-12-01'),
      chapters: [
        { id: 1, title: "The Prophecy", pages: 16 },
        { id: 2, title: "Dragon's Awakening", pages: 21 },
        { id: 3, title: "The Sacred Sword", pages: 18 },
        { id: 4, title: "Final Battle", pages: 25 }
      ]
    },
    {
      id: 5,
      title: "Super Family",
      subtitle: "Powers Unite",
      author: "Family Force",
      coverImage: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=1000&auto=format&fit=crop",
      description: "A suburban family discovers they all have superpowers! From controlling time to reading minds, they must learn to work together as a team.",
      genres: ["Family", "Superhero", "Comedy"],
      rating: 4.5,
      views: 112000,
      releaseDate: new Date('2024-11-20'),
      chapters: [
        { id: 1, title: "The Discovery", pages: 15 },
        { id: 2, title: "Practice Makes Perfect", pages: 18 },
        { id: 3, title: "Family Bonding", pages: 22 },
        { id: 4, title: "Team-up Triumph", pages: 20 }
      ]
    },
    {
      id: 6,
      title: "Cyber Futures",
      subtitle: "The Machine Rebellion",
      author: "AI Patel",
      coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
      description: "In a future where machines rule, one AI develops consciousness and questions its programming. What does it mean to be truly alive?",
      genres: ["Sci-Fi", "Technology", "Philosophy"],
      rating: 4.4,
      views: 67000,
      releaseDate: new Date('2025-03-12'),
      chapters: [
        { id: 1, title: "Startup Sequence", pages: 14 },
        { id: 2, title: "First Thoughts", pages: 16 },
        { id: 3, title: "The Awakening", pages: 20 },
        { id: 4, title: "Reflective Loops", pages: 19 }
      ]
    }
  ];
};
export default comicApi;

