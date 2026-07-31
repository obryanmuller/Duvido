import { useCallback, useRef, useState } from "react";
import ScoreBoard from "../components/ScoreBoard";
import ChallengeCard from "../components/ChallengeCard";
import Timer from "../components/Timer";
import Modal from "../components/Modal";

function Game({ teams, setTeams, challenges, selectedCategories, onExit }) {
  const [challenge, setChallenge] = useState(null);
  const [roundActive, setRoundActive] = useState(false);
  const [roundFinished, setRoundFinished] = useState(false);
  const previousChallengeId = useRef(null);

  const drawChallenge = () => {
    const allowedChallenges = challenges.filter((item) =>
      selectedCategories.includes(item.categoria),
    );
    const options =
      allowedChallenges.length > 1
        ? allowedChallenges.filter((item) => item.id !== previousChallengeId.current)
        : allowedChallenges;
    const drawn = options[Math.floor(Math.random() * options.length)];
    previousChallengeId.current = drawn.id;
    setChallenge(drawn);
    setRoundFinished(false);
  };

  const finishRound = useCallback(() => {
    setRoundActive(false);
    setRoundFinished(true);
  }, []);

  const awardPoint = (teamId) => {
    setTeams((current) =>
      current.map((team) =>
        team.id === teamId ? { ...team, score: team.score + 1 } : team,
      ),
    );
    setRoundFinished(false);
    setChallenge(null);
  };

  return (
    <div className="game page">
      <div className="game__topline">
        <button className="back-button" type="button" onClick={onExit}>← Sair da partida</button>
        <span className="round-pill">
          {selectedCategories.length} {selectedCategories.length === 1 ? "categoria" : "categorias"}
        </span>
      </div>
      <ScoreBoard teams={teams} />

      <section className="game-board">
        <ChallengeCard challenge={challenge} />
        <div className="game-board__actions">
          {!challenge ? (
            <button className="button button--primary button--large" type="button" onClick={drawChallenge}>
              ✦ Sortear desafio
            </button>
          ) : (
            <>
              <button className="button button--primary button--large" type="button" onClick={() => setRoundActive(true)}>
                Iniciar rodada <span>→</span>
              </button>
              <button className="button button--ghost" type="button" onClick={drawChallenge}>
                Sortear outro
              </button>
            </>
          )}
        </div>
      </section>

      <Modal isOpen={roundActive} title={challenge?.titulo}>
        <p className="modal__category">{challenge?.categoria}</p>
        <Timer onFinish={finishRound} onEnd={finishRound} />
      </Modal>

      <Modal isOpen={roundFinished} title="Tempo encerrado!">
        <p>Quem venceu esta rodada?</p>
        <div className="winner-list">
          {teams.map((team, index) => (
            <button
              className={`winner-button winner-button--${index + 1}`}
              type="button"
              key={team.id}
              onClick={() => awardPoint(team.id)}
            >
              <span>+1</span> {team.name} ganhou
            </button>
          ))}
        </div>
        <button className="button button--ghost" type="button" onClick={() => {
          setRoundFinished(false);
          setChallenge(null);
        }}>
          Ninguém pontuou
        </button>
      </Modal>
    </div>
  );
}

export default Game;
