import { render, screen } from '@testing-library/react';
import App from './App';

/**
 * TODO: Describe this application test.
 */
test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
