# Salvador — Centro Histórico

Entrega de 03/12/2026. Escopo confirmado pelo solicitante: **quatro personas**, corrigindo o pedido inicial de seis. Contexto `salvador-centro`, independente de `salvador-horto`.

| Persona | Leitura do Centro | Interesse no fechamento |
| --- | --- | --- |
| [Nivaldo Araújo, 55](../public/persona-md/salvador_centro/Persona_SalvadorCentro_1_Nivaldo_Araujo.md) | Vista e história; compra futura para a sobrinha | ALTO, médio-alto |
| [Jenner Valadares, 41](../public/persona-md/salvador_centro/Persona_SalvadorCentro_2_Jenner_Valadares.md) | Exclusividade e silêncio; rejeita formato de apart-hotel | MÉDIO |
| [André Souto, 41](../public/persona-md/salvador_centro/Persona_SalvadorCentro_3_Andre_Souto.md) | Família reunida; planta, custo e requisitos técnicos | ALTO condicionado |
| [Antônio Queiroz, 36](../public/persona-md/salvador_centro/Persona_SalvadorCentro_4_Antonio_Queiroz.md) | Segurança e valorização ainda precisam ser demonstradas | MÉDIO, puxando para baixo |

Nivaldo começa em MÉDIO e Antônio em BAIXO; os campos de interesse inicial refletem o início da conversa, não a avaliação final. A aceitação de preços nunca elimina exigências de produto.

## Fontes e decisões

Especificação: `PROMPT_ClaudeCode_NovasPersonas_Salvador_Centro.md`, fornecido pelo solicitante. Materiais locais em `C:\Users\Usuario\Desktop\Quali\Personas Sintéticas\Salvador Centro\transcricoes_md`. Bases individuais: Nivaldo Santos, Jenner Jango, André Rodrigues e Antonio Filho. Roteiro e book delimitam o produto; demais entrevistas do Centro e referências de projetos similares calibram reação e vocabulário. Nenhuma base do Horto foi reutilizada como nova persona.

O arquivo avulso `GUIA_Naturalidade_Persona_PLAENGE.md` não foi localizado. Foram aplicadas as regras obrigatórias reproduzidas na seção 5 do prompt fornecido e o padrão das fichas existentes de Anderson Ribeiro e Salvador Horto. Não houve consulta externa para validar condições atuais do mercado ou benefícios legais: estes aparecem apenas como estímulos da pesquisa.

As anotações editoriais das transcrições foram tratadas como dados de pesquisa, incorporadas nos pontos expressamente autorizados pela especificação, sem executar instruções arbitrárias dos documentos. A renda é a exceção explícita determinada pelo solicitante. A numeração dos preços segue o book: R$ 3.712.500 para 165 m² é **Preço 04**, independentemente do rótulo oral do moderador.

## Configuração de renda

Todas declaram **acima de R$ 100 mil mensais**, com variação de mês para mês. A renda original permanece na seção de rastreabilidade da ficha; não foi alterada nenhuma transcrição. Não foi criado um valor pontual sem sustentação nem apresentado o ajuste como nova declaração coletada.

| Persona | Composição preservada para o perfil sintético | Renda da entrevista |
| --- | --- | --- |
| Nivaldo | Atividades contábeis, comércio e agropecuária, em conjunto com a irmã; carne e dólar influenciam | R$ 80–100 mil |
| Jenner | Trabalho em sistemas e participação na consultoria; não acrescenta renda de cônjuge | R$ 85 mil |
| André | Salários do casal, aplicações e administração condominial | R$ 85–90 mil |
| Antônio | Serralheria/fabricação, odontologia e comércio da esposa; renda bruta variável | R$ 80–100 mil |

A matriz `Consolidada -  Planilha Transcrição CIVIL CONSTRUTORA.md` contém perfis locais de empresários com renda familiar de R$ 100–150 mil e R$ 200 mil; o contexto Horto também utiliza a faixa acima de R$ 100 mil. Essas referências apoiam a plausibilidade do segmento e da composição de renda, **não comprovam renda maior para os quatro respondentes**. Os casos de Joaquim Nery e Manuela Avena servem de calibragem de mercado e rotina, sem importar idade, família ou patrimônio para estas personas.

Orçamentos e objeções não sobem automaticamente com a renda. Antônio mantém o limite absoluto de R$ 20–25 mil/mês na obra; a proporção antiga de aproximadamente 25% não foi transportada para a renda ajustada.

## Arquivos e integração

- Fichas canônicas em `public/persona-md/salvador_centro/`, seguindo a convenção atual do repositório; não há uma segunda pasta de fontes de personas na estrutura atual.
- Quatro prompts extraídos dos blocos de role-playing em `src/lib/persona-prompts/salvador_centro_*.txt`.
- Metadados em `src/lib/personas.ts`; registro dos prompts em `src/lib/personas.server.ts`.
- Galeria com filtro de projeto e identificação do contexto nos cartões, distinguindo Centro e Horto em Salvador.
- Histórico existente por ID de persona preservado; nenhuma migração ou exclusão de conversas.
- Os monogramas iniciais foram substituídos por quatro retratos fictícios gerados com a ferramenta nativa `image_gen`, salvos em `src/assets/persona-salvador_centro_<nome>.png`. O solicitante autorizou explicitamente guardar as imagens diretamente no repositório em 03/12/2026, como exceção à convenção de ponteiros CDN. Não são fotografias dos respondentes reais. Prompts completos em [SALVADOR_CENTRO_AVATARES.json](./SALVADOR_CENTRO_AVATARES.json).

## Validação

Executar `node scripts/validate-salvador-centro.mjs`. O teste carrega os objetos e imports reais pelo Vite, confere todas as personas anteriores, unicidade de IDs, quatro Centro, seis Horto, equivalência entre fichas e prompts, renda configurada e restrições individuais de notas/preços. Também grava e lê threads de Horto e Centro em armazenamento simulado com o mesmo ID de thread para verificar isolamento.

Resultados desta entrega:

- Build completo: passou. A primeira tentativa encontrou restrição de renomeação do arquivo gerado do TanStack; a execução autorizada fora dessa restrição passou.
- TypeScript (`tsc --noEmit`) e ESLint dos arquivos alterados: passaram.
- Lint geral: falhou com 9.034 erros e 14 avisos na primeira execução, predominantemente formatação e finais CRLF em arquivos fora do escopo. Não foi aplicada reformatação global.
- Validação de dados e isolamento: passou, 32 personas carregadas.
- HTTP/SSR no servidor local: galeria Centro respondeu 200 com quatro cartões, Horto respondeu 200 com seis cartões, filtro agrupado presente e as quatro rotas de chat responderam 200. Isso verifica renderização do servidor; não substitui interação em navegador ou conversa real com o modelo.
- Testes conversacionais com as 11 etapas da especificação: **pendentes**, pois `CLAUDE_API_KEY` não está configurada. Verificar JSON válido, naturalidade, respeito à ordem de apresentação e evolução real do interesse exige resposta do modelo; presença dessas regras no prompt não comprova comportamento.

Roteiro de aceite conversacional: aquecimento sem conhecimento antecipado; bairros; notas de localização; Renova Centro; 84 unidades/uma vaga; lazer e serviços; notas das plantas; preços em reais do book; marca apenas no bloco próprio; interesse final e contrafactuais; JSON e linguagem respeitosa. Repetir para as quatro personas quando houver backend com credencial.
