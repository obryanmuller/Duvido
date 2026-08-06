function ChallengeCard({ challenge }) {
  if (!challenge) {
    return (
      <div className="challenge-card challenge-card--empty">
        <span className="challenge-card__icon">✦</span>
        <h2>Prontos para duvidar?</h2>
        <p>Sorteie um desafio para começar a próxima rodada.</p>
      </div>
    );
  }

  const difficultyClass = challenge.dificuldade
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return (
    <article className="challenge-card">
      <div className="challenge-card__tags">
        <span className="challenge-card__category">{challenge.categoria}</span>
        <span className={`difficulty-badge difficulty-badge--${difficultyClass}`}>
          {challenge.dificuldade}
        </span>
      </div>
      <p className="challenge-card__label">O desafio é...</p>
      <h2>{challenge.titulo}</h2>
      <p className="challenge-card__hint">
        As respostas ficam em segredo. Escolham quem será vendado!
      </p>
    </article>
  );
}

export default ChallengeCard;
