import { useEffect, useRef, useState } from 'react';

export default function TrafficLight({
  initialColor = 'red',
  config,
}) {
  const colors = Object.keys(config);
  const [currentColor, setCurrentColor] = useState(initialColor);
  const [isRunning, setIsRunning] = useState(false);
  const stepsLeftRef = useRef(0);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const { duration, next } = config[currentColor];

    const timerId = setTimeout(() => {
      setCurrentColor(next);
      stepsLeftRef.current -= 1;
      if (stepsLeftRef.current <= 0) {
        setIsRunning(false);
      }
    }, duration);

    return () => {
      clearTimeout(timerId);
    };
  }, [config, currentColor, isRunning]);

  return (
    <section className="traffic-light-section">
      <button
        type="button"
        className="traffic-light-button"
        onClick={() => {
          if (isRunning) return;
          stepsLeftRef.current = colors.length;
          setIsRunning(true);
        }}
        disabled={isRunning}>
        {isRunning ? 'Cycle running...' : 'Start crossing cycle'}
      </button>

      <div
        aria-live="polite"
        aria-label={`Current light: ${currentColor}`}
        className="traffic-light-container traffic-light-container--vertical">
        {colors.map((color) => (
          <div
            key={color}
            aria-hidden={true}
            className="traffic-light"
            style={{ backgroundColor: color === currentColor ? config[color].backgroundColor : undefined }}
          />
        ))}
      </div>
    </section>
  );
}
