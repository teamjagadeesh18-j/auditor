import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import './Reveal.css';

const MAX_DELAY_SECONDS = 0.6;

export function Reveal({
  children,
  delay = 0,
  as: Component = 'div',
  className = '',
  ...rest
}) {
  const { ref, isVisible } = useInView({
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  });
  const [animDone, setAnimDone] = useState(false);

  // Normalize delay in seconds and cap at 0.6s so long lists stay snappy
  const rawSeconds = delay > 2 ? delay / 1000 : delay;
  const clampedDelay = Math.min(Math.max(rawSeconds, 0), MAX_DELAY_SECONDS);

  const stateClass = isVisible ? 'reveal--visible' : 'reveal--hidden';
  const doneClass = isVisible && animDone ? 'reveal--done' : '';

  return (
    <Component
      ref={ref}
      className={`reveal ${stateClass} ${doneClass} ${className}`.trim()}
      style={
        clampedDelay > 0 && !animDone
          ? { transitionDelay: `${clampedDelay.toFixed(2)}s` }
          : undefined
      }
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && isVisible) {
          setAnimDone(true);
        }
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
