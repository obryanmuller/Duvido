import TeamCard from "./TeamCard";

function ScoreBoard({ teams }) {
  return (
    <section className="scoreboard" aria-labelledby="scoreboard-title">
      <div className="section-heading">
        <span className="eyebrow">A disputa está valendo</span>
        <h2 id="scoreboard-title">Placar</h2>
      </div>
      <div className="scoreboard__grid">
        {teams.map((team, index) => (
          <TeamCard key={team.id} team={team} index={index} compact />
        ))}
      </div>
    </section>
  );
}

export default ScoreBoard;
