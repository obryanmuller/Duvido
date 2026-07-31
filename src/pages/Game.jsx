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
  targetScore,
  roundDuration,
  usedChallengeIds,
  setUsedChallengeIds,
  onExit,
}) {
  const [challenge, setChallenge] = useState(null);
  const [roundStarterIndex, setRoundStarterIndex] = useState(0);
  const [bidTurnIndex, setBidTurnIndex] = useState(0);
  const [currentBid, setCurrentBid] = useState(0);
  const [bidDraft, setBidDraft] = useState(1);
  const [lastBidderId, setLastBidderId] = useState(null);
  const [performerId, setPerformerId] = useState(null);
  const [doubterId, setDoubterId] = useState(null);
  const [roundReady, setRoundReady] = useState(false);
  const [roundActive, setRoundActive] = useState(false);
  const [roundFinished, setRoundFinished] = useState(false);
  const [answerCount, setAnswerCount] = useState(0);
  const [champion, setChampion] = useState(null);

  const activeTeam = teams[bidTurnIndex];
  const performer = teams.find((team) => team.id === performerId);
  const doubter = teams.find((team) => team.id === doubterId);
  const usedInSelection = usedChallengeIds.filter((id) =>
    challenges.some(
      (item) => item.id === id && selectedCategories.includes(item.categoria),
    ),
  ).length;
  const totalInSelection = challenges.filter((item) =>
    selectedCategories.includes(item.categoria),
  ).length;

  const resetBidding = (starterIndex = roundStarterIndex) => {
    setBidTurnIndex(starterIndex);
    setCurrentBid(0);
    setBidDraft(1);
    setLastBidderId(null);
    setPerformerId(null);
    setDoubterId(null);
    setAnswerCount(0);
  };

  const drawChallenge = () => {
    const allowed = challenges.filter((item) =>
      selectedCategories.includes(item.categoria),
    );
    let available = allowed.filter((item) => !usedChallengeIds.includes(item.id));
    const deckWasReset = available.length === 0;

    if (deckWasReset) {
      available = allowed;
    }

    const drawn = available[Math.floor(Math.random() * available.length)];
    setUsedChallengeIds((current) =>
      deckWasReset
        ? [drawn.id]
        : [...current.filter((id) => allowed.some((item) => item.id === id)), drawn.id],
    );
    setChallenge(drawn);
    resetBidding();
  };

  const placeBid = () => {
    setCurrentBid(bidDraft);
    setLastBidderId(activeTeam.id);
    setBidTurnIndex((current) => (current + 1) % teams.length);
    setBidDraft(bidDraft + 1);
  };

  const callDoubt = () => {
    setPerformerId(lastBidderId);
    setDoubterId(activeTeam.id);
    setRoundReady(true);
  };

  const finishRound = useCallback(() => {
    setRoundActive(false);
    setRoundFinished(true);
  }, []);

  const prepareNextRound = () => {
    const nextStarter = (roundStarterIndex + 1) % teams.length;
    setRoundStarterIndex(nextStarter);
    resetBidding(nextStarter);
    setRoundFinished(false);
    setChallenge(null);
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
    setRoundStarterIndex(0);
    resetBidding(0);
  };

  return (
    <div className="game page">
      <div className="game__topline">
        <button className="back-button" type="button" onClick={onExit}>← Sair da partida</button>
        <div className="game-status">
          <span className="round-pill">Meta: {targetScore} pontos</span>
          <span className="deck-progress">{usedInSelection}/{totalInSelection} desafios usados</span>
        </div>
      </div>
      <ScoreBoard teams={teams} />

      <section className="game-board">
        <ChallengeCard challenge={challenge} />

        {!challenge ? (
          <div className="game-board__actions">
            <button className="button button--primary button--large" type="button" onClick={drawChallenge}>
              ✦ Sortear desafio
            </button>
          </div>
        ) : (
          <section className="bidding-card">
            <div className="bidding-card__status">
              <span>Vez de</span>
              <strong>{activeTeam.name}</strong>
              {currentBid > 0 && (
                <p>
                  <b>{teams.find((team) => team.id === lastBidderId)?.name}</b> apostou
                  {" "}<strong>{currentBid}</strong> respostas
                </p>
              )}
            </div>

            <div className="bid-controls">
              <button
                type="button"
                onClick={() => setBidDraft((current) => Math.max(currentBid + 1, current - 1))}
                disabled={bidDraft <= currentBid + 1}
                aria-label="Diminuir aposta"
              >
                −
              </button>
              <div>
                <strong>{bidDraft}</strong>
                <span>respostas</span>
              </div>
              <button type="button" onClick={() => setBidDraft((current) => current + 1)} aria-label="Aumentar aposta">
                +
              </button>
            </div>

            <div className="bidding-card__actions">
              <button className="button button--primary" type="button" onClick={placeBid}>
                Apostar {bidDraft}
              </button>
              {currentBid === 0 && (
                <button className="button button--skip" type="button" onClick={drawChallenge}>
                  Pular tema
                </button>
              )}
              {currentBid > 0 && (
                <button className="button button--doubt" type="button" onClick={callDoubt}>
                  Duvido!
                </button>
              )}
            </div>
          </section>
        )}
      </section>

      <Modal isOpen={roundReady} title={`${performer?.name} foi desafiada!`}>
        <p>
          <strong>{doubter?.name}</strong> duvidou da aposta de{" "}
          <strong>{currentBid} respostas</strong>.
        </p>
        <div className="face-off">
          <span>{performer?.name}</span>
          <b>VS</b>
          <span>{doubter?.name}</span>
        </div>
        <button
          className="button button--primary button--large button--full"
          type="button"
          onClick={() => {
            setRoundReady(false);
            setRoundActive(true);
          }}
        >
          Iniciar {roundDuration} segundos
        </button>
      </Modal>

      <Modal isOpen={roundActive} title={challenge?.titulo}>
        <p className="modal__category">{challenge?.categoria} • Meta de {currentBid}</p>
        <Timer duration={roundDuration} onFinish={finishRound} onEnd={finishRound} />
        <AnswerCounter
          count={answerCount}
          target={currentBid}
          onIncrement={() => setAnswerCount((current) => current + 1)}
          onDecrement={() => setAnswerCount((current) => Math.max(0, current - 1))}
        />
      </Modal>

      <Modal isOpen={roundFinished} title="Hora do veredito!">
        <p>Conversem sobre as respostas e decidam se a aposta valeu.</p>
        <AnswerCounter
          count={answerCount}
          target={currentBid}
          compact
          onIncrement={() => setAnswerCount((current) => current + 1)}
          onDecrement={() => setAnswerCount((current) => Math.max(0, current - 1))}
        />
        <div className="verdict-list">
          <button className="winner-button winner-button--success" type="button" onClick={() => awardPoint(performerId)}>
            <span>✓</span>
            <b>Aposta cumprida</b>
            <small>+1 para {performer?.name}</small>
          </button>
          <button className="winner-button winner-button--fail" type="button" onClick={() => awardPoint(doubterId)}>
            <span>!</span>
            <b>Não conseguiu</b>
            <small>+1 para {doubter?.name}</small>
          </button>
        </div>
      </Modal>

      <Modal isOpen={Boolean(champion)} title={`${champion?.name} venceu!`}>
        <div className="champion">
          <span className="champion__trophy">🏆</span>
          <p>Campeã com <strong>{champion?.score} pontos</strong></p>
          <div className="champion__actions">
            <button className="button button--primary button--large" type="button" onClick={restartGame}>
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
