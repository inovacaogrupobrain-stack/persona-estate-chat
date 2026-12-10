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

const CONTEXT = "fortaleza-mm-otacilio";

try {
  const { PERSONAS, CONTEXT_LABELS, CONTEXT_ORDER, getPersona } =
    await vite.ssrLoadModule("/src/lib/personas.ts");
  const { getSystemPrompt } = await vite.ssrLoadModule("/src/lib/personas.server.ts");

  const otacilio = PERSONAS.filter((p) => p.context === CONTEXT);
  assert.equal(otacilio.length, 2);
  assert.equal(new Set(PERSONAS.map((p) => p.id)).size, PERSONAS.length);
  assert.equal(CONTEXT_ORDER.filter((value) => value === CONTEXT).length, 1);
  assert.equal(
    CONTEXT_LABELS[CONTEXT],
    "Fortaleza — Mota Machado (vertical, R. Otacílio Mota · Luciano Cavalcante)",
  );
  // Contextos vizinhos preservados e separados.
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-mm-joaocordeiro").length, 3);
  assert.equal(PERSONAS.filter((p) => p.context === "fortaleza-bld").length, 7);
  assert.equal(PERSONAS.filter((p) => p.context === "salvador-pituba").length, 3);
  assert.equal(PERSONAS.filter((p) => p.context === "recife-artesano").length, 2);
  assert.equal(getPersona("fortalezamm_marco_prado")?.context, "fortaleza-mm-joaocordeiro");

  for (const persona of PERSONAS) {
    assert.ok(getSystemPrompt(persona.id).length > 100, persona.id);
    assert.equal(getPersona(persona.id), persona);
  }

  const contracts = [
    [
      "fortalezammotacilio_sinclair_moreira",
      "MÉDIO",
      61,
      [
        "61 anos",
        "corretor de seguros",
        "Guararapes",
        "menino de 17 e uma menina de 24",
        "R$ 32 mil",
        "Aldeota e Meireles",
        "financiamento longo",
        "praticamente do lado de casa",
        "Nota 7",
        "nunca dá 10",
        "torre única passa mais firmeza",
        "conviver com pessoas",
        "daqui a pouco vai querer carro",
        "cada qual bancar o seu custo",
        "placas fotovoltaicas",
        "água do ar-condicionado",
        "umas 30 pessoas",
        "falta uma quadra",
        "minimercado",
        "Nota 4",
        "Nota 2",
        "banheiro nunca é demais",
        "entre 900 mil e um milhão, um pouquinho mais",
        "R$ 6 a 7 mil",
        "R$ 1.251.000",
        "R$ 1.181.500",
        "R$ 1.112.000",
        "esticar as mensais",
        "R$ 1.000",
        "não crava percentual",
        "M. Dias Branco",
        "acabamento muito bom",
        "BSPAR, depois Mota Machado e Marquise",
        "modernidade",
        "médio pra alto se o preço ajudar",
      ],
    ],
    [
      "fortalezammotacilio_mirele_castelo",
      "ALTO",
      38,
      [
        "38 anos",
        "publicidade e propaganda",
        "criadora de conteúdo",
        "uma gata",
        "Messejana",
        "R$ 35 mil",
        "carro e moto",
        "vaga de visitante",
        "Beira-Mar",
        "kitesurf",
        "o central que eu queria",
        "Nota 7",
        "jardim vertical",
        "204 unidades",
        "coleta seletiva",
        "a certificação é indiferente, o importante é o real ali",
        "falta do mercadinho",
        "academia é completa",
        "pet spa",
        "55,2 m²: nota 5",
        "69,5 m²: nota 3",
        "mil vezes",
        "com esse calor",
        "900, 950",
        "R$ 993.600",
        "R$ 938.400",
        "R$ 883.200",
        "aí você fecha",
        "encantamento",
        "um e cem",
        "R$ 1.000, 1.500",
        "MRV",
        "evento de lançamento da Moura Dubeux",
        "moderno e completo",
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
    assert.ok(md.includes("[calibrado]"), `${id}: marcação [calibrado]`);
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
    // Sobrenomes reais, moderadora e o produto do estudo B (R. Antônio Augusto) ficam de fora.
    assert.doesNotMatch(prompt, /Alves|Birck|Larissa/);
    assert.doesNotMatch(
      prompt,
      /Antônio Augusto|Santos Dumont|Gênesis|Colégio Militar|crioterapia|rooftop|Colmeia/i,
    );
    assert.doesNotMatch(prompt, /1\.426|1\.346|1\.267|79 m²|61 m²|115 (apartamentos|unidades)/);
    assert.match(getSystemPrompt(id, "BAIXO"), /nível de interesse deve ser BAIXO/);
  }

  // Ajuste deliberado de idade documentado na ficha do Sinclair.
  const sinclair = (
    await readFile(
      `${root}public/persona-md/fortaleza_mm_otacilio/Persona_FortalezaMMOtacilio_1_Sinclair_Moreira.md`,
      "utf8",
    )
  ).replaceAll("\r\n", "\n");
  assert.ok(sinclair.includes("idade 55 → 61"));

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
  const otaId = otacilio[0].id;
  assert.equal(
    saveThreads(mmId, [{ id: "mesma-thread", messages: [{ role: "user", content: "JC" }] }]),
    true,
  );
  assert.deepEqual(loadThreads(otaId), []);
  assert.equal(
    saveThreads(otaId, [{ id: "mesma-thread", messages: [{ role: "user", content: "OTA" }] }]),
    true,
  );
  assert.equal(loadThreads(mmId)[0].messages[0].content, "JC");
  assert.equal(loadThreads(otaId)[0].messages[0].content, "OTA");
  delete globalThis.window;

  console.log(
    `OK: ${PERSONAS.length} personas carregadas; 2 Fortaleza MM Otacílio; fichas/prompts idênticos; contratos individuais; isolamento de histórico.`,
  );
  console.log(
    "PENDENTE: simulações conversacionais e JSON efetivamente retornado pelo LLM (exigem credencial de API).",
  );
} finally {
  await vite.close();
}
