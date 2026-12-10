# Vitória da Conquista — VCA (condomínio horizontal, Candeias)

Entrega de 10/12/2026. Projeto **VCA – Pesquisa Qualitativa Vitória da Conquista/BA – 00989/2026**.

O produto é um condomínio horizontal de casas de alto padrão na Av. Dário Ciacci, 680, Candeias, em frente ao campus Anísio Teixeira da UFBA:

- 180 casas; a implantação cita 200, 280 e 350 m²;
- plantas apresentadas de 264 m² (4 suítes, 3 vagas) e 411 m² (5 suítes, 4 vagas), sobrados sem quarto social no térreo;
- lazer com redário, fireplace, quadra de areia e saibro, lago e piscina de raia; sem academia, salão, gourmet ou área infantil;
- tabela de R$ 2.851.200 a R$ 4.973.100, com 10% de entrada e 90% em 80 ou 100 mensais.

As personas ficam no contexto novo `vitoriaconquista-vca`, separado de `vitoria-mivita` (Vitória/ES), que não foi alterado.

| Persona | Base | Leitura central | Interesse |
| --- | --- | --- | --- |
| [Pedro Valadares, 49](../public/persona-md/vitoria_conquista/Persona_VitoriaConquista_1_Pedro_Valadares.md) | Pedro, renda ajustada | Investidor, prefere alugar; 180 casas é muito; R$ 4.521.000 é o teto; interesse baixo por momento de vida | BAIXO |
| [Rosa Maria Caldeira, 52](../public/persona-md/vitoria_conquista/Persona_VitoriaConquista_2_RosaMaria_Caldeira.md) | Rosa Maria, renda ajustada | Downsizing; adora a área comum; quarto no térreo para a mãe; não descarta R$ 4,97 mi, mas o fluxo não encaixa | MÉDIO |
| [Laura Meireles, 36](../public/persona-md/vitoria_conquista/Persona_VitoriaConquista_3_Laura_Meireles.md) | Laura (+ Fernanda), idade definida | Sai do apartamento com o bebê; trava no quarto dos pais e no acabamento, não no preço | ALTO |
| [Rodrigo Santana, 37](../public/persona-md/vitoria_conquista/Persona_VitoriaConquista_4_Rodrigo_Santana.md) | Marido da Fernanda | Louco pelo lago; prefere casa térrea; R$ 3.484.800 condizente; pergunta o juro antes de tudo | ALTO |

## Fontes e decisões

- **Especificação:** `PROMPT_ClaudeCode_NovasPersonas_VitoriaConquista_VCA.md`, fornecida pelo solicitante.
- **Materiais:** `C:\Users\Usuario\Desktop\Personas Sintéticas Quali\Vitória da Conquista\transcricoes_md` (roteiro, book e 4 transcrições: Pedro, Rosa Maria, Laura e Fernanda).
- **Ajustes deliberados**, registrados em cada ficha. Notas, preços, metragens e interesse não foram alterados.
  - Pedro: renda ~R$ 50 mil → R$ 90 mil familiar.
  - Rosa Maria: renda R$ 50–60 mil → R$ 85 mil familiar.
  - Laura: idade não informada → 36 anos.
  - Rodrigo: persona construída a partir do marido da respondente Fernanda (29 anos, abaixo do filtro), com 37 anos. O pedido era de 2 homens e 2 mulheres, e só um homem foi entrevistado.
- **Preços:** valem os do book. O moderador leu "R$ 4.913.100" e "R$ 4.520.000" em duas entrevistas.
- **Nomes reais:** sobrenomes trocados, arquitetas citadas e o nome do consultor ficam fora dos prompts. A incorporadora Andrade Borré fica como referência de mercado, conforme a especificação.
- **by Yoo:** aparece como "Bayou" nas transcrições. Ninguém conhece; Rodrigo "já ouviu o nome".
- **Guia de naturalidade:** `GUIA_Naturalidade_Persona_PLAENGE.md` não está no repositório. Foram aplicadas as regras da seção 5 da especificação.

## Arquivos e integração

- **Fichas:** em `public/persona-md/vitoria_conquista/`.
- **Prompts:** em `src/lib/persona-prompts/vitoriaconquista_<n>_<nome>.txt`, idênticos aos blocos de role-playing das fichas.
- **Registro no app:** metadados, rótulo e ordem em `src/lib/personas.ts`; prompts em `src/lib/personas.server.ts`; bloco "Empreendimento" no chat.
- **Galeria e histórico:** a galeria já agrupa por contexto (optgroup), e o histórico é guardado por ID de persona, então cada persona abre uma conversa separada.
- **Avatares:** monogramas SVG provisórios em `src/assets/persona-vitoriaconquista_<nome>.svg`, até os retratos irem para o CDN.

## Validação

`node scripts/validate-vitoriaconquista-vca.mjs` carrega os módulos reais pelo Vite e confere:

- 4 personas no contexto, com o rótulo exato;
- contextos vizinhos intactos, inclusive `vitoria-mivita`;
- cada ficha igual ao seu prompt, com o ajuste documentado;
- notas, preços e frases-chave de cada persona;
- regras de formato e de naturalidade;
- ausência de sobrenomes reais, arquitetas, "Bayou" e preços lidos errados;
- isolamento de histórico entre contextos.

Resultados desta entrega:

- **Validadores:** o novo passou (46 personas). Os outros cinco continuam passando.
- **`tsc --noEmit`:** passou.
- **ESLint:** passou nos arquivos alterados. Na rota do chat, só restam os 7 erros de formatação que já existiam.
- **Build:** passou.
- **HTTP:** as 4 rotas de chat respondem 200, a ficha é servida, a galeria filtrada mostra só as 4 personas e o bloco "Empreendimento" aparece.
- **Pendente:** as simulações da seção 7 da especificação dependem de `CLAUDE_API_KEY`, que não está configurada aqui. Os contratos do validador conferem que cada resposta esperada está no prompt, mas não o que o modelo de fato responde.
