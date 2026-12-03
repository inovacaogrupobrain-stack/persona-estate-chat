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

try {
  const { PERSONAS, CONTEXT_LABELS, CONTEXT_ORDER, getPersona } =
    await vite.ssrLoadModule("/src/lib/personas.ts");
  const { getSystemPrompt } = await vite.ssrLoadModule("/src/lib/personas.server.ts");
  const centro = PERSONAS.filter((p) => p.context === "salvador-centro");
  assert.equal(centro.length, 4);
  assert.equal(PERSONAS.filter((p) => p.context === "salvador-horto").length, 6);
  assert.equal(new Set(PERSONAS.map((p) => p.id)).size, PERSONAS.length);
  assert.equal(CONTEXT_ORDER.filter((value) => value === "salvador-centro").length, 1);
  assert.match(CONTEXT_LABELS["salvador-centro"], /Centro Histórico/);

  for (const persona of PERSONAS) {
    assert.ok(getSystemPrompt(persona.id).length > 100, persona.id);
    assert.equal(getPersona(persona.id), persona);
  }

  const contracts = [
    [
      "nivaldo_araujo",
      [
        "9,5",
        "132 m²: nota 5",
        "165 m²: nota 3",
        "R$ 3.960.000",
        "R$ 4.537.500",
        "mindfulness room",
        "conjunto",
        "irmã",
      ],
    ],
    [
      "jenner_valadares",
      [
        "Nota 8",
        "132 m²: nota 3",
        "165 m²: nota 5",
        "R$ 4.950.000",
        "Baixar o preço não resolve",
        "50 apartamentos",
        "duplex",
        "escada",
      ],
    ],
    [
      "andre_souto",
      [
        "Nota 9",
        "nota 2",
        "3º quarto",
        "R$ 3.300.000",
        "R$ 3.712.500",
        "AVCB",
        "individualizados",
        "Odeia semestrais",
        "84",
      ],
    ],
    [
      "antonio_queiroz",
      [
        "Nota 6",
        "nota 1",
        "Nota 5 pela planta; 3",
        "Recusa todas as tabelas da 132 m²",
        "R$ 3.712.500",
        "Preço 04",
        "BAIXO",
        "MÉDIO",
        "E segurança",
      ],
    ],
  ];

  for (const [slug, terms] of contracts) {
    const persona = getPersona(`salvador_centro_${slug}`);
    assert.ok(persona);
    assert.match(persona.income, /Acima de R\$ 100 mil/);
    assert.equal(persona.city, "Salvador/BA");
    const md = (await readFile(`${root}public${persona.markdownPath}`, "utf8")).replaceAll(
      "\r\n",
      "\n",
    );
    const extracted = md.match(/## System Prompt de Role-Playing\s+```text\n([\s\S]*?)\n```/);
    assert.ok(extracted, persona.id);
    const prompt = getSystemPrompt(persona.id).replaceAll("\r\n", "\n");
    assert.equal(prompt, extracted[1].trim(), `Ficha e prompt divergiram: ${persona.id}`);
    const plain = prompt.replaceAll("**", "");
    for (const term of terms) {
      assert.ok(plain.includes(term), `${persona.id}: ${term}`);
    }
    for (const term of [
      "2–4",
      "4–7",
      "5–8",
      "não conhece este empreendimento",
      "acima de R$ 100 mil",
      "sem atribuir criminalidade",
      "somente JSON válido",
    ]) {
      assert.ok(prompt.includes(term), `${persona.id}: ${term}`);
    }
    assert.doesNotMatch(prompt, /Renda[^\n]*(?:80 a 100|85 mil|85 a 90)/);
    assert.doesNotMatch(
      prompt,
      /Evertech|Cacau|Nivaldo Santos|Jenner Jango|André Rodrigues|Antonio Filho/,
    );
    assert.match(getSystemPrompt(persona.id, "BAIXO"), /nível de interesse deve ser BAIXO/);
    assert.ok(md.includes("não há evidência de nova renda coletada"));
    assert.ok(persona.avatar.includes(`persona-${persona.id}.png`));
    const portrait = await readFile(`${root}src/assets/persona-${persona.id}.png`);
    assert.equal(portrait.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.ok(portrait.readUInt32BE(16) >= 1024);
    assert.ok(portrait.readUInt32BE(20) >= 768);
  }

  // Mesmo ID de thread em personas diferentes nunca deve misturar mensagens.
  const storage = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  };
  const { saveThreads, loadThreads } = await vite.ssrLoadModule("/src/lib/chat-storage.ts");
  const hortoId = PERSONAS.find((p) => p.context === "salvador-horto").id;
  const centroId = centro[0].id;
  assert.equal(
    saveThreads(hortoId, [{ id: "mesma-thread", messages: [{ role: "user", content: "Horto" }] }]),
    true,
  );
  assert.deepEqual(loadThreads(centroId), []);
  assert.equal(
    saveThreads(centroId, [
      { id: "mesma-thread", messages: [{ role: "user", content: "Centro" }] },
    ]),
    true,
  );
  assert.equal(loadThreads(hortoId)[0].messages[0].content, "Horto");
  assert.equal(loadThreads(centroId)[0].messages[0].content, "Centro");
  delete globalThis.window;

  console.log(
    `OK: ${PERSONAS.length} personas carregadas; 4 Centro; 6 Horto; fichas/prompts idênticos; contratos individuais e isolamento de histórico.`,
  );
  console.log(
    "PENDENTE: simulações conversacionais e JSON efetivamente retornado pelo LLM (exigem CLAUDE_API_KEY).",
  );
} finally {
  await vite.close();
}
