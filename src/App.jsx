import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Game from "./pages/Game";
import Admin from "./pages/Admin";
import initialChallenges from "./data/challenges.json";

function App() {
  const [page, setPage] = useState("home");
  const [challenges, setChallenges] = useState(initialChallenges);
  const [teams, setTeams] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const startGame = (teamNames, categories) => {
    setTeams(teamNames.map((name, index) => ({ id: index + 1, name, score: 0 })));
    setSelectedCategories(categories);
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

  return (
    <div className="app-shell">
      <Header
        compact={page !== "home"}
        onHome={() => setPage("home")}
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
            onExit={() => setPage("home")}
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
    </div>
  );
}

export default App;
