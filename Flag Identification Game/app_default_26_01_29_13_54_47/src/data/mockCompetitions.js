const mockCompetitions = [
  {
    id: 'comp_world_1',
    name: 'World Flags Beginner',
    numQuestions: 3,
    questions: [
      {
        id: 'q1',
        image: 'https://flagcdn.com/w320/us.png',
        options: ['United States', 'Canada', 'United Kingdom', 'Australia'],
        correctIndex: 0
      },
      {
        id: 'q2',
        image: 'https://flagcdn.com/w320/de.png',
        options: ['Belgium', 'Germany', 'Austria', 'Netherlands'],
        correctIndex: 1
      },
      {
        id: 'q3',
        image: 'https://flagcdn.com/w320/jp.png',
        options: ['China', 'Japan', 'South Korea', 'Vietnam'],
        correctIndex: 1
      }
    ]
  },
  {
    id: 'comp_eu_1',
    name: 'European Flags',
    numQuestions: 3,
    questions: [
      {
        id: 'q1',
        image: 'https://flagcdn.com/w320/fr.png',
        options: ['Italy', 'France', 'Netherlands', 'Russia'],
        correctIndex: 1
      },
      {
        id: 'q2',
        image: 'https://flagcdn.com/w320/gb.png',
        options: ['United Kingdom', 'United States', 'Australia', 'New Zealand'],
        correctIndex: 0
      },
      {
        id: 'q3',
        image: 'https://flagcdn.com/w320/ca.png',
        options: ['Canada', 'Denmark', 'Sweden', 'Norway'],
        correctIndex: 0
      }
    ]
  }
];

export default mockCompetitions;
