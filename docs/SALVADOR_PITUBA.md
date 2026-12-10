# Salvador — Pituba / antigo Correios (vertical, Moura Dubeux)

Entrega de 10/12/2026. Projeto **MOURA DUBEUX – PESQUISA QUALITATIVA – RESIDENCIAL VERTICAL – SALVADOR – BA (01437)**.

O produto é um residencial vertical num complexo de usos mistos no terreno do antigo prédio dos Correios, na Av. Paulo VI, 138, Pituba. O condomínio avaliado é um dos 4 do complexo:

- 2 torres de 32 pavimentos, 4 apartamentos por andar, 256 unidades;
- plantas de 120 m² (3 suítes) e 140 m² (4 quartos, 2 deles suítes);
- 2 vagas por unidade.

As personas ficam no contexto novo `salvador-pituba`. Os contextos `salvador-horto` e `salvador-centro` não foram alterados, inclusive a persona André Souto.

| Persona | Base | Leitura central | Interesse |
| --- | --- | --- | --- |
| [Carlos Eduardo Gusmão, 44](../public/persona-md/salvador_pituba/Persona_SalvadorPituba_1_Carlos_Gusmao.md) | Carlos Eduardo | Localização nota 10; não gosta das lojas na frente nem da portaria única; paga R$ 2,03 mi à vista | ALTO |
| [André Pinho, 42](../public/persona-md/salvador_pituba/Persona_SalvadorPituba_2_Andre_Pinho.md) | André (mesmo respondente de André Souto) | Nota 9; "tá muito bom" a R$ 2,03 mi; exige área técnica e recarga elétrica e quer as parcelas sem balão | MÉDIO (ALTO se resolver o técnico) |
| [Mariana Lordelo, 36](../public/persona-md/salvador_pituba/Persona_SalvadorPituba_3_Mariana_Lordelo.md) | Composição: Natália (principal), Laís e Daniela | Nota 10; preço "um pouquinho elevado", mas negocia pela localização | ALTO |

Os três preferem a planta de 140 m². O que os separa é o tipo de exigência:

- **Carlos:** privacidade, tecnologia e elevador.
- **André:** exigências técnicas e de custo, com olhar de síndico.
- **Mariana:** a família, o bebê e a proximidade da mãe e da sogra.

## Fontes e decisões

- **Especificação:** `PROMPT_ClaudeCode_NovasPersonas_Salvador_Pituba_MouraDubeux.md`, fornecido pelo solicitante.
- **Materiais:** `C:\Users\Usuario\Desktop\Personas Sintéticas Quali\Salvador - Moura Dubeaux\transcricoes_md`.
- **Bases:** as 5 entrevistas de `moura_correios/`.
- **Projetos similares:** os materiais de `projetos_similares/` (Moura Horto Jardim 2024 e Civil) servem só para calibragem. A única exceção é a linha de Carlos na consolidada Horto Jardim, usada para corrigir a escala do preço espontâneo dele.

Decisões:

- **Preço espontâneo de Carlos:** na entrevista, ele disse "12 a 15 milhões". É deslize de escala e foi lido como R$ 1,2 a 1,5 milhão: em 2024 ele deu R$ 1,2 e 1,5 mi e também aceitou a tabela à vista. O perfil segue a versão 2025 (44 anos, renda acima de R$ 100 mil, gêmeas a caminho).
- **André:** usa só a transcrição desta pesquisa. A ficha dele não traz nenhum fato de André Souto, e o validador confere que a persona do Centro continua intacta.
- **Mariana (composição):** a renda de ~R$ 80 mil é ajuste de composição para a cota do roteiro. Preço, pagamento, condomínio e interesse são os de Natália. A ficha marca a origem de cada traço: [N] Natália, [L] Laís, [D] Daniela e (C) ajuste de composição.
- **Correções da transcrição:**
  - "Porto Florestal" é Horto Florestal; "Hotel Façano" é o Fasano.
  - André fala em "enteada" e "enteado"; ficou enteado de 15 anos.
  - Valem os números do book, não os ditos pelo moderador: financiamento de 60% (não 50%) e Praia da Pituba a 0,2 km (não 2 km).
  - A célula perdida "R$ 360.000" da tabela foi ignorada.
- **Linguagem e terceiros:**
  - A ocupação do terreno foi neutralizada: "ouvi dizer que tinha gente ocupando lá dentro e que estão resolvendo".
  - O palavrão de André não entra na persona.
  - A escola do enteado, o prédio da Barra e as empresas não são nomeados.
- **Marca:** o roteiro não tem bloco de marca. As personas não sabem qual é a incorporadora e não tentam adivinhar. Cada prompt traz uma reação contida para o caso de o entrevistador revelar a construtora.
- **Preços não mostrados nas entrevistas:** as reações aos valores menores e à planta de 120 m² foram derivadas da lógica de cada respondente, como pedido na especificação.
- **Não informado no book:** vaga de visitante, box, elevadores, gerador, área técnica, recarga elétrica, isolamento acústico, medição individualizada, prazo e taxa de condomínio. As personas podem perguntar sobre esses pontos, mas nunca afirmam nada.
- **Guia de naturalidade:** `GUIA_Naturalidade_Persona_PLAENGE.md` não está no repositório. Foram aplicadas as regras da seção 5 da especificação.

## Arquivos e integração

- **Fichas:** em `public/persona-md/salvador_pituba/`.
- **Prompts:** em `src/lib/persona-prompts/salvador_pituba_<n>_<nome>.txt`, idênticos aos blocos de role-playing das fichas.
- **Registro no app:**
  - Metadados em `src/lib/personas.ts`: contexto, rótulo e ordem.
  - Prompts registrados em `src/lib/personas.server.ts`.
  - Bloco "Empreendimento" no chat.
- **Galeria e histórico:** a galeria agrupa por contexto, e o histórico é guardado por ID de persona. Por isso, trocar de persona ou de contexto (inclusive entre os três de Salvador) abre uma conversa separada.
- **Avatares:** retratos fotorrealistas no CDN, via ponteiros `src/assets/persona-salvador_pituba_<nome>.jpg.asset.json`.

## Validação

`node scripts/validate-salvador-pituba.mjs` carrega os módulos reais pelo Vite e confere:

- 3 personas no contexto, com o rótulo exato;
- contextos de Salvador intactos e André Souto ainda em `salvador-centro`;
- IDs únicos e todos os prompts carregáveis;
- cada ficha igual ao seu prompt;
- notas, preços e frases-chave de cada persona;
- regras de formato;
- ausência de sobrenomes reais, de nomes de prédio e de escola, de termos pejorativos e dos erros de transcrição;
- marcação da origem de cada traço na composição;
- isolamento de histórico entre André Souto e as novas personas.

Resultados desta entrega:

- **Validadores:** o novo passou (40 personas). Os de Recife, Fortaleza MM e Salvador Centro continuam passando.
- **`tsc --noEmit`:** passou.
- **ESLint dos arquivos alterados:** passou. Na rota do chat, só restam os 7 erros de formatação que já existiam.
- **Build:** passou.
- **HTTP no servidor de desenvolvimento:** a galeria filtrada em `salvador-pituba` mostra as 3 personas e nenhuma de Horto ou Centro. As rotas de chat das novas personas e a de André Souto respondem 200. O bloco "Empreendimento" aparece no chat.
- **Testes conversacionais (seção 7 da especificação): pendentes.** `CLAUDE_API_KEY` não está configurada neste ambiente.
