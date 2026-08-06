import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Game from "./pages/Game";
import initialChallenges from "./data/challenges.json";

const GAME_STORAGE_KEY = "duvido:active-game";
const DIFFICULTIES = ["Fácil", "Médio", "Difícil"];

const loadSavedGame = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(GAME_STORAGE_KEY));
    const availableCategories = new Set(
      initialChallenges.map((challenge) => challenge.categoria),
    );
    const validSelectedCategories = saved?.selectedCategories?.filter((category) =>
      availableCategories.has(category),
    );
    const validSelectedDifficulties = saved?.selectedDifficulties?.filter(
      (difficulty) => DIFFICULTIES.includes(difficulty),
    );
    if (
      Array.isArray(saved?.teams) &&
      saved.teams.length >= 2 &&
      Array.isArray(validSelectedCategories) &&
      validSelectedCategories.length > 0
    ) {
      return {
        ...saved,
        selectedCategories: validSelectedCategories,
        selectedDifficulties:
          validSelectedDifficulties?.length > 0
            ? validSelectedDifficulties
            : DIFFICULTIES,
      };
    }
  } catch {
    localStorage.removeItem(GAME_STORAGE_KEY);
  }
  return null;
};

function App() {
  const [savedGame] = useState(loadSavedGame);
  const [page, setPage] = useState(savedGame ? "game" : "home");
  const [teams, setTeams] = useState(savedGame?.teams ?? []);
  const [selectedCategories, setSelectedCategories] = useState(
    savedGame?.selectedCategories ?? [],
  );
  const [selectedDifficulties, setSelectedDifficulties] = useState(
    savedGame?.selectedDifficulties ?? DIFFICULTIES,
  );
  const [targetScore, setTargetScore] = useState(savedGame?.targetScore ?? 5);
  const [roundDuration, setRoundDuration] = useState(savedGame?.roundDuration ?? 60);
  const [usedChallengeIds, setUsedChallengeIds] = useState(
    savedGame?.usedChallengeIds ?? [],
  );

  useEffect(() => {
    if (teams.length < 2 || selectedCategories.length === 0) return;

    localStorage.setItem(
      GAME_STORAGE_KEY,
      JSON.stringify({
        teams,
        selectedCategories,
        selectedDifficulties,
        targetScore,
        roundDuration,
        usedChallengeIds,
        updatedAt: new Date().toISOString(),
      }),
    );
  }, [
    teams,
    selectedCategories,
    selectedDifficulties,
    targetScore,
    roundDuration,
    usedChallengeIds,
  ]);

  const startGame = (
    teamNames,
    categories,
    difficulties,
    scoreTarget,
    timerDuration,
  ) => {
    setTeams(teamNames.map((name, index) => ({ id: index + 1, name, score: 0 })));
    setSelectedCategories(categories);
    setSelectedDifficulties(difficulties);
    setTargetScore(scoreTarget);
    setRoundDuration(timerDuration);
    setUsedChallengeIds([]);
    setPage("game");
  };

  const exitGame = () => {
    localStorage.removeItem(GAME_STORAGE_KEY);
    setTeams([]);
    setSelectedCategories([]);
    setSelectedDifficulties(DIFFICULTIES);
    setUsedChallengeIds([]);
    setPage("home");
  };

  const goHome = () => {
    if (page === "game") {
      exitGame();
      return;
    }
    setPage("home");
  };

  return (
    <div className="app-shell">
      <Header
        compact={page !== "home"}
        onHome={goHome}
      />
      <main>
        {page === "home" && (
          <Home
            challenges={initialChallenges}
            onStart={startGame}
          />
        )}
        {page === "game" && (
          <Game
            teams={teams}
            setTeams={setTeams}
            challenges={initialChallenges}
            selectedCategories={selectedCategories}
            selectedDifficulties={selectedDifficulties}
            targetScore={targetScore}
            roundDuration={roundDuration}
            usedChallengeIds={usedChallengeIds}
            setUsedChallengeIds={setUsedChallengeIds}
            onExit={exitGame}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
