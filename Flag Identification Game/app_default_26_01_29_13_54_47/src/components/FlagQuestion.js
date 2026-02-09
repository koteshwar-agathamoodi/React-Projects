import React, { useState, useEffect } from 'react';

export default function FlagQuestion({ question, onAnswer, onAnsweredChange }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    setSelected(null);
    setAnswered(false);
    if (onAnsweredChange) onAnsweredChange(false);
  }, [question, onAnsweredChange]);

  function handleSelect(i) {
    if (answered) return;
    if (typeof i !== 'number' || i < 0 || i >= (question.options || []).length) return;
    setSelected(i);
    setAnswered(true);
    const correct = i === question.correctIndex;
    if (typeof onAnswer === 'function') onAnswer(correct);
    if (typeof onAnsweredChange === 'function') onAnsweredChange(true);
  }

  return (
    <div className="bg-white border rounded p-4 shadow-sm">
      <div className="mb-4 flex justify-center">
        <img src={question.image} alt="flag" className="h-40 object-contain" />
      </div>
      <div className="grid gap-2">
        {question.options.map((opt, i) => {
          const isSelected = selected === i;
          const correct = question.correctIndex === i;
          const btnClass = answered
            ? (isSelected ? (correct ? 'bg-green-500 text-white' : 'bg-red-500 text-white') : 'bg-gray-100')
            : 'bg-white hover:bg-gray-100';
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`p-3 text-left border rounded ${btnClass}`}
              disabled={answered}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-3 text-sm">
          {selected === question.correctIndex ? (
            <span className="text-green-600">Correct!</span>
          ) : (
            <span className="text-red-600">Wrong. Correct: {question.options[question.correctIndex]}</span>
          )}
        </div>
      )}
    </div>
  );
}