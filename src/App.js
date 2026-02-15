import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import QuizList from './components/QuizList';
import CreateQuiz from './components/CreateQuiz';
import TakeQuiz from './components/TakeQuiz';
import Result from './components/Result';

function App() {
  const [user, setUser] = useState('');
  const [quizzes, setQuizzes] = useState([]);
  const [currentView, setCurrentView] = useState('login');
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const storedQuizzes = JSON.parse(localStorage.getItem('quizzes')) || [];
    setQuizzes(storedQuizzes);
  }, []);

  const saveQuizzes = (newQuizzes) => {
    setQuizzes(newQuizzes);
    localStorage.setItem('quizzes', JSON.stringify(newQuizzes));
  };

  const handleLogin = (name) => {
    setUser(name);
    setCurrentView('quizList');
  };

  const handleCreateQuiz = () => {
    setCurrentView('createQuiz');
  };

  const handleTakeQuiz = (quiz) => {
    setCurrentQuiz(quiz);
    setCurrentView('takeQuiz');
  };

  const handleQuizComplete = (finalScore, userAnswers) => {
    setScore(finalScore);
    setAnswers(userAnswers);
    setCurrentView('result');
  };

  const handleBackToList = () => {
    setCurrentView('quizList');
    setCurrentQuiz(null);
    setScore(0);
  };

  return (
    <div className="App">
      {currentView === 'login' && <Login onLogin={handleLogin} />}
      {currentView === 'quizList' && (
        <QuizList
          quizzes={quizzes}
          onCreateQuiz={handleCreateQuiz}
          onTakeQuiz={handleTakeQuiz}
          onDeleteQuiz={(id) => saveQuizzes(quizzes.filter(q => q.id !== id))}
        />
      )}
      {currentView === 'createQuiz' && (
        <CreateQuiz
          onSave={(quiz) => {
            const newQuiz = { ...quiz, id: Date.now() };
            saveQuizzes([...quizzes, newQuiz]);
            setCurrentView('quizList');
          }}
          onCancel={() => setCurrentView('quizList')}
        />
      )}
      {currentView === 'takeQuiz' && (
        <TakeQuiz
          quiz={currentQuiz}
          onComplete={handleQuizComplete}
          onCancel={handleBackToList}
        />
      )}
      {currentView === 'result' && (
        <Result
          score={score}
          total={currentQuiz.questions.length}
          answers={answers}
          quiz={currentQuiz}
          onBack={handleBackToList}
        />
      )}
    </div>
  );
}

export default App;