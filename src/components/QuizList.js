import React from 'react';

function QuizList({ quizzes, onCreateQuiz, onTakeQuiz, onDeleteQuiz }) {
  return (
    <div className="quiz-list">
      <h1>Your Quizzes</h1>
      <button onClick={onCreateQuiz}>Create New Quiz</button>
      <div className="quizzes">
        {quizzes.length === 0 ? (
          <p>No quizzes yet. Create one!</p>
        ) : (
          quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-item">
              <h3>{quiz.title}</h3>
              <p>{quiz.questions.length} questions</p>
              <button onClick={() => onTakeQuiz(quiz)}>Take Quiz</button>
              <button onClick={() => onDeleteQuiz(quiz.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default QuizList;