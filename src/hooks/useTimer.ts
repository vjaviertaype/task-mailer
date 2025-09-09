import { useEffect, useState } from 'react';

interface useTimerArgs {
  initialSeconds?: number;
  OnFinished?: () => void;
}

function useTimer({ initialSeconds = 60, OnFinished }: useTimerArgs) {
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;

    if (seconds > 0) {
      const timerId = setTimeout(() => setSeconds((prev) => prev - 1), 1000);
      return () => clearTimeout(timerId);
    }

    setIsRunning(false);
    if (OnFinished) {
      OnFinished();
    }
  }, [isRunning, seconds]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const restart = () => {
    setIsRunning(false);
    setSeconds(initialSeconds);
  };

  return {
    seconds,
    isRunning,
    start,
    stop,
    restart,
  };
}

export default useTimer;
