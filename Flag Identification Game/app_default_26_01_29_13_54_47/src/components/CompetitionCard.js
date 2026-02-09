import React from 'react';
import { Link } from 'react-router-dom';

// CompetitionCard: displays competition summary and link to start
export default function CompetitionCard({ competition, onOpen }) {
  return (
    <div className="border rounded p-4 bg-white shadow-sm">
      <h3 className="text-lg font-semibold">{competition.name}</h3>
      <p className="text-sm text-gray-500">{competition.numQuestions} questions</p>
      <div className="mt-3">
        {onOpen ? (
          <button onClick={() => onOpen(competition.id)} className="px-3 py-1 bg-blue-600 text-white rounded">Open</button>
        ) : (
          <Link to={`/competition/${competition.id}`} className="px-3 py-1 bg-blue-600 text-white rounded inline-block">Start</Link>
        )}
      </div>
    </div>
  );
}
