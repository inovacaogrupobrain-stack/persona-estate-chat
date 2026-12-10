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

const CONTEXT = "vitoriaconquista-vca";

try {
  const { PERSONAS, CONTEXT_LABELS, CONTEXT_ORDER, getPersona } =
    await vite.ssrLoadModule("/src/lib/personas.ts");
  const { getSystemPrompt } = await vite.ssrLoadModule("/src/lib/personas.server.ts");

  const vca = PERSONAS.filter((p) => p.context === CONTEXT);
  assert.equal(vca.length, 4);
  assert.equal(new Set(PERSONAS.map((p) => p.id)).size, PERSONAS.length);
  assert.equal(CONTEXT_ORDER.filter((value) => value === CONTEXT).length, 1);
  assert.equal(
    CONTEXT_LABELS[CONTEXT],
    "Vitória da Conquista — VCA (condomínio horizontal, Candeias)",
  );
  // Contextos vizinhos preservados e separados.
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-mm-joaocordeiro").length, 3);
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-bld").length, 7);
  assert.equal(PERSONAS.filter((p) => p.context === "salvador-pituba").length, 3);
  assert.equal(PERSONAS.filter((p) => p.context === "recife-artesano").length, 2);
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-mm-otacilio").length, 2);
  assert.equal(PERSONAS.filter((p) => p.context === "vitoria-mivita").length, 2);
  assert.equal(getPersona("fortalezamm_marco_prado")?.context, "fortaleza-mm-joaocordeiro");

  for (const persona of PERSONAS) {
    assert.ok(getSystemPrompt(persona.id).length > 100, persona.id);
    assert.equal(getPersona(persona.id), persona);
  }

  const contracts = [
    [
      "vitoriaconquista_pedro_valadares",
      "BAIXO",
      49,
      [
        "49 anos",
        "3 clínicas",
        "Florianópolis",
        "R$ 90 mil",
        "estúdio para Airbnb",
        "capital imobilizado não retorna",
        "Gramado",
        "Pipa",
        "Vila Constância",
        "Candeias, Recreio e Alta Boa Vista",
        "Nota 8",
        "não seria impeditivo",
        "design arrojado e luxo",
        "L branco comprido",
        "bem mais básica",
        "180 casas é um pouco acima do ideal",
        "reavaliaria a compra",
        "350 m² seria o mínimo",
        "2, no máximo 3",
        "campo, de preferência sintético",
        "não vai servir pra nada",
        "todas sendo suíte facilita pra caramba",
        "Nota 4",
        "não levanta o assunto de quarto no térreo",
        "3,5 e 4,5 milhões",
        "500 mil",
        "50 mil a cada 6 meses",
        "R$ 4.973.100",
        "um pouquinho acima, mas não foge tanto",
        "R$ 4.521.000: seria o teto",
        "R$ 55.947",
        "R$ 44.757",
        "Bauhaus",
        "não muda absolutamente nada",
        "fiação toda subterrânea",
        "arrojado",
        "no seu momento de vida, é baixo",
        "Nunca chega a ALTO",
      ],
    ],
    [
      "vitoriaconquista_rosamaria_caldeira",
      "MÉDIO",
      52,
      [
        "52 anos",
        "ginecologista",
        "IML",
        "supermercados",
        "R$ 85 mil",
        "Ibirapuera",
        "toda redonda",
        "dificuldade com escadas",
        "loja nova",
        "Gramado",
        "Campos do Jordão",
        "supervalorizado, especulativo",
        "Olívia Flores",
        "UESB",
        "Nota 9",
        "não tem supermercado grande perto",
        "cara de clínica, corporativa",
        "não tem tanto vidro",
        "achou muito",
        "a de 280",
        "aquecida",
        "bem diferente do resto da Bahia",
        "redário",
        "fireplace",
        "O lago, não",
        "sem bagunça em casa",
        "quarto no térreo para a sua mãe",
        "Nota 3",
        "Meu Deus do céu",
        "perto de 1 milhão",
        "30%",
        "uns 10 mil",
        "R$ 4.973.100",
        "não descarta",
        "mais ou menos isso nesse padrão",
        "60 vezes",
        "isso é com seu marido",
        "é um diferencial",
        "vizinhança barulhenta",
        "médio para baixo, só pelo preço",
      ],
    ],
    [
      "vitoriaconquista_laura_meireles",
      "ALTO",
      36,
      [
        "36 anos",
        "clínica geral",
        "médico nuclear",
        "bebê de 1 mês",
        "enteada",
        "R$ 100 mil",
        "Poções",
        "Av. Olívia Flores",
        "2,5 milhões",
        "acabamento de venda",
        "chupeta",
        "Alphaville Conquista",
        "Parque dos Ipês",
        "Candeias ou Boa Vista",
        "meio deserto",
        "Nota 8",
        "entrada separada de visitante e morador",
        "a frente preta",
        "chamativa, enjoativa",
        "tá bacana, tranquilo",
        "350 m²",
        "o ideal 3",
        "2 ou 3 aparelhos ninguém usa",
        "piscina de raia com deck",
        "academia e de área infantil",
        "redário",
        "Não gostou da varanda",
        "quebra uma perna",
        "previsão de elevador",
        "Nota 4",
        "uns 3 milhões",
        "1,5 milhão de entrada",
        "permuta",
        "uns mil reais",
        "R$ 4.973.100",
        "não rejeita pelo preço",
        "pronta, com piso e tudo instalado",
        "R$ 497.310: tá bacana",
        "Não finge que o valor é confortável",
        "Pelo que a marca entrega, agrega",
        "você precisa",
      ],
    ],
    [
      "vitoriaconquista_rodrigo_santana",
      "ALTO",
      37,
      [
        "37 anos",
        "engenheiro da computação",
        "provedor de internet",
        "pizzaria",
        "constrói e vende casas",
        "biomédica",
        "filha de 9 meses",
        "R$ 100 mil",
        "Candeias",
        "Parque dos Ipês",
        "investimento",
        "Jardins",
        "lago sintético que parece mar",
        "Não gosta de casa de andar",
        "difícil achar funcionário",
        "240 a 280",
        "só condomínio",
        "a moda vende",
        "se ela falar não, é não",
        "horrível, feia",
        "Andrade Borré",
        "Rio Verruga",
        "modinha",
        "Nota 10",
        "vidro na lateral",
        "cara de caixa",
        "legal, elegante, diferente",
        "No máximo 280",
        "Vagas: 4",
        "louco por lago",
        "muita gente vai querer ver a academia primeiro",
        "quarto no térreo para a sua mãe",
        "Nota 4",
        "grande demais, muito trabalho",
        "entre 3 e 3,5 milhões",
        "R$ 3.484.800: condizente",
        "qual o juro aí em cima",
        "odeia pagar juros",
        "10 anos pagando",
        "Dubai",
        "já ouviu o nome, não sabe detalhar",
        "uns 5%",
        "muvuca",
        "É o que vocês estão procurando",
      ],
    ],
  ];

  for (const [id, interest, age, terms] of contracts) {
    const persona = getPersona(id);
    assert.ok(persona, id);
    assert.equal(persona.context, CONTEXT);
    assert.equal(persona.city, "Vitória da Conquista/BA");
    assert.equal(persona.age, age);
    assert.equal(persona.initialInterest, interest);
    // Monograma provisório até o retrato fotorrealista ir para o CDN.
    assert.ok(
      persona.avatar.startsWith("data:image/svg+xml") || persona.avatar.includes(`persona-${id}`),
      persona.avatar.slice(0, 60),
    );

    const md = (await readFile(`${root}public${persona.markdownPath}`, "utf8")).replaceAll(
      "\r\n",
      "\n",
    );
    assert.ok(md.includes("Ajuste deliberado"), `${id}: ajuste documentado`);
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
      "Nunca fale como se já tivesse visto outro empreendimento",
      `comece em ${interest}`,
    ]) {
      assert.ok(prompt.includes(term), `${id}: ${term}`);
    }
    // Sobrenomes reais, arquitetas citadas, outra praça do estudo e preços lidos errados ficam de fora.
    assert.doesNotMatch(prompt, /Teixeira|Caracas|Dourada|Araújo|Souza Brito|Fernanda/);
    assert.doesNotMatch(prompt, /Jéssica|Sintra|Lara|Gusmão|Guilherme|Caruaru|Bayou|Bi you/);
    assert.doesNotMatch(prompt, /4\.913\.100|4\.520\.000|vertical/);
    assert.match(getSystemPrompt(id, "BAIXO"), /nível de interesse deve ser BAIXO/);
  }

  // Ajustes deliberados documentados nas fichas.
  const sheet = async (name) =>
    (await readFile(`${root}public/persona-md/vitoria_conquista/${name}`, "utf8")).replaceAll(
      "\r\n",
      "\n",
    );
  assert.ok(
    (await sheet("Persona_VitoriaConquista_1_Pedro_Valadares.md")).includes(
      "~R$ 50 mil → R$ 90 mil",
    ),
  );
  assert.ok(
    (await sheet("Persona_VitoriaConquista_2_RosaMaria_Caldeira.md")).includes("R$ 50–60 mil"),
  );
  assert.ok(
    (await sheet("Persona_VitoriaConquista_3_Laura_Meireles.md")).includes(
      "idade não informada → 36 anos",
    ),
  );
  assert.ok(
    (await sheet("Persona_VitoriaConquista_4_Rodrigo_Santana.md")).includes(
      "marido da respondente",
    ),
  );

  // Mesmo ID de thread em personas de contextos diferentes nunca deve misturar mensagens.
  const storage = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  };
  const { saveThreads, loadThreads } = await vite.ssrLoadModule("/src/lib/chat-storage.ts");
  const mmId = "fortalezamm_marco_prado";
  const vcaId = vca[0].id;
  assert.equal(
    saveThreads(mmId, [{ id: "mesma-thread", messages: [{ role: "user", content: "JC" }] }]),
    true,
  );
  assert.deepEqual(loadThreads(vcaId), []);
  assert.equal(
    saveThreads(vcaId, [{ id: "mesma-thread", messages: [{ role: "user", content: "VCA" }] }]),
    true,
  );
  assert.equal(loadThreads(mmId)[0].messages[0].content, "JC");
  assert.equal(loadThreads(vcaId)[0].messages[0].content, "VCA");
  delete globalThis.window;

  console.log(
    `OK: ${PERSONAS.length} personas carregadas; 4 Vitória da Conquista VCA; fichas/prompts idênticos; contratos individuais; isolamento de histórico.`,
  );
  console.log(
    "PENDENTE: simulações conversacionais e JSON efetivamente retornado pelo LLM (exigem credencial de API).",
  );
} finally {
  await vite.close();
}
