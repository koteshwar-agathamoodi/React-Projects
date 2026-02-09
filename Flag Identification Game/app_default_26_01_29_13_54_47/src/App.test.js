import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import { CompetitionProvider } from './contexts/CompetitionContext';

test('renders FlagID title', () => {
  render(
    <AuthProvider>
      <CompetitionProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CompetitionProvider>
    </AuthProvider>
  );
  const linkElement = screen.getByText(/FlagID/i);
  expect(linkElement).toBeInTheDocument();
});
