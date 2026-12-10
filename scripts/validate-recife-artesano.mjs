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

const CONTEXT = "recife-artesano";

try {
  const { PERSONAS, CONTEXT_LABELS, CONTEXT_ORDER, getPersona } =
    await vite.ssrLoadModule("/src/lib/personas.ts");
  const { getSystemPrompt } = await vite.ssrLoadModule("/src/lib/personas.server.ts");

  const recife = PERSONAS.filter((p) => p.context === CONTEXT);
  assert.equal(recife.length, 2);
  assert.equal(new Set(PERSONAS.map((p) => p.id)).size, PERSONAS.length);
  assert.equal(CONTEXT_ORDER.filter((value) => value === CONTEXT).length, 1);
  assert.equal(CONTEXT_LABELS[CONTEXT], "Recife — Artesano (lotes, Paiva)");
  // Contextos vizinhos preservados e separados.
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-mm-joaocordeiro").length, 3);
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-bld").length, 7);
  assert.equal(PERSONAS.filter((p) => p.context === "prudente").length, 2);

  for (const persona of PERSONAS) {
    assert.ok(getSystemPrompt(persona.id).length > 100, persona.id);
    assert.equal(getPersona(persona.id), persona);
  }

  const contracts = [
    [
      "recife_filipe_arruda",
      "MÉDIO",
      33,
      [
        "Boa Viagem",
        "134 m²",
        "Nota 9",
        "15 metros",
        "22 metros",
        "recuo",
        "30 por 45",
        "perto da área de lazer",
        "Niemeyer",
        "grade",
        "Burle Marx",
        "bar da piscina",
        "wellness",
        "mercearia",
        "pista de cooper",
        "um milhão",
        "R$ 3.500",
        "R$ 2.520.000",
        "R$ 21.000",
        "R$ 1.512.000",
        "R$ 2.310.000",
        "R$ 2.100.000",
        "R$ 1.890.000",
        "bem caro",
        "chamaria mais atenção",
        "não iria para negociação",
        "220 m²",
        "um milhão e duzentos",
        "40% de entrada",
        "R$ 25 mil",
        "tiro no escuro",
        "conexão do condomínio com a praia",
        "Porto de Galinhas",
      ],
    ],
    [
      "recife_raniery_wanderley",
      "ALTO",
      44,
      [
        "Casa Forte",
        "tiro com arco",
        "estuda no exterior",
        "vuco",
        "dado cinza",
        "Alphaville",
        "a preço de banana",
        "multiplicam por 3",
        "Nárnia",
        "Nota 7,5",
        "Segunda moradia ali não vale",
        "longe da praia e longe do clube",
        "é dos Brennand?",
        "madeira",
        "Burle Marx",
        "coworking",
        "quadra de tênis",
        "4,5 milhões",
        "2 milhões",
        "R$ 3.500",
        "R$ 2.520.000",
        "R$ 1.512.000",
        "tá perfeito",
        "construção um pouco mais modesta",
        "mar na cara",
        "Poxa",
        "obra de arte",
        "casa de férias no centro da cidade",
        "200 km",
        "de médio pra alto",
      ],
    ],
  ];

  for (const [id, interest, age, terms] of contracts) {
    const persona = getPersona(id);
    assert.ok(persona, id);
    assert.equal(persona.context, CONTEXT);
    assert.equal(persona.city, "Recife/PE");
    assert.equal(persona.age, age);
    assert.equal(persona.initialInterest, interest);
    // Monograma provisório (SVG; o Vite pode inlinar como data URI) até o retrato ir ao CDN.
    assert.ok(
      persona.avatar.startsWith("data:image/svg+xml") ||
        persona.avatar.includes(`persona-${id}`) ||
        persona.avatar.startsWith("/__l5e/assets-v1/"),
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
      "Não force 'oxe', 'visse' ou 'arretado'",
      `comece em ${interest}`,
    ]) {
      assert.ok(prompt.includes(term), `${id}: ${term}`);
    }
    // Sobrenomes reais, dados identificáveis e itens que não estão no book.
    for (const text of [prompt, md]) {
      assert.doesNotMatch(text, /Filipe Cajueiro|Cavalcanti|Fonseca|campe[ãa]o|Israel|Ferrari/);
      assert.doesNotMatch(text, /PE Exóticos|Vila Galé|Nez Bistr|Fabbrique|Ruffo/);
    }
    assert.doesNotMatch(prompt, /70 km|BLD|SOMA|Praia do Futuro/);
    assert.match(getSystemPrompt(id, "BAIXO"), /nível de interesse deve ser BAIXO/);
  }

  // Raniery aceita o primeiro valor: a tabela para na P01.
  assert.doesNotMatch(getSystemPrompt("recife_raniery_wanderley"), /2\.310\.000|1\.890\.000/);
  // A frase da marca rotulada como do entrevistador na transcrição é dele.
  const raniery = (
    await readFile(
      `${root}public/persona-md/recife_artesano/Persona_Recife_2_Raniery_Wanderley.md`,
      "utf8",
    )
  ).replaceAll("\r\n", "\n");
  assert.ok(raniery.includes("está atribuída ao entrevistador na transcrição"));
  assert.ok(raniery.includes("~28 km"));

  // Mesmo ID de thread em personas de contextos diferentes nunca deve misturar mensagens.
  const storage = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  };
  const { saveThreads, loadThreads } = await vite.ssrLoadModule("/src/lib/chat-storage.ts");
  const mmId = PERSONAS.find((p) => p.context === "fortaleza-mm-joaocordeiro").id;
  const recId = recife[0].id;
  assert.equal(
    saveThreads(mmId, [{ id: "mesma-thread", messages: [{ role: "user", content: "MM" }] }]),
    true,
  );
  assert.deepEqual(loadThreads(recId), []);
  assert.equal(
    saveThreads(recId, [{ id: "mesma-thread", messages: [{ role: "user", content: "REC" }] }]),
    true,
  );
  assert.equal(loadThreads(mmId)[0].messages[0].content, "MM");
  assert.equal(loadThreads(recId)[0].messages[0].content, "REC");
  delete globalThis.window;

  console.log(
    `OK: ${PERSONAS.length} personas carregadas; 2 Recife Artesano; fichas/prompts idênticos; contratos individuais; isolamento de histórico.`,
  );
  console.log(
    "PENDENTE: simulações conversacionais e JSON efetivamente retornado pelo LLM (exigem credencial de API).",
  );
} finally {
  await vite.close();
}
