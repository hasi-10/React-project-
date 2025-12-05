import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>

        {/* Feature 1: Live Clock */}
        <p style={{ fontSize: '2rem', margin: '20px 0', fontFamily: 'monospace' }}>
          {new Date().toLocaleTimeString()}
        </p>

        {/* Feature 2: Click Counter */}
        <button
          className="App-link"
          style={{ fontSize: '1.2rem', padding: '12px 24px', marginTop: '10px' }}
          onClick={() => {
            const counter = document.getElementById('click-counter');
            const current = parseInt(counter.textContent || '0');
            counter.textContent = current + 1;
          }}
        >
          Clicks: <span id="click-counter">0</span>
        </button>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;