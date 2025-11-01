import React, { useState, useEffect } from 'react';
import { pokemonList, generateQuizOptions } from '../data/pokemonData.js';
import PokemonCard from './PokemonCard';
import ScoreBoard from './ScoreBoard';

const Quiz = () => {
  const [currentPokemonIndex, setCurrentPokemonIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    loadQuestion();
  }, [currentPokemonIndex]);

  const loadQuestion = () => {
    if (currentPokemonIndex < pokemonList.length) {
      const currentPokemon = pokemonList[currentPokemonIndex];
      const quizOptions = generateQuizOptions(currentPokemon);
      setOptions(quizOptions);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleOptionClick = (option, index) => {
    if (showResult) return; 

    setSelectedOption(index);
    setShowResult(true);

    if (option.isShiny) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setCurrentPokemonIndex(currentPokemonIndex + 1);
    }, 2000);
  };

  const restartQuiz = () => {
    setCurrentPokemonIndex(0);
    setScore(0);
    setQuizFinished(false);
    setShowResult(false);
    setSelectedOption(null);
  };

  if (quizFinished) {
    return (
      <div className="quiz-container">
        <div className="final-score">
          <h2>Quiz Finalizado! 🎉</h2>
          <p className="score-text">
            Você acertou <span className="highlight">{score}</span> de {pokemonList.length} Pokémon Shiny!
          </p>
          <p className="percentage">
            Taxa de acerto: {((score / pokemonList.length) * 100).toFixed(1)}%
          </p>
          <button className="restart-button" onClick={restartQuiz}>
            Jogar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <ScoreBoard 
        score={score} 
        totalQuestions={pokemonList.length}
        currentQuestion={currentPokemonIndex + 1}
      />
      
      <div className="question-section">
        <h2>Qual é o Pokémon Shiny?</h2>
        <p className="pokemon-name">{pokemonList[currentPokemonIndex]?.name}</p>
      </div>

      <div className="options-grid">
        {options.map((option, index) => (
          <PokemonCard
            key={`${currentPokemonIndex}-${index}-${option.id}`}
            image={option.image}
            colorShift={option.colorShift}
            onClick={() => handleOptionClick(option, index)}
            isSelected={selectedOption === index}
            isCorrect={option.isShiny}
            showResult={showResult}
          />
        ))}
      </div>

      {showResult && (
        <div className={`feedback ${selectedOption !== null && options[selectedOption].isShiny ? 'correct' : 'incorrect'}`}>
          {selectedOption !== null && options[selectedOption].isShiny ? (
            <p>✓ Correto! Esse é o Shiny!</p>
          ) : (
            <p>✗ Errado! Tente o próximo!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;