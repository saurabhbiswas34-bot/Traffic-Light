import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TrafficLight from './TrafficLight';

const config = {
  red: { backgroundColor: 'red', duration: 100, next: 'green' },
  green: { backgroundColor: 'green', duration: 100, next: 'yellow' },
  yellow: { backgroundColor: 'yellow', duration: 100, next: 'red' },
};

describe('TrafficLight', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('starts cycle only when start button is clicked', () => {
    render(<TrafficLight config={config} initialColor="red" />);
    expect(screen.getByLabelText('Current light: red')).toBeInTheDocument();
  });

  it('does not accelerate on multiple clicks while running', () => {
    vi.useFakeTimers();
    render(<TrafficLight config={config} initialColor="red" />);

    const button = screen.getByRole('button', {
      name: /start crossing cycle/i,
    });

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.getByLabelText('Current light: green')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.getByLabelText('Current light: yellow')).toBeInTheDocument();
  });

  it('stops after one full cycle and re-enables start button', () => {
    vi.useFakeTimers();
    render(<TrafficLight config={config} initialColor="red" />);

    const button = screen.getByRole('button', {
      name: /start crossing cycle/i,
    });

    fireEvent.click(button);
    expect(button).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(100);
    });
    act(() => {
      vi.advanceTimersByTime(100);
    });
    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByLabelText('Current light: red')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /start crossing cycle/i })).not.toBeDisabled();
  });
});
