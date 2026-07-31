function AnswerCounter({ count, target, onIncrement, onDecrement, compact = false }) {
  const hasTarget = Number.isFinite(target);
  const reached = hasTarget && count >= target;

  return (
    <div className={`answer-counter ${compact ? "answer-counter--compact" : ""}`}>
      <p>Respostas aceitas</p>
      <div className="answer-counter__controls">
        <button type="button" onClick={onDecrement} disabled={count === 0} aria-label="Remover uma resposta">
          −
        </button>
        <strong className={reached ? "target-reached" : ""}>{count}</strong>
        <button type="button" onClick={onIncrement} aria-label="Adicionar uma resposta">
          +
        </button>
      </div>
      {hasTarget && (
        <span>
          Meta: <b>{target}</b> {reached && "• atingida!"}
        </span>
      )}
    </div>
  );
}

export default AnswerCounter;
