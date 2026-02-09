import React, { createContext, useState, useEffect } from 'react';
import countryFlags from '../data/countryFlags';

export const CompetitionContext = createContext();

const COMP_KEY = 'competitions_data';

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function CompetitionProvider({ children }) {
  const [competitions, setCompetitions] = useState(() => {
    try {
      const raw = localStorage.getItem(COMP_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COMP_KEY, JSON.stringify(competitions));
    } catch {}
  }, [competitions]);

  function loadCompetitions() {
    try {
      const raw = localStorage.getItem(COMP_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function createCompetition({ name, numQuestions }) {
    const pool = countryFlags.slice();
    const picks = [];
    let shuffled = shuffle(pool);
    while (picks.length < numQuestions) {
      if (shuffled.length === 0) shuffled = shuffle(pool);
      picks.push(shuffled.pop());
    }

    const questions = picks.map((picked, idx) => {
      const others = pool.filter(c => c.code !== picked.code);
      const distractors = shuffle(others).slice(0, 3).map(d => d.name);
      const options = shuffle([picked.name, ...distractors]);
      const correctIndex = options.indexOf(picked.name);
      return {
        id: `${Date.now()}_${idx}`,
        image: `https://flagcdn.com/w320/${picked.code}.png`,
        options,
        correctIndex
      };
    });

    const newComp = {
      id: Date.now().toString(),
      name,
      numQuestions,
      questions
    };

    setCompetitions(prev => {
      const updated = [...(prev || []), newComp];
      try {
        localStorage.setItem(COMP_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });

    return newComp;
  }

  function getCompetitionById(id) {
    const comps = competitions && competitions.length ? competitions : loadCompetitions();
    return comps.find(c => c.id === id) || null;
  }

  return (
    <CompetitionContext.Provider value={{ competitions, createCompetition, getCompetitionById, loadCompetitions }}>
      {children}
    </CompetitionContext.Provider>
  );
}