# Fortaleza — Mota Machado (vertical, R. João Cordeiro)

Entrega de 10/12/2026. Projeto **MOTA MACHADO – PESQUISA QUALITATIVA (JOÃO CORDEIRO) – FORTALEZA – CE – 01679/2026**. Produto: torre única, 27 pavimentos, 92 apartamentos, 4 por andar, R. João Cordeiro, 655 – Meireles. Contexto novo `fortaleza-mm-joaocordeiro`, independente de `fortaleza-bld` (lotes, Praia do Futuro II) e de `aquiraz` (Marquise, Porto das Dunas).

| Persona | Cota | Leitura central | Interesse |
| --- | --- | --- | --- |
| [Cassiano Rolim, 45](../public/persona-md/fortaleza_mm/Persona_FortalezaMM_1_Cassiano_Rolim.md) | Plantas maiores | Mora a 2 quadras; localização nota 5; recusa R$ 20/19/18 mil/m² | MÉDIO |
| [Marco Antônio Prado, 67](../public/persona-md/fortaleza_mm/Persona_FortalezaMM_2_MarcoAntonio_Prado.md) | Acima de 60 | Raciocina em R$/m²; senta à mesa na T3 (R$ 17 mil/m² sem acabamento) | MÉDIO |
| [Rayssa Pinheiro, 36](../public/persona-md/fortaleza_mm/Persona_FortalezaMM_3_Rayssa_Pinheiro.md) | Plantas menores | Primeiro imóvel; ama o lazer; R$ 1,296 mi no 72 m² fecha mais fácil | ALTO |

Marco e Rayssa discordam de propósito sobre o minimercado (contra / muito importante). Cassiano e Rayssa preferem a fachada clara; Marco, a escura. Os três preferem a tipologia 72 + 97.

## Fontes e decisões

Especificação: `PROMPT_ClaudeCode_NovasPersonas_Fortaleza_MM_JoaoCordeiro.md`, fornecido pelo solicitante. Materiais locais em `C:\Users\Usuario\Desktop\Personas Sintéticas Quali\Fortaleza - MM João Cordeiro\transcricoes_md`. Bases individuais: Cassiano (complemento Thiago), Marco (complemento Carlos) e Rayssa. Roteiro e book delimitam o produto. A pasta `projetos_similares` é de outros empreendimentos Mota Machado e serviu só para calibrar tom; nenhum perfil foi importado dela.

- **Rayssa — ajuste de cota:** respondente real com 30 anos e ~R$ 50 mil; persona com 36 anos e ~R$ 45 mil para cobrir a cota de plantas menores. Opiniões, notas e preços preservados. Documentado na ficha.
- **Duas rodadas de preço:** Cassiano reage à 1ª rodada (R$ 20/19/18 mil/m², sem distinção de acabamento); Marco e Rayssa à 2ª (com/sem acabamento). Cada prompt instrui a reagir pelo R$/m² equivalente se o moderador mostrar a outra rodada.
- **Marco, 97 m² na T3:** a moderadora citou oralmente valores divergentes; o prompt usa a tabela (R$ 1.940.000 com / R$ 1.649.000 sem).
- **Linguagem:** a referência de Cassiano ao trecho da Praia de Iracema foi reescrita como vida noturna e insegurança à noite. Excluídos os comentários dos respondentes sobre a própria pesquisa. A estimativa de frota elétrica citada por Cassiano não é tratada como dado.
- **EDGE:** nenhum respondente foi perguntado. Cada prompt traz uma reação coerente com o perfil, sem percentual inventado.
- `GUIA_Naturalidade_Persona_PLAENGE.md` não está no repositório; foram aplicadas as regras da seção 5 da especificação e o padrão das fichas existentes (Anderson Moreira, Fortaleza/BLD).

## Arquivos e integração

- Fichas em `public/persona-md/fortaleza_mm/`.
- Prompts extraídos dos blocos de role-playing em `src/lib/persona-prompts/fortalezamm_<n>_<nome>.txt`, idênticos às fichas.
- Metadados em `src/lib/personas.ts` (novo contexto, rótulo e ordem); prompts registrados em `src/lib/personas.server.ts`; bloco "Empreendimento" no chat.
- A galeria já agrupa projetos por `optgroup`; o histórico é guardado por ID de persona, então trocar de persona/contexto abre conversa separada.
- Avatares: monogramas SVG provisórios em `src/assets/persona-fortalezamm_<nome>.svg`. Retratos definitivos devem seguir a convenção de ponteiros CDN `.jpg.asset.json` (upload pelo Lovable).

## Validação

`node scripts/validate-fortaleza-mm.mjs` carrega os módulos reais pelo Vite e confere: 3 personas no contexto, rótulo exato, contextos vizinhos intactos, IDs únicos, todos os prompts carregáveis, ficha = prompt, notas, preços e frases-chave de cada persona, regras de naturalidade, ausência de sobrenomes reais e de falas excluídas, e isolamento de histórico entre BLD e MM.

Resultados desta entrega:

- Validador novo: passou (35 personas carregadas). Validador de Salvador Centro: continua passando.
- `tsc --noEmit`: passou. ESLint dos arquivos alterados, com `endOfLine: auto`: passou. O lint geral acusa `␍` em todo arquivo por causa do checkout com `core.autocrlf=true` e problemas de formatação já existentes; nada foi reformatado fora do escopo.
- Build (`vite build`): passou.
- HTTP no servidor de desenvolvimento: galeria com filtro `fortaleza-mm-joaocordeiro` mostra as 3 personas e nenhuma do BLD; filtro BLD não mostra as novas; `optgroup` presente; rotas de chat das 3 novas e de personas anteriores respondem 200; fichas servidas.
- **Testes conversacionais (seção 7 da especificação): pendentes.** `CLAUDE_API_KEY` não está configurada neste ambiente. Presença das regras no prompt não comprova comportamento do modelo: JSON válido, proporcionalidade, ordem de apresentação e evolução do interesse precisam ser conferidos com o backend no ar.
