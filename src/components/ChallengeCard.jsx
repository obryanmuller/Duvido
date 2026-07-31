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

  return (
    <article className="challenge-card">
      <span className="challenge-card__category">{challenge.categoria}</span>
      <p className="challenge-card__label">O desafio é...</p>
      <h2>{challenge.titulo}</h2>
      <p className="challenge-card__hint">
        As respostas ficam em segredo. Escolham quem será vendado!
      </p>
    </article>
  );
}

export default ChallengeCard;
