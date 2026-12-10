# Recife — Artesano (lotes, Paiva)

Entrega de 10/12/2026. Projeto **ARTESANO – PESQUISA QUALITATIVA – RECIFE – PE**, cliente Artesano Urbanismo, em parceria com Iron House (Grupo Cornélio Brennand). Produto: condomínio de lotes na Via Parque, Paiva, Cabo de Santo Agostinho/PE. São 89 lotes a partir de 600 m², com frentes de 15 a 22 m, clube pé na areia de 8.010 m², paisagismo do escritório Burle Marx e 113.450 m² de área total. Contexto novo `recife-artesano`.

| Persona | Cota | Leitura central | Interesse |
| --- | --- | --- | --- |
| [Filipe Arruda, 33](../public/persona-md/recife_artesano/Persona_Recife_1_Filipe_Arruda.md) | Perfil 02, Sul de Recife (Boa Viagem), 1ª moradia | Localização nota 9; frente de 15 m apertada; caro até a P04; limite R$ 1,2 mi | MÉDIO |
| [Raniery Wanderley, 44](../public/persona-md/recife_artesano/Persona_Recife_2_Raniery_Wanderley.md) | Perfil 02, Zona Norte (Casa Forte); quer **morar** | Localização nota 7,5 ("Nárnia"); falta coworking; aceita a P01 (R$ 2,52 mi) | ALTO ("de médio pra alto") |

Os dois são advogados de Recife e recusam o mesmo produto por caminhos diferentes. Filipe é prático: faz conta de lote mais construção e para no preço. Raniery é emocional: aceita o preço cheio pelo "mar na cara" e reclama do trânsito, da falta de conveniência e da falta de coworking. Os dois pedem comércio ou conveniência dentro do condomínio. A persona reserva (Mário) não foi criada; fica para quando o time pedir.

## Fontes e decisões

- **Especificação:** `PROMPT_ClaudeCode_NovasPersonas_Recife_Artesano.md`, fornecido pelo solicitante.
- **Materiais:** `C:\Users\Usuario\Desktop\Personas Sintéticas Quali\Recife - Artesano\transcricoes_md`. O roteiro e o book (texto dos 57 slides) delimitam o produto e a tabela.
- **Bases individuais:** as transcrições de Filipe e de Raniery em `artesano/`. As demais entrevistas da pasta serviram só para calibrar o tom. `projetos_similares/` (BLD, SOMA) não foi usado nem como base nem como fonte de preço.

Decisões:

- **Tabela** (lote de 600 m²; 10% de entrada, 30% em 36 mensais, 60% na entrega), do maior para o menor valor:

  | Preço | R$/m² | Total | Mensal | Entrega |
  | --- | --- | --- | --- | --- |
  | P01 | 4.200 | R$ 2.520.000 | R$ 21.000 | R$ 1.512.000 |
  | P02 | 3.850 | R$ 2.310.000 | R$ 19.250 | R$ 1.386.000 |
  | P03 | 3.500 | R$ 2.100.000 | R$ 17.500 | R$ 1.260.000 |
  | P04 | 3.150 | R$ 1.890.000 | R$ 15.750 | R$ 1.134.000 |

  Filipe reage às quatro. Raniery aceita a P01, por isso o prompt dele não traz as demais; o validador confere isso.
- **Raniery, frase da marca:** na transcrição, "Traz, traz segurança e traz certeza do que vai ser bem feito, vai ser uma obra de arte" aparece como do entrevistador. A frase é do respondente.
- **Raniery, distância:** ele disse "pouco mais de 70 km", mas o book indica cerca de 28 km até o centro de Recife. A persona mantém a hipérbole ("às 5 da tarde vira 200 km") e não cita o número.
- **Raniery, nível de interesse na fala:** é a única exceção à regra de não pôr o interesse na fala. Quando perguntado no fim, ele responde "de médio pra alto"; o campo `interesse` continua ALTO.
- **Raniery e a marca:** antes do bloco de marcas, ele pode no máximo perguntar "é dos Brennand?", sem afirmar.
- **Anonimização (LGPD):**
  - Sobrenomes trocados.
  - Retirados: o título esportivo de Raniery (fica "pratica tiro com arco há anos"), o amigo influenciador e o país onde o filho estuda.
  - O perfil de carros que Filipe segue e os restaurantes são citados sem nome. O hotel vizinho ao terreno também não é nomeado.
  - O escritório e os clientes não são nomeados.
- **Linguagem:** sem "oxe", "visse" ou "arretado" forçados. Usam-se os marcadores reais das entrevistas: "Pronto,", "Veja,", "vuco", "de boa", "Poxa", "a preço de banana".
- **Não informado no book:** muro, regras de recuo e de construção, taxa de condomínio e prazo de entrega. As personas podem perguntar sobre esses pontos, mas nunca afirmam nada.
- **Guia de naturalidade:** `GUIA_Naturalidade_Persona_PLAENGE.md` não está no repositório. Foram aplicadas as regras da especificação e o padrão das fichas Fortaleza MM.

## Arquivos e integração

- **Fichas:** em `public/persona-md/recife_artesano/`.
- **Prompts:** em `src/lib/persona-prompts/recife_<n>_<nome>.txt`, idênticos aos blocos de role-playing das fichas.
- **Registro no app:**
  - Metadados em `src/lib/personas.ts`: contexto, rótulo "Recife — Artesano (lotes, Paiva)" e ordem.
  - Prompts registrados em `src/lib/personas.server.ts`.
  - Bloco "Empreendimento" no chat.
- **Avatares:** retratos fictícios fotorrealistas gerados no Runway e publicados pelo Lovable como `src/assets/persona-recife_<nome>.jpg.asset.json` (imports com `.url`). Os monogramas SVG provisórios foram removidos.

## Validação

`node scripts/validate-recife-artesano.mjs` carrega os módulos reais pelo Vite e confere:

- 2 personas no contexto, com o rótulo exato;
- contextos vizinhos intactos e IDs únicos;
- todos os prompts carregáveis, e cada ficha igual ao seu prompt;
- notas, preços e frases-chave de cada persona;
- regras de naturalidade e formato;
- ausência de sobrenomes reais e de dados identificáveis, na ficha e no prompt;
- ausência do "70 km" e de referências aos projetos similares;
- P01 como último valor no prompt de Raniery;
- isolamento de histórico entre MM e Recife.

Resultados desta entrega:

- **Validadores:** o novo passou (37 personas). Os de Fortaleza MM e Salvador Centro continuam passando.
- **`tsc --noEmit`:** passou.
- **ESLint dos arquivos alterados (`endOfLine: auto`):** passou nos arquivos novos e nos trechos alterados. A rota do chat tem 7 erros de formatação que já existiam no HEAD, fora do bloco novo, e não foram reformatados.
- **Build (`vite build`):** passou.
- **HTTP no servidor de desenvolvimento:** a galeria filtrada em `recife-artesano` mostra as 2 personas e nenhuma de outro contexto. As rotas de chat respondem 200 e mostram o bloco "Via Parque, Paiva". As fichas são servidas.
- **Testes conversacionais: pendentes.** `CLAUDE_API_KEY` não está configurada neste ambiente. Ter as regras no prompt não comprova o comportamento do modelo. Ainda é preciso conferir com o backend no ar:
  - JSON válido;
  - proporcionalidade das respostas;
  - ordem de apresentação;
  - evolução do interesse.
