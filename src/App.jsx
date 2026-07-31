import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Game from "./pages/Game";
import Admin from "./pages/Admin";
import initialChallenges from "./data/challenges.json";

const GAME_STORAGE_KEY = "duvido:active-game";

const loadSavedGame = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(GAME_STORAGE_KEY));
    const availableCategories = new Set(
      initialChallenges.map((challenge) => challenge.categoria),
    );
    const validSelectedCategories = saved?.selectedCategories?.filter((category) =>
      availableCategories.has(category),
    );
    if (
      Array.isArray(saved?.teams) &&
      saved.teams.length >= 2 &&
      Array.isArray(validSelectedCategories) &&
      validSelectedCategories.length > 0
    ) {
      return { ...saved, selectedCategories: validSelectedCategories };
    }
  } catch {
    localStorage.removeItem(GAME_STORAGE_KEY);
  }
  return null;
};

function App() {
  const [savedGame] = useState(loadSavedGame);
  const [page, setPage] = useState(savedGame ? "game" : "home");
  const [challenges, setChallenges] = useState(initialChallenges);
  const [teams, setTeams] = useState(savedGame?.teams ?? []);
  const [selectedCategories, setSelectedCategories] = useState(
    savedGame?.selectedCategories ?? [],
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
        targetScore,
        roundDuration,
        usedChallengeIds,
        updatedAt: new Date().toISOString(),
      }),
    );
  }, [teams, selectedCategories, targetScore, roundDuration, usedChallengeIds]);

  const startGame = (teamNames, categories, scoreTarget, timerDuration) => {
    setTeams(teamNames.map((name, index) => ({ id: index + 1, name, score: 0 })));
    setSelectedCategories(categories);
    setTargetScore(scoreTarget);
    setRoundDuration(timerDuration);
    setUsedChallengeIds([]);
    setPage("game");
  };

  const addChallenge = (challenge) => {
    setChallenges((current) => [
      ...current,
      {
        ...challenge,
        id: current.reduce((highest, item) => Math.max(highest, item.id), 0) + 1,
      },
    ]);
  };

  const exitGame = () => {
    localStorage.removeItem(GAME_STORAGE_KEY);
    setTeams([]);
    setSelectedCategories([]);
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
        onAdmin={() => setPage("admin")}
      />
      <main>
        {page === "home" && (
          <Home
            challenges={challenges}
            onStart={startGame}
            onAdmin={() => setPage("admin")}
          />
        )}
        {page === "game" && (
          <Game
            teams={teams}
            setTeams={setTeams}
            challenges={challenges}
            selectedCategories={selectedCategories}
            targetScore={targetScore}
            roundDuration={roundDuration}
            usedChallengeIds={usedChallengeIds}
            setUsedChallengeIds={setUsedChallengeIds}
            onExit={exitGame}
          />
        )}
        {page === "admin" && (
          <Admin
            challenges={challenges}
            onAddChallenge={addChallenge}
            onBack={() => setPage("home")}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
