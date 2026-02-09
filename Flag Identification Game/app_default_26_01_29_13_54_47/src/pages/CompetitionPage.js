import React, { useContext, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CompetitionContext } from '../contexts/CompetitionContext';
import FlagQuestion from '../components/FlagQuestion';

// CompetitionPage: runs the quiz, keeps score, shows final result
export default function CompetitionPage() {
  const { id } = useParams();
  const { getCompetitionById } = useContext(CompetitionContext);
  const competition = getCompetitionById(id);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [finished, setFinished] = useState(false);

  if (!competition) {
    return (
      <div className="bg-white p-6 rounded shadow-sm">
        <h2 className="text-lg font-semibold">Competition not found</h2>
        <Link to="/dashboard" className="text-blue-600">Back to Dashboard</Link>
      </div>
    );
  }

  const question = competition.questions[index];

  function handleAnswer(correct) {
    setDisabled(true);
    if (correct) setScore(s => s + 1);
  }

  function handleNext() {
    const next = index + 1;
    if (next >= competition.questions.length) {
      setFinished(true);
    } else {
      setIndex(next);
      setDisabled(false);
    }
  }

  function handleRetry() {
    setIndex(0);
    setScore(0);
    setDisabled(false);
    setFinished(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">{competition.name}</h2>
        <div className="text-sm text-gray-600">{index + 1}/{competition.questions.length}</div>
      </div>

      {!finished ? (
        <>
          <FlagQuestion question={question} onAnswer={handleAnswer} />
          <div className="mt-4 flex justify-between items-center">
            <div className="text-sm">Score: {score}</div>
            <button onClick={handleNext} className="px-3 py-1 bg-blue-600 text-white rounded" disabled={!disabled}>
              {index + 1 >= competition.questions.length ? 'Finish' : 'Next'}
            </button>
          </div>
        </>
      ) : (
        <div className="bg-white p-6 rounded shadow-sm text-center">
          <h3 className="text-2xl font-bold mb-2">Final Score</h3>
          <p className="text-lg mb-4">{score} / {competition.questions.length}</p>
          <div className="space-x-2">
            <button onClick={handleRetry} className="px-4 py-2 bg-green-600 text-white rounded">Retry</button>
            <Link to="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded">Back to Dashboard</Link>
          </div>
        </div>
      )}
    </div>
  );
}
