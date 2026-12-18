import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the landing page recipe CTA', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /explorar recetas/i })).toBeInTheDocument();
});
