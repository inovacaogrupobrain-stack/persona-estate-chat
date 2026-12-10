import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

// Carrega os mesmos módulos usados pelo app, inclusive imports ?raw e assets.
// Não simula nem certifica respostas de um LLM; não usa credenciais ou rede externa.
const root = fileURLToPath(new URL("../", import.meta.url));
const vite = await createServer({
  root,
  configFile: false,
  resolve: { alias: { "@": `${root}src` } },
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  logLevel: "error",
});

const CONTEXT = "fortaleza-mm-joaocordeiro";

try {
  const { PERSONAS, CONTEXT_LABELS, CONTEXT_ORDER, getPersona } =
    await vite.ssrLoadModule("/src/lib/personas.ts");
  const { getSystemPrompt } = await vite.ssrLoadModule("/src/lib/personas.server.ts");

  const mm = PERSONAS.filter((p) => p.context === CONTEXT);
  assert.equal(mm.length, 3);
  assert.equal(new Set(PERSONAS.map((p) => p.id)).size, PERSONAS.length);
  assert.equal(CONTEXT_ORDER.filter((value) => value === CONTEXT).length, 1);
  assert.equal(CONTEXT_LABELS[CONTEXT], "Fortaleza — Mota Machado (vertical, R. João Cordeiro)");
  // Contextos vizinhos preservados e separados.
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-bld").length, 7);
  assert.equal(PERSONAS.filter((p) => p.context === "aquiraz").length, 4);
  assert.equal(PERSONAS.filter((p) => p.context === "salvador-centro").length, 4);

  for (const persona of PERSONAS) {
    assert.ok(getSystemPrompt(persona.id).length > 100, persona.id);
    assert.equal(getPersona(persona.id), persona);
  }

  const contracts = [
    [
      "fortalezamm_cassiano_rolim",
      "MÉDIO",
      45,
      [
        "Nota 5",
        "Nota 3",
        "Nota 4",
        "R$ 1 milhão",
        "R$ 1.940.000",
        "R$ 1.843.000",
        "R$ 1.746.000",
        "R$ 1.944.000",
        "Recusa as três",
        "vai dar sangue",
        "R$ 2.000, 2.500",
        "maior construtora da cidade",
        "proposta inteligente",
        "Rui Barbosa",
        "funil",
        "Prefere a clara",
        "Prefere 72 + 97",
        "igualmente atrativo",
        "salão de jogos",
        "tirar os balões",
      ],
    ],
    [
      "fortalezamm_marco_prado",
      "MÉDIO",
      67,
      [
        "Nota 8",
        "nota 5",
        "R$ 16 mil o m²",
        "uns 20% acima",
        "uns 15% acima",
        "sentar à mesa",
        "R$ 1.224.000",
        "R$ 1.649.000",
        "dois Marcos",
        "Prefere a escura",
        "Prefere 72 + 97",
        "minimercado",
        "quadra",
        "Mais atrativo",
        "de 900 a mil",
        "negociação direta",
        "Há 25 anos",
        "morador fixo",
        "prancha",
      ],
    ],
    [
      "fortalezamm_rayssa_pinheiro",
      "ALTO",
      36,
      [
        "36 anos",
        "R$ 45 mil",
        "Nota 8",
        "nota 4",
        "nota 5",
        "R$ 1,2 milhão",
        "R$ 1.368.000",
        "R$ 1.296.000",
        "dá para justificar",
        "mais fácil eu fechar",
        "R$ 3.370",
        "mais barata do que o aluguel",
        "um salário e meio",
        "Prefere a clara",
        "Prefere 72 + 97",
        "cinema ao ar livre",
        "minimercado (acha muito importante",
        "já viu na rua",
        "moderno",
        "mais Centro do que Meireles",
      ],
    ],
  ];

  for (const [id, interest, age, terms] of contracts) {
    const persona = getPersona(id);
    assert.ok(persona, id);
    assert.equal(persona.context, CONTEXT);
    assert.equal(persona.city, "Fortaleza/CE");
    assert.equal(persona.age, age);
    assert.equal(persona.initialInterest, interest);
    // SVG pequeno vira data URI no Vite; arquivo grande vira URL com o nome.
    assert.ok(
      persona.avatar.includes(`persona-${id}.svg`) ||
        persona.avatar.startsWith("data:image/svg+xml"),
      persona.avatar.slice(0, 60),
    );

    const md = (await readFile(`${root}public${persona.markdownPath}`, "utf8")).replaceAll(
      "\r\n",
      "\n",
    );
    const extracted = md.match(/## System Prompt de Role-Playing\s+```text\n([\s\S]*?)\n```/);
    assert.ok(extracted, id);
    const prompt = getSystemPrompt(id).replaceAll("\r\n", "\n");
    assert.equal(prompt, extracted[1].trim(), `Ficha e prompt divergiram: ${id}`);

    const lower = prompt.toLowerCase();
    for (const term of terms) {
      assert.ok(lower.includes(term.toLowerCase()), `${id}: ${term}`);
    }
    for (const term of [
      "2–4",
      "4–7",
      "5–8",
      "não conhece este empreendimento",
      "somente JSON válido",
      "Nunca coloque o nível de interesse dentro do campo",
      "sem adjetivos depreciativos",
      "participar de pesquisas",
      `comece em ${interest}`,
    ]) {
      assert.ok(prompt.includes(term), `${id}: ${term}`);
    }
    // Sobrenomes reais e falas excluídas pela especificação.
    assert.doesNotMatch(prompt, /Andrade|Marques|Uchoa|turismo sexual|Pirata/);
    assert.doesNotMatch(prompt, /mais por menos|outras entrevistas/);
    assert.doesNotMatch(prompt, /fortaleza-bld|Praia do Futuro II|Porto das Dunas|Marquise, Porto/);
    assert.match(getSystemPrompt(id, "BAIXO"), /nível de interesse deve ser BAIXO/);

    const svg = await readFile(`${root}src/assets/persona-${id}.svg`, "utf8");
    assert.match(svg, new RegExp(`>${persona.initials}</text>`));
  }

  const rayssa = (
    await readFile(
      `${root}public/persona-md/fortaleza_mm/Persona_FortalezaMM_3_Rayssa_Pinheiro.md`,
      "utf8",
    )
  ).replaceAll("\r\n", "\n");
  assert.ok(rayssa.includes("Ajuste deliberado"));
  assert.ok(rayssa.includes("não há evidência de nova renda coletada"));
  assert.doesNotMatch(getSystemPrompt("fortalezamm_rayssa_pinheiro"), /30 anos|50 mil/);

  // Mesmo ID de thread em personas de contextos diferentes nunca deve misturar mensagens.
  const storage = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  };
  const { saveThreads, loadThreads } = await vite.ssrLoadModule("/src/lib/chat-storage.ts");
  const bldId = PERSONAS.find((p) => p.context === "fortaleza-bld").id;
  const mmId = mm[0].id;
  assert.equal(
    saveThreads(bldId, [{ id: "mesma-thread", messages: [{ role: "user", content: "BLD" }] }]),
    true,
  );
  assert.deepEqual(loadThreads(mmId), []);
  assert.equal(
    saveThreads(mmId, [{ id: "mesma-thread", messages: [{ role: "user", content: "MM" }] }]),
    true,
  );
  assert.equal(loadThreads(bldId)[0].messages[0].content, "BLD");
  assert.equal(loadThreads(mmId)[0].messages[0].content, "MM");
  delete globalThis.window;

  console.log(
    `OK: ${PERSONAS.length} personas carregadas; 3 Fortaleza MM João Cordeiro; fichas/prompts idênticos; contratos individuais; isolamento de histórico.`,
  );
  console.log(
    "PENDENTE: simulações conversacionais e JSON efetivamente retornado pelo LLM (exigem credencial de API).",
  );
} finally {
  await vite.close();
}
