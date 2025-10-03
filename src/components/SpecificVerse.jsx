import { useState } from 'react';

const SpecificVerse = () => {
  const [book, setBook] = useState('John');
  const [chapter, setChapter] = useState('3');
  const [verseNum, setVerseNum] = useState('16');
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSpecificVerse = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const passage = `${book}+${chapter}:${verseNum}`;
      const response = await fetch(`https://labs.bible.org/api/?passage=${passage}&type=json`);
      if (!response.ok) {
        throw new Error('Failed to fetch verse');
      }
      const data = await response.json();
      setVerse(data[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchSpecificVerse();
  };

  return (
    <div className="verse-container">
      <h2>Specific Bible Verse</h2>
      <form onSubmit={handleSubmit} className="verse-form">
        <div className="form-group">
          <label htmlFor="book">Book:</label>
          <input
            type="text"
            id="book"
            value={book}
            onChange={(e) => setBook(e.target.value)}
            placeholder="e.g., John"
          />
        </div>
        <div className="form-group">
          <label htmlFor="chapter">Chapter:</label>
          <input
            type="text"
            id="chapter"
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            placeholder="e.g., 3"
          />
        </div>
        <div className="form-group">
          <label htmlFor="verse">Verse:</label>
          <input
            type="text"
            id="verse"
            value={verseNum}
            onChange={(e) => setVerseNum(e.target.value)}
            placeholder="e.g., 16"
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Get Verse'}
        </button>
      </form>
      
      {error && <p className="error">Error: {error}</p>}
      
      {verse && (
        <div className="verse-content">
          <p className="verse-text">"{verse.text}"</p>
          <p className="verse-reference">- {verse.bookname} {verse.chapter}:{verse.verse}</p>
        </div>
      )}
    </div>
  );
};

export default SpecificVerse;