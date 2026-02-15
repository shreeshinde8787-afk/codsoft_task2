import React, { useState, useEffect } from 'react';

function TakeQuiz({ quiz, onComplete, onCancel }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      handleNext();
    }
  }, [timeLeft]);

  const handleAnswer = (answer) => {
    setAnswers([...answers, answer]);
    handleNext();
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(30);
    } else {
      const score = answers.reduce((acc, ans, i) => acc + (ans === quiz.questions[i].correct ? 1 : 0), 0);
      onComplete(score, answers);
    }
  };

  if (currentQuestion >= quiz.questions.length) return null;

  const q = quiz.questions[currentQuestion];

  return (
    <div className="take-quiz">
      <h1>{quiz.title}</h1>
      <div className="timer">Time left: {timeLeft}s</div>
      <div className="question">
        <h3>{q.question}</h3>
        <div className="options">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(i)}>{opt}</button>
          ))}
        </div>
      </div>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}

export default TakeQuiz;