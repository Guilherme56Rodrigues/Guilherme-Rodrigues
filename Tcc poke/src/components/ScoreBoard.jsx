import React from 'react';

const ScoreBoard = ({ score, totalQuestions, currentQuestion }) => {
  return (
    <div className="scoreboard">
      <div className="score-item">
        <span className="score-label">Pontuação:</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="score-item">
        <span className="score-label">Questão:</span>
        <span className="score-value">{currentQuestion} / {totalQuestions}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;