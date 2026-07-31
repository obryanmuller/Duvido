import { useState } from "react";

const emptyForm = { categoria: "", titulo: "", respostas: [""] };

function Admin({ challenges, onAddChallenge, onBack }) {
  const [form, setForm] = useState(emptyForm);
  const [saved, setSaved] = useState(false);

  const updateAnswer = (index, value) => {
    setForm((current) => ({
      ...current,
      respostas: current.respostas.map((answer, answerIndex) =>
        answerIndex === index ? value : answer,
      ),
    }));
  };

  const addAnswerField = () => {
    setForm((current) => ({ ...current, respostas: [...current.respostas, ""] }));
  };

  const removeAnswerField = (index) => {
    setForm((current) => ({
      ...current,
      respostas: current.respostas.filter((_, answerIndex) => answerIndex !== index),
    }));
  };

  const submit = (event) => {
    event.preventDefault();
    const answers = form.respostas.map((answer) => answer.trim()).filter(Boolean);
    const challenge = {
      categoria: form.categoria.trim(),
      titulo: form.titulo.trim(),
    };
    if (answers.length > 0) challenge.respostas = answers;
    onAddChallenge(challenge);
    setForm(emptyForm);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="admin page">
      <button className="back-button" type="button" onClick={onBack}>← Voltar ao início</button>
      <div className="admin__layout">
        <section className="admin__intro">
          <span className="eyebrow">Painel criativo</span>
          <h1>Gerenciar desafios</h1>
          <p>Crie novas ideias para deixar cada partida imprevisível.</p>
          <div className="stat-card">
            <strong>{challenges.length}</strong>
            <span>desafios disponíveis nesta sessão</span>
          </div>
          <p className="memory-note">Os novos desafios ficam salvos somente enquanto esta página estiver aberta.</p>
        </section>

        <section className="admin-form panel">
          <h2>Novo desafio</h2>
          <form onSubmit={submit}>
            <label>
              Categoria
              <input
                value={form.categoria}
                onChange={(event) => setForm({ ...form, categoria: event.target.value })}
                placeholder="Ex.: Geografia"
                required
              />
            </label>
            <label>
              Título
              <input
                value={form.titulo}
                onChange={(event) => setForm({ ...form, titulo: event.target.value })}
                placeholder="Ex.: Países que começam com B"
                required
              />
            </label>
            <fieldset className="answers-fieldset">
              <legend>Lista de respostas <span className="optional-label">opcional</span></legend>
              <p className="field-hint">
                Deixe em branco para o grupo decidir junto se cada resposta valeu.
              </p>
              <div className="answer-list">
                {form.respostas.map((answer, index) => (
                  <div className="answer-input" key={index}>
                    <span>{index + 1}</span>
                    <input
                      value={answer}
                      onChange={(event) => updateAnswer(index, event.target.value)}
                      placeholder="Digite uma resposta"
                    />
                    {form.respostas.length > 1 && (
                      <button type="button" onClick={() => removeAnswerField(index)} aria-label={`Remover resposta ${index + 1}`}>×</button>
                    )}
                  </div>
                ))}
              </div>
              <button className="add-answer-button" type="button" onClick={addAnswerField}>
                + Adicionar resposta
              </button>
            </fieldset>
            <button className="button button--primary button--full" type="submit">
              Salvar desafio
            </button>
            {saved && <p className="success-message" role="status">Desafio adicionado com sucesso!</p>}
          </form>
        </section>
      </div>
    </div>
  );
}

export default Admin;
