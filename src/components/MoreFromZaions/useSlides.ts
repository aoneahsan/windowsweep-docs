import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type RefObject,
} from 'react';

const SLIDE_MS = 10_000;
const REDUCED = '(prefers-reduced-motion: reduce)';

function watchMotion(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
const motionOk = (): boolean => !window.matchMedia(REDUCED).matches;
const neverOnServer = (): boolean => false;

interface Slides {
  /** False until the page runs, and under reduced motion: then nothing moves, so nothing needs pausing. */
  readonly canPlay: boolean;
  readonly paused: boolean;
  readonly toggle: () => void;
  readonly move: (direction: 1 | -1) => void;
  readonly holdProps: {
    readonly onMouseEnter: () => void;
    readonly onMouseLeave: () => void;
    readonly onFocus: () => void;
    readonly onBlur: (event: FocusEvent<HTMLElement>) => void;
  };
}

/**
 * Moves a scrolling row one screenful at a time, every ten seconds, and back to the start from its
 * end. Resting on the section, focusing in it or pressing pause holds it.
 */
export function useSlides(rowRef: RefObject<HTMLUListElement | null>): Slides {
  const canPlay = useSyncExternalStore(watchMotion, motionOk, neverOnServer);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const move = useCallback(
    (direction: 1 | -1) => {
      const row = rowRef.current;
      if (row === null) return;
      const end = row.scrollWidth - row.clientWidth;
      let next = row.scrollLeft + direction * row.clientWidth;
      if (direction === 1 && row.scrollLeft >= end - 2) next = 0;
      if (direction === -1 && row.scrollLeft <= 2) next = end;
      row.scrollTo({
        left: Math.min(Math.max(next, 0), end),
        behavior: motionOk() ? 'smooth' : 'instant',
      });
    },
    [rowRef]
  );

  const running = canPlay && !paused && !hovered && !focused;
  useEffect(() => {
    if (!running) return undefined;
    // polling-exception: animation — scrolls the product row; it asks for no data.
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') move(1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [running, move]);

  return {
    canPlay,
    paused,
    toggle: () => setPaused((was) => !was),
    move,
    holdProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocus: () => setFocused(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      },
    },
  };
}
