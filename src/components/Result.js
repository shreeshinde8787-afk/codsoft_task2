import React from 'react';

function Result({ score, total, answers, quiz, onBack }) {
  return (
    <div className="result">
      <h1>Quiz Complete!</h1>
      <p>Your score: {score} / {total}</p>
      <h2>Review:</h2>
      {quiz.questions.map((q, i) => (
        <div key={i} className="review-item">
          <h3>{q.question}</h3>
          <p>Your answer: {q.options[answers[i]] || 'No answer'}</p>
          <p>Correct answer: {q.options[q.correct]}</p>
          <p className={answers[i] === q.correct ? 'correct' : 'incorrect'}>
            {answers[i] === q.correct ? 'Correct' : 'Incorrect'}
          </p>
        </div>
      ))}
      <button onClick={onBack}>Back to Quizzes</button>
    </div>
  );
}

export default Result;