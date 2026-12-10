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

const CONTEXT = "salvador-pituba";

try {
  const { PERSONAS, CONTEXT_LABELS, CONTEXT_ORDER, getPersona } =
    await vite.ssrLoadModule("/src/lib/personas.ts");
  const { getSystemPrompt } = await vite.ssrLoadModule("/src/lib/personas.server.ts");

  const pituba = PERSONAS.filter((p) => p.context === CONTEXT);
  assert.equal(pituba.length, 3);
  assert.equal(new Set(PERSONAS.map((p) => p.id)).size, PERSONAS.length);
  assert.equal(CONTEXT_ORDER.filter((value) => value === CONTEXT).length, 1);
  assert.equal(
    CONTEXT_LABELS[CONTEXT],
    "Salvador — Pituba / antigo Correios (vertical, Moura Dubeux)",
  );
  // Contextos vizinhos preservados e separados.
  assert.equal(PERSONAS.filter((p) => p.context === "salvador-centro").length, 4);
  assert.equal(PERSONAS.filter((p) => p.context === "salvador-horto").length, 6);
  assert.equal(PERSONAS.filter((p) => p.context === "recife-artesano").length, 2);
  assert.equal(getPersona("salvador_centro_andre_souto")?.context, "salvador-centro");

  for (const persona of PERSONAS) {
    assert.ok(getSystemPrompt(persona.id).length > 100, persona.id);
    assert.equal(getPersona(persona.id), persona);
  }

  const contracts = [
    [
      "salvador_pituba_carlos_gusmao",
      "ALTO",
      44,
      [
        "elevadores",
        "gêmeas",
        "gato",
        "Caminho das Árvores",
        "130 m²",
        "Horto Florestal",
        "Fasano",
        "Nota 10",
        "reconhecimento facial",
        "mais desagrada do que agrada",
        "isolamento acústico",
        "uns 30%",
        "box privativo",
        "estilo italiano",
        "clássico padrão normal",
        "conveniência, salão gourmet e academia",
        "lobby",
        "boxe, jiu-jitsu, muay thai",
        "3 suítes",
        "porta de correr",
        "1,2 a 1,5 milhão",
        "uns 60%",
        "R$ 9 a 10 mil",
        "R$ 2.030.000",
        "pago à vista",
        "elevador do iFood",
        "biometria integrada",
        "nada que impeça",
      ],
    ],
    [
      "salvador_pituba_andre_pinho",
      "MÉDIO",
      42,
      [
        "síndico",
        "enteado",
        "139 m²",
        "36 apartamentos",
        "R$ 3 e 4 mil",
        "Barra não",
        "antigo prédio dos Correios",
        "gente ocupando",
        "estacionamento",
        "escola de música",
        "Nota 9",
        "16, talvez 32",
        "Le Parc",
        "vaga de visitante",
        "pintura",
        "churrasqueiras, no plural",
        "piscina é que nem praia",
        "spa e sauna",
        "gerador",
        "Adorei, adorei",
        "área técnica",
        "lavabo para a sala",
        "fechamento de vidro",
        "3 suítes",
        "R$ 16 e 18 mil",
        "R$ 2,24 e 2,52 milhões",
        "R$ 800 mil",
        "R$ 2.030.000",
        "tá muito bom, inclusive",
        "R$ 14 mil, sem balão",
        "BYD",
        "15 a 20%",
        "médio para alto",
        "sobe para ALTO",
      ],
    ],
    [
      "salvador_pituba_mariana_lordelo",
      "ALTO",
      36,
      [
        "advogada",
        "8 meses",
        "segundo filho",
        "cachorro",
        "100 m²",
        "Morro do Ipiranga",
        "R$ 650 mil",
        "R$ 80 mil",
        "mãe",
        "sogra",
        "Stiep",
        "encomendas",
        "Anchieta",
        "ruas ali são bem estreitas",
        "Nota 10",
        "duas cabines",
        "pet shop",
        "muita unidade",
        "vaga para visitante",
        "cartão de visita",
        "tá lindo",
        "principalmente a piscina",
        "car wash",
        "acima da média",
        "duas suítes, eu gostei",
        "sem parede",
        "1 milhão e 300",
        "R$ 600 mil",
        "R$ 1.500",
        "R$ 2.030.000",
        "um pouquinho elevado",
        "reduzir as mensais",
        "R$ 1.925.000",
        "R$ 1.820.000",
        "mesmo com o valor",
      ],
    ],
  ];

  for (const [id, interest, age, terms] of contracts) {
    const persona = getPersona(id);
    assert.ok(persona, id);
    assert.equal(persona.context, CONTEXT);
    assert.equal(persona.city, "Salvador/BA");
    assert.equal(persona.age, age);
    assert.equal(persona.initialInterest, interest);
    // Monograma provisório (SVG; o Vite pode inlinar como data URI) ou retrato no CDN.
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
      "não tenta adivinhar",
      `comece em ${interest}`,
    ]) {
      assert.ok(prompt.includes(term), `${id}: ${term}`);
    }
    // Sobrenomes reais, nomes de prédios/escolas e termos excluídos.
    assert.doesNotMatch(prompt, /Silva dos Santos|Benevides|Rodrigues|Carvalho|Guerra|Souto/);
    assert.doesNotMatch(prompt, /Top House|escola de rock|invas|porra|Natália|Laís|Daniela/i);
    assert.doesNotMatch(
      prompt,
      /Porto Florestal|Façano|Brian|360\.000|2 km da praia|50% de financiamento/,
    );
    assert.doesNotMatch(prompt, /Costa Azul.*separad[oa] da esposa|morava separado/);
    assert.match(getSystemPrompt(id, "BAIXO"), /nível de interesse deve ser BAIXO/);
  }

  // Composição documentada traço a traço na ficha da Persona 3.
  const mariana = (
    await readFile(
      `${root}public/persona-md/salvador_pituba/Persona_SalvadorPituba_3_Mariana_Lordelo.md`,
      "utf8",
    )
  ).replaceAll("\r\n", "\n");
  for (const tag of ["[N]", "[L]", "[D]", "(C)", "Natália [N], base principal"]) {
    assert.ok(mariana.includes(tag), tag);
  }
  // André desta pesquisa não herda fatos de André Souto (salvador-centro).
  const souto = getSystemPrompt("salvador_centro_andre_souto");
  assert.ok(souto.length > 100);
  assert.doesNotMatch(
    getSystemPrompt("salvador_pituba_andre_pinho"),
    /separado da esposa|moram separados|morava separado/,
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
  const mmId = "salvador_centro_andre_souto";
  const recId = pituba[1].id;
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
    `OK: ${PERSONAS.length} personas carregadas; 3 Salvador Pituba; fichas/prompts idênticos; contratos individuais; isolamento de histórico.`,
  );
  console.log(
    "PENDENTE: simulações conversacionais e JSON efetivamente retornado pelo LLM (exigem credencial de API).",
  );
} finally {
  await vite.close();
}
