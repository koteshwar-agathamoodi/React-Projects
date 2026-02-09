import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CompetitionContext } from '../contexts/CompetitionContext';
import CompetitionCard from '../components/CompetitionCard';
import Modal from '../components/Modal';

// Dashboard: lists competitions and allows creating a new competition via modal
export default function Dashboard() {
  const { competitions, createCompetition } = useContext(CompetitionContext);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [numQuestions, setNumQuestions] = useState(3);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Auto-open modal if ?create=1 in URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('create') === '1') setIsOpen(true);
  }, [location.search]);

  function handleCreate(e) {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    const n = Number(numQuestions);
    if (!Number.isInteger(n) || n < 1 || n > 20) {
      setError('Number of questions must be an integer between 1 and 20');
      return;
    }
    const newComp = createCompetition({ name: name.trim(), numQuestions: n });
    setIsOpen(false);
    setName('');
    setNumQuestions(3);
    navigate(`/competition/${newComp.id}`);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Competitions</h2>
        <div>
          <button onClick={() => setIsOpen(true)} className="px-3 py-1 bg-green-600 text-white rounded">Create Competition</button>
        </div>
      </div>

      {competitions.length === 0 ? (
        <div className="text-gray-600">No competitions available.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {competitions.map(c => (
            <CompetitionCard key={c.id} competition={c} />
          ))}
        </div>
      )}

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Create Competition">
        <form onSubmit={handleCreate} className="space-y-3">
          {error && <div className="text-red-600">{error}</div>}
          <div>
            <label className="block text-sm">Competition Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm">Number of Questions</label>
            <input type="number" value={numQuestions} onChange={e => setNumQuestions(e.target.value)} className="w-full border px-3 py-2 rounded" min="1" max="20" />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Create</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
