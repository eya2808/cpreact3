import React from "react";
import PlayersList from "./PlayersList";
import "./App.css";

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>My Favorite Players</h1>
        <p className="subtitle">football</p>
      </header>

      <main>
        <PlayersList />
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} Players Demo</small>
      </footer>
    </div>
  );
}

export default App;
