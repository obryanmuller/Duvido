import { useCallback, useState } from "react";
import ScoreBoard from "../components/ScoreBoard";
import ChallengeCard from "../components/ChallengeCard";
import AnswerCounter from "../components/AnswerCounter";
import Timer from "../components/Timer";
import Modal from "../components/Modal";

function Game({
  teams,
  setTeams,
  challenges,
  selectedCategories,
  selectedDifficulties,
  targetScore,
  roundDuration,
  usedChallengeIds,
  setUsedChallengeIds,
  onExit,
}) {
  const [challenge, setChallenge] = useState(null);
  const [roundReady, setRoundReady] = useState(false);
  const [roundActive, setRoundActive] = useState(false);
  const [roundFinished, setRoundFinished] = useState(false);
  const [answerCount, setAnswerCount] = useState(0);
  const [champion, setChampion] = useState(null);

  const allowedChallenges = challenges.filter((item) =>
    selectedCategories.includes(item.categoria) &&
    selectedDifficulties.includes(item.dificuldade),
  );
  const usedInSelection = usedChallengeIds.filter((id) =>
    allowedChallenges.some((item) => item.id === id),
  ).length;

  const drawChallenge = () => {
    let available = allowedChallenges.filter(
      (item) => !usedChallengeIds.includes(item.id),
    );
    const deckWasReset = available.length === 0;

    if (deckWasReset) available = allowedChallenges;

    const drawn = available[Math.floor(Math.random() * available.length)];
    setUsedChallengeIds((current) =>
      deckWasReset
        ? [drawn.id]
        : [
            ...current.filter((id) =>
              allowedChallenges.some((item) => item.id === id),
            ),
            drawn.id,
          ],
    );
    setChallenge(drawn);
    setAnswerCount(0);
    setRoundFinished(false);
  };

  const finishRound = useCallback(() => {
    setRoundActive(false);
    setRoundFinished(true);
  }, []);

  const prepareNextRound = () => {
    setRoundFinished(false);
    setChallenge(null);
    setAnswerCount(0);
  };

  const awardPoint = (teamId) => {
    const scoringTeam = teams.find((team) => team.id === teamId);
    const newScore = scoringTeam.score + 1;

    setTeams((current) =>
      current.map((team) =>
        team.id === teamId ? { ...team, score: newScore } : team,
      ),
    );
    setRoundFinished(false);

    if (newScore >= targetScore) {
      setChampion({ ...scoringTeam, score: newScore });
      return;
    }
    prepareNextRound();
  };

  const restartGame = () => {
    setTeams((current) => current.map((team) => ({ ...team, score: 0 })));
    setUsedChallengeIds([]);
    setChampion(null);
    setChallenge(null);
    setRoundFinished(false);
    setAnswerCount(0);
  };

  return (
    <div className="game page">
      <div className="game__topline">
        <button className="back-button" type="button" onClick={onExit}>
          ← Sair da partida
        </button>
        <div className="game-status">
          <span className="round-pill">Meta: {targetScore} pontos</span>
          <span className="deck-progress">
            {usedInSelection}/{allowedChallenges.length} desafios usados
          </span>
        </div>
      </div>

      <ScoreBoard teams={teams} />

      <section className="game-board">
        <ChallengeCard challenge={challenge} />
        <div className="game-board__actions">
          {!challenge ? (
            <button
              className="button button--primary button--large"
              type="button"
              onClick={drawChallenge}
            >
              ✦ Sortear desafio
            </button>
          ) : (
            <>
              <button
                className="button button--primary button--large"
                type="button"
                onClick={() => setRoundReady(true)}
              >
                Iniciar rodada <span>→</span>
              </button>
              <button
                className="button button--board-skip"
                type="button"
                onClick={drawChallenge}
              >
                Pular tema
              </button>
            </>
          )}
        </div>
      </section>

      <Modal isOpen={roundReady} title="Todos prontos?">
        <p className="modal__category">{challenge?.categoria}</p>
        <h3 className="ready-challenge">{challenge?.titulo}</h3>
        <p>Escolham quem vai responder e preparem o cronômetro.</p>
        <button
          className="button button--primary button--large button--full"
          type="button"
          onClick={() => {
            setRoundReady(false);
            setRoundActive(true);
          }}
        >
          Começar {roundDuration} segundos
        </button>
      </Modal>

      <Modal isOpen={roundActive} title={challenge?.titulo}>
        <p className="modal__category">{challenge?.categoria}</p>
        <Timer
          duration={roundDuration}
          onFinish={finishRound}
          onEnd={finishRound}
        />
        <AnswerCounter
          count={answerCount}
          onIncrement={() => setAnswerCount((current) => current + 1)}
          onDecrement={() =>
            setAnswerCount((current) => Math.max(0, current - 1))
          }
        />
      </Modal>

      <Modal isOpen={roundFinished} title="Tempo encerrado!">
        <p>Conversem sobre as respostas e decidam quem leva o ponto.</p>
        <AnswerCounter
          count={answerCount}
          compact
          onIncrement={() => setAnswerCount((current) => current + 1)}
          onDecrement={() =>
            setAnswerCount((current) => Math.max(0, current - 1))
          }
        />
        <div className="winner-list">
          {teams.map((team, index) => (
            <button
              className={`winner-button winner-button--${index + 1}`}
              type="button"
              key={team.id}
              onClick={() => awardPoint(team.id)}
            >
              <span>+1</span> Dar ponto para {team.name}
            </button>
          ))}
        </div>
        <button
          className="button button--ghost"
          type="button"
          onClick={prepareNextRound}
        >
          Ninguém pontuou
        </button>
      </Modal>

      <Modal isOpen={Boolean(champion)} title={`${champion?.name} venceu!`}>
        <div className="champion">
          <span className="champion__trophy">🏆</span>
          <p>
            Campeã com <strong>{champion?.score} pontos</strong>
          </p>
          <div className="champion__actions">
            <button
              className="button button--primary button--large"
              type="button"
              onClick={restartGame}
            >
              Jogar revanche
            </button>
            <button className="button button--ghost" type="button" onClick={onExit}>
              Encerrar partida
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Game;
