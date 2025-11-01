import React from 'react';
import Quiz from './components/Quiz';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🌟 Quiz Pokémon Shiny 🌟</h1>
        <p className="subtitle">Encontre a versão Shiny entre as opções!</p>
      </header>
      <Quiz />
    </div>
  );
}

export default App;