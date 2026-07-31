const teamColors = ["blue", "coral", "yellow", "green"];

function TeamCard({ team, index, compact = false }) {
  return (
    <article className={`team-card team-card--${teamColors[index]} ${compact ? "team-card--compact" : ""}`}>
      <span className="team-card__dot" />
      <div>
        <p className="team-card__name">{team.name}</p>
        <p className="team-card__score">
          {team.score} <span>{team.score === 1 ? "ponto" : "pontos"}</span>
        </p>
      </div>
    </article>
  );
}

export default TeamCard;
