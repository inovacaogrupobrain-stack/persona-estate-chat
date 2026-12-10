# Fortaleza — Mota Machado (vertical, R. Otacílio Mota · Luciano Cavalcante)

Entrega de 10/12/2026. Projeto **MOTA MACHADO – PESQUISA QUALITATIVA (Otacílio) – FORTALEZA – CE – 01679/2026**.

O produto é um residencial vertical na R. Otacílio Mota, 120, Engenheiro Luciano Cavalcante, perto da Unifor e da Av. Washington Soares:

- 2 torres de 17 pavimentos, 6 apartamentos por andar, 204 unidades;
- 136 unidades de 55,2 m² (2 suítes, 1 vaga) e 68 de 69,5 m² (2 suítes + 1 dormitório, 2 vagas);
- tabela de R$ 18 / 17 / 16 mil por m², com 10% de sinal, 30% em 42 mensais e 60% no repasse.

As personas ficam no contexto novo `fortaleza-mm-otacilio`. Os contextos `fortaleza-mm-joaocordeiro`, `fortaleza-bld` e `aquiraz` não foram alterados.

| Persona | Base | Leitura central | Interesse |
| --- | --- | --- | --- |
| [Sinclair Moreira, 61](../public/persona-md/fortaleza_mm_otacilio/Persona_FortalezaMMOtacilio_1_Sinclair_Moreira.md) | Sinclair (estudo B), idade ajustada | Localização nota 7, "praticamente do lado de casa", mas não é o upgrade que buscava; teto perto de R$ 1 mi; conversa a R$ 1,112 mi com mensais diluídas | MÉDIO |
| [Mirele Castelo, 38](../public/persona-md/fortaleza_mm_otacilio/Persona_FortalezaMMOtacilio_2_Mirele_Castelo.md) | Mirele (estudo B) | Nota 7, "não é o central que eu queria"; a 55,2 m² é exatamente o que procura; fecha a R$ 883 mil | ALTO |

As duas cobrem as duas plantas e duas posturas de preço opostas.

## Fontes e decisões

- **Especificação:** `PROMPT_ClaudeCode_NovasPersonas_Fortaleza_MM_Otacilio.md`, fornecida pelo solicitante.
- **Materiais:** `C:\Users\Usuario\Desktop\Personas Sintéticas Quali\Fortaleza - MM Otacílio\transcricoes_md` (roteiro, book e `projetos_similares/`).
- **Sem transcrições do Otacílio.** As personas partem do estudo B (R. Antônio Augusto, Aldeota), o mais parecido. Perfil, tom, preferências e âncoras de preço vêm da transcrição. A reação ao produto Otacílio foi calibrada por analogia e está marcada como **[calibrado]** no bloco "Bases nas Entrevistas Reais" de cada ficha.
- **Ajuste de idade (Sinclair):** 55 → 61 anos, para cobrir o pedido de entrevistados acima de 60 do roteiro. O único respondente 60+ da base já é a persona Marco Antônio Prado, do João Cordeiro. A renda fica em ~R$ 32 mil, dentro da faixa de "28 a 33 mil" que ele declarou.
- **Produto do estudo B:** nenhuma persona cita a R. Antônio Augusto nem itens que só existiam lá (crioterapia, rooftop, quadra recreativa, minimercado) como se os tivesse visto. Quadra e mercadinho aparecem só como desejo próprio.
- **Linguagem:** sem adjetivos depreciativos sobre bairros (Messejana, Guararapes e outros) nem comentários sobre a pesquisa.
- **Guia de naturalidade:** `GUIA_Naturalidade_Persona_PLAENGE.md` não está no repositório. Foram aplicadas as regras da seção 5 da especificação.

## Arquivos e integração

- **Fichas:** em `public/persona-md/fortaleza_mm_otacilio/`.
- **Prompts:** em `src/lib/persona-prompts/fortalezammotacilio_<n>_<nome>.txt`, idênticos aos blocos de role-playing das fichas.
- **Registro no app:**
  - Metadados em `src/lib/personas.ts`: contexto, rótulo e ordem.
  - Prompts registrados em `src/lib/personas.server.ts`.
  - Bloco "Empreendimento" no chat.
- **Galeria e histórico:** a galeria agrupa por contexto, e o histórico é guardado por ID de persona, então cada persona abre uma conversa separada.
- **Avatares:** retratos fotorrealistas no CDN, com ponteiros `src/assets/persona-fortalezammotacilio_<nome>.jpg.asset.json`.

## Validação

`node scripts/validate-fortaleza-mm-otacilio.mjs` carrega os módulos reais pelo Vite e confere:

- 2 personas no contexto, com o rótulo exato;
- contextos vizinhos intactos (João Cordeiro, BLD, Pituba, Recife);
- IDs únicos e todos os prompts carregáveis;
- cada ficha igual ao seu prompt e marcada com [calibrado];
- notas, preços e frases-chave de cada persona;
- regras de formato e de naturalidade;
- ausência de sobrenomes reais, do nome da moderadora e de números e itens do produto do estudo B;
- ajuste de idade documentado na ficha do Sinclair;
- isolamento de histórico entre João Cordeiro e Otacílio.

Resultados desta entrega:

- **Validadores:** o novo passou (42 personas). Os de Salvador Pituba, Recife, Fortaleza MM e Salvador Centro continuam passando.
- **`tsc --noEmit`:** passou.
- **ESLint dos arquivos alterados:** passou. Na rota do chat, só restam os 7 erros de formatação que já existiam.
- **Build:** passou.
- **HTTP no servidor de desenvolvimento:** a galeria filtrada em `fortaleza-mm-otacilio` mostra as 2 personas e nenhuma do João Cordeiro. As rotas de chat das novas personas e a de Marco Antônio Prado respondem 200. O bloco "Empreendimento" aparece no chat.
- **Testes conversacionais (seção 7 da especificação): pendentes.** `CLAUDE_API_KEY` não está configurada neste ambiente.
