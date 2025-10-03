import RandomVerse from './components/RandomVerse';
import SpecificVerse from './components/SpecificVerse';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Bible Verses</h1>
        <p>Explore verses from the Bible</p>
      </header>
      
      <main className="app-main">
        <RandomVerse />
        <SpecificVerse />
      </main>
      
      <footer className="app-footer">
        <p>Data provided by <a href="https://labs.bible.org/api" target="_blank" rel="noopener noreferrer">Bible.org API</a></p>
      </footer>
    </div>
  );
}

export default App;
