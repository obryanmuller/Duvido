import { useEffect, useState } from "react";

function Timer({ duration = 60, onFinish, onEnd }) {
  const [seconds, setSeconds] = useState(duration);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running || seconds <= 0) return undefined;

    const interval = window.setInterval(() => {
      setSeconds((current) => current - 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [running, seconds]);

  useEffect(() => {
    if (seconds === 0) {
      setRunning(false);
      onFinish();
    }
  }, [seconds, onFinish]);

  const restart = () => {
    setSeconds(duration);
    setRunning(true);
  };

  const progress = (seconds / duration) * 360;
  const urgent = seconds <= 10;

  return (
    <div className="timer">
      <div
        className={`timer__clock ${urgent ? "timer__clock--urgent" : ""}`}
        style={{ "--timer-progress": `${progress}deg` }}
        aria-live="polite"
      >
        <div className="timer__face">
          <strong>{seconds}</strong>
          <span>segundos</span>
        </div>
      </div>
      <div className="button-row">
        <button
          className="button button--secondary"
          type="button"
          onClick={() => setRunning((current) => !current)}
        >
          {running ? "Pausar" : "Continuar"}
        </button>
        <button className="button button--secondary" type="button" onClick={restart}>
          Reiniciar
        </button>
        <button className="button button--danger" type="button" onClick={onEnd}>
          Encerrar
        </button>
      </div>
    </div>
  );
}

export default Timer;
