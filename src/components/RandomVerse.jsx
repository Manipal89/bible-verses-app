import { useState } from 'react';

const RandomVerse = () => {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRandomVerse = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://labs.bible.org/api/?passage=random&type=json');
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

  return (
    <div className="verse-container">
      <h2>Random Bible Verse</h2>
      <button onClick={fetchRandomVerse} disabled={loading}>
        {loading ? 'Loading...' : 'Get Random Verse'}
      </button>
      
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

export default RandomVerse;