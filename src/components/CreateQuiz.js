import React, { useState } from 'react';

function CreateQuiz({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], correct: 0 }
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { question: '', options: ['', '', '', ''], correct: 0 }]);
  };

  const updateQuestion = (index, field, value) => {
    const newQuestions = [...questions];
    newQuestions[index][field] = value;
    setQuestions(newQuestions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && questions.every(q => q.question.trim() && q.options.every(o => o.trim()))) {
      onSave({ title: title.trim(), questions });
    }
  };

  return (
    <div className="create-quiz">
      <h1>Create New Quiz</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        {questions.map((q, i) => (
          <div key={i} className="question">
            <input
              type="text"
              placeholder="Question"
              value={q.question}
              onChange={(e) => updateQuestion(i, 'question', e.target.value)}
              required
            />
            {q.options.map((opt, j) => (
              <div key={j}>
                <input
                  type="text"
                  placeholder={`Option ${j + 1}`}
                  value={opt}
                  onChange={(e) => {
                    const newOpts = [...q.options];
                    newOpts[j] = e.target.value;
                    updateQuestion(i, 'options', newOpts);
                  }}
                  required
                />
                <input
                  type="radio"
                  name={`correct-${i}`}
                  checked={q.correct === j}
                  onChange={() => updateQuestion(i, 'correct', j)}
                />
              </div>
            ))}
          </div>
        ))}
        <button type="button" onClick={addQuestion}>Add Question</button>
        <button type="submit">Save Quiz</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
}

export default CreateQuiz;