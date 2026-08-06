import fs from "node:fs";

const filePath = new URL("../src/data/challenges.json", import.meta.url);
const challenges = JSON.parse(fs.readFileSync(filePath, "utf8"));

const easyCategories = new Map([
  ["Cotidiano", -2],
  ["Criatividade", -2],
  ["Objetos", -2],
  ["Situações", -2],
  ["Pessoas", -2],
  ["Comportamento", -2],
  ["Casa", -2],
  ["Humor", -2],
  ["Festa", -2],
  ["Infância", -2],
  ["Desafio", -2],
  ["Comidas", -1],
  ["Animais", -1],
  ["Internet", -1],
  ["Marcas", -1],
  ["Profissões", -1],
  ["Viagens", -1],
  ["Viagem", -1],
  ["Bebidas", -1],
  ["Música", -1],
  ["Filmes", -1],
  ["Diversos", -1],
]);

const hardCategories = new Map([
  ["Ciência", 2],
  ["Mitologia", 2],
  ["Livros", 2],
  ["História", 1],
  ["Geografia", 1],
  ["Tecnologia", 1],
  ["Futebol", 1],
  ["Games Online", 1],
  ["Animes", 1],
  ["Cultura Pop", 1],
  ["Datas Comemorativas", 1],
  ["Dinheiro", 1],
  ["Esportes", 1],
  ["Automóveis", 1],
]);

const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const rankChallenge = ({ categoria, titulo }) => {
  let score = easyCategories.get(categoria) ?? hardCategories.get(categoria) ?? 0;
  const normalizedTitle = normalize(titulo);

  if (
    /^(coisas|motivos|objetos|situacoes|desculpas|habitos|qualidades)\b/.test(
      normalizedTitle,
    )
  ) {
    score -= 1;
  }

  if (
    /que voce|que fazem|que deixam|que podem|encontrad|para (uma|um|viajar)|tipos de|nomes de/.test(
      normalizedTitle,
    )
  ) {
    score -= 1;
  }

  if (
    /capitais|elementos quimicos|protocolos|distribuicoes linux|impostos|bolsas de valores|imperadores|dinastias|eventos da|datas historicas|cientistas|ossos do|escalas de|civilizacoes/.test(
      normalizedTitle,
    )
  ) {
    score += 2;
  }

  if (
    /comecam|terminam|rimam|apenas [0-9]|sem a letra|com a letra|anos [0-9]|seculo|campeo|artilheiros|vencedor|sediaram|obrigatorios/.test(
      normalizedTitle,
    )
  ) {
    score += 1;
  }

  if (
    /game of thrones|star wars|counter-strike|valorant|overwatch|minecraft|demon slayer|bleach|percy jackson|chapolin|nickelodeon|marvel|dc\b/.test(
      normalizedTitle,
    )
  ) {
    score += 1;
  }

  if (score <= -2) return "Fácil";
  if (score >= 2) return "Difícil";
  return "Médio";
};

const ranked = challenges.map((challenge) => {
  const { respostas, ...fields } = challenge;
  return {
    ...fields,
    dificuldade: rankChallenge(challenge),
    ...(respostas ? { respostas } : {}),
  };
});

const serializeValue = (value) => {
  if (Array.isArray(value)) {
    return `[${value.map((item) => JSON.stringify(item)).join(", ")}]`;
  }
  return JSON.stringify(value);
};

const serialized = ranked
  .map((challenge) => {
    const entries = Object.entries(challenge);
    const fields = entries.map(
      ([key, value], index) =>
        `    ${JSON.stringify(key)}: ${serializeValue(value)}${
          index < entries.length - 1 ? "," : ""
        }`,
    );
    return `  {\n${fields.join("\n")}\n  }`;
  })
  .join(",\n");

fs.writeFileSync(filePath, `[\n${serialized}\n]\n`);

const totals = ranked.reduce((groups, challenge) => {
  groups[challenge.dificuldade] = (groups[challenge.dificuldade] ?? 0) + 1;
  return groups;
}, {});
for (const difficulty of ["Fácil", "Médio", "Difícil"]) {
  console.log(`${difficulty}: ${totals[difficulty] ?? 0}`);
}
