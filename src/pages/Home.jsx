import { useMemo, useState } from "react";

const defaultNames = ["Equipe Azul", "Equipe Vermelha", "Equipe Amarela", "Equipe Verde"];

function Home({ challenges, onStart, onAdmin }) {
  const [setupOpen, setSetupOpen] = useState(false);
  const [teamCount, setTeamCount] = useState(2);
  const [teamNames, setTeamNames] = useState(defaultNames);
  const categories = useMemo(
    () => [...new Set(challenges.map((challenge) => challenge.categoria))].sort(),
    [challenges],
  );
  const [selectedCategories, setSelectedCategories] = useState(() => [
    ...new Set(challenges.map((challenge) => challenge.categoria)),
  ]);

  const updateTeamName = (index, value) => {
    setTeamNames((current) =>
      current.map((name, nameIndex) => (nameIndex === index ? value : name)),
    );
  };

  const submit = (event) => {
    event.preventDefault();
    if (selectedCategories.length === 0) return;
    const names = teamNames.slice(0, teamCount).map((name, index) => name.trim() || defaultNames[index]);
    onStart(names, selectedCategories);
  };

  const toggleCategory = (category) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  };

  const allCategoriesSelected = selectedCategories.length === categories.length;

  const toggleAllCategories = () => {
    setSelectedCategories(allCategoriesSelected ? [] : categories);
  };

  return (
    <div className="home page">
      <div className="confetti confetti--one" />
      <div className="confetti confetti--two" />
      <div className="confetti confetti--three" />

      {!setupOpen ? (
        <section className="hero">
          <span className="hero__badge">O jogo que desafia a sua confiança</span>
          <h1>
            Você sabe.
            <br />
            Mas será que <em>sabe mesmo?</em>
          </h1>
          <p>
            Reúna a galera, faça suas apostas e prove quantas respostas consegue
            dar antes do tempo acabar.
          </p>
          <div className="hero__actions">
            <button className="button button--primary button--large" type="button" onClick={() => setSetupOpen(true)}>
              Nova partida <span>→</span>
            </button>
            <button className="button button--ghost button--large" type="button" onClick={onAdmin}>
              Gerenciar desafios
            </button>
          </div>
          <div className="how-it-works" aria-label="Como jogar">
            <span><b>1</b> Forme equipes</span>
            <span><b>2</b> Faça a aposta</span>
            <span><b>3</b> Vença o relógio</span>
          </div>
        </section>
      ) : (
        <section className="setup-panel panel">
          <button className="back-button" type="button" onClick={() => setSetupOpen(false)}>
            ← Voltar
          </button>
          <div className="section-heading section-heading--center">
            <span className="eyebrow">Preparem-se!</span>
            <h1>Monte suas equipes</h1>
            <p>Quem vai provar que sabe mais?</p>
          </div>
          <form onSubmit={submit}>
            <fieldset>
              <legend>Quantidade de equipes</legend>
              <div className="team-count">
                {[2, 3, 4].map((count) => (
                  <button
                    className={teamCount === count ? "selected" : ""}
                    type="button"
                    key={count}
                    onClick={() => setTeamCount(count)}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="team-inputs">
              {Array.from({ length: teamCount }, (_, index) => (
                <label key={index}>
                  Nome da equipe {index + 1}
                  <input
                    value={teamNames[index]}
                    onChange={(event) => updateTeamName(index, event.target.value)}
                    maxLength={24}
                    required
                  />
                </label>
              ))}
            </div>
            <fieldset className="category-selector">
              <div className="category-selector__heading">
                <legend>Categorias da partida</legend>
                <button type="button" onClick={toggleAllCategories}>
                  {allCategoriesSelected ? "Desmarcar todas" : "Selecionar todas"}
                </button>
              </div>
              <p>Escolha pelo menos uma. Só essas categorias entrarão no sorteio.</p>
              <div className="category-grid">
                {categories.map((category) => {
                  const selected = selectedCategories.includes(category);
                  return (
                    <button
                      className={selected ? "category-chip category-chip--selected" : "category-chip"}
                      type="button"
                      key={category}
                      onClick={() => toggleCategory(category)}
                      aria-pressed={selected}
                    >
                      <span>{selected ? "✓" : "+"}</span>
                      {category}
                    </button>
                  );
                })}
              </div>
              <strong className={`selection-count ${selectedCategories.length === 0 ? "selection-count--error" : ""}`}>
                {selectedCategories.length === 0
                  ? "Selecione ao menos uma categoria"
                  : `${selectedCategories.length} de ${categories.length} categorias selecionadas`}
              </strong>
            </fieldset>
            <button
              className="button button--primary button--large button--full"
              type="submit"
              disabled={selectedCategories.length === 0}
            >
              Começar o jogo <span>→</span>
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

export default Home;
