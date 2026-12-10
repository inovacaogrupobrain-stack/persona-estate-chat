# Roadmap — Persona Estate Chat (PLAENGE)

> Etapas realizadas, etapas futuras e milestones do produto.
> Detalhes técnicos e análise completa em [DESENVOLVIMENTO.md](./DESENVOLVIMENTO.md).

Última atualização: 2026-11-12

Legenda: ✅ concluído · 🔄 em andamento · ⏳ planejado

---

## Etapas Realizadas ✅

- ✅ **Vitória da Conquista, Candeias (VCA, condomínio horizontal) — quatro personas (2026-12-10)** — Pedro Valadares (49, investidor, BAIXO por momento de vida), Rosa Maria Caldeira (52, downsizing, MÉDIO), Laura Meireles (36, ALTO) e Rodrigo Santana (37, marido da respondente Fernanda, ALTO) integrados no novo contexto `vitoriaconquista-vca`, separado de `vitoria-mivita`. Renda de Pedro e Rosa Maria e idade de Laura ajustadas ao filtro do roteiro; preços do book prevalecem sobre a leitura do moderador. Monogramas SVG provisórios. Validador próprio, tsc, lint dos trechos alterados, build e checagem HTTP passaram; teste conversacional depende de `CLAUDE_API_KEY`. Detalhes em [VITORIA_CONQUISTA_VCA.md](./VITORIA_CONQUISTA_VCA.md).

- ✅ **Fortaleza Otacílio, Luciano Cavalcante (Mota Machado) — duas personas (2026-12-10)** — Sinclair Moreira (61, Guararapes, MÉDIO; idade ajustada de 55 para cobrir o pedido de 60+) e Mirele Castelo (38, Messejana, de aluguel, ALTO) integrados no novo contexto `fortaleza-mm-otacilio`, sem alterar `fortaleza-mm-joaocordeiro`. Sem transcrições do Otacílio: as personas partem do estudo B (R. Antônio Augusto), e a reação ao produto está marcada como [calibrado]. Retratos fotorrealistas no CDN (ponteiros `.jpg.asset.json`). Validador próprio, tsc, lint dos trechos alterados, build e checagem HTTP passaram; teste conversacional depende de `CLAUDE_API_KEY`. Detalhes em [FORTALEZA_MM_OTACILIO.md](./FORTALEZA_MM_OTACILIO.md).

- ✅ **Salvador Pituba, antigo Correios (Moura Dubeux) — três personas (2026-12-10)** — Carlos Eduardo Gusmão (44, ALTO), André Pinho (42, MÉDIO; mesmo respondente de André Souto, sem herdar fatos dele) e Mariana Lordelo (36, ALTO; composição de três entrevistadas com base em Natália) integrados no novo contexto `salvador-pituba`, sem alterar `salvador-horto` e `salvador-centro`. Corrigidos o deslize de escala do preço de Carlos e os erros de transcrição e do moderador. Retratos fotorrealistas no CDN (o validador exige). Validador próprio, tsc, lint dos trechos alterados, build e checagem HTTP passaram; teste conversacional depende de `CLAUDE_API_KEY`. Detalhes em [SALVADOR_PITUBA.md](./SALVADOR_PITUBA.md).

- ✅ **Recife Artesano, lotes no Paiva — duas personas (2026-12-10)** — Filipe Arruda (33, Boa Viagem, 1ª moradia, MÉDIO) e Raniery Wanderley (44, Casa Forte, quer morar no Paiva, ALTO) integrados no novo contexto `recife-artesano`. Tabela P01–P04 do lote de 600 m² preservada; Raniery para na P01. Corrigidos a fala de marca mal rotulada e o "70 km" de Raniery; dados identificáveis anonimizados. Retratos fotorrealistas publicados no CDN como `.jpg.asset.json`, imports com `.url` e monogramas SVG removidos. Validador próprio, tsc, lint dos trechos alterados, build e checagem HTTP passaram; teste conversacional depende de `CLAUDE_API_KEY`. Detalhes em [RECIFE_ARTESANO.md](./RECIFE_ARTESANO.md).

- ✅ **Fortaleza Mota Machado, R. João Cordeiro — três personas (2026-12-10)** — Cassiano Rolim (45, plantas maiores, MÉDIO), Marco Antônio Prado (67, acima de 60, MÉDIO) e Rayssa Pinheiro (36, plantas menores, ALTO) integrados no novo contexto `fortaleza-mm-joaocordeiro`, separado de `fortaleza-bld` e `aquiraz`. Rayssa tem idade e renda ajustadas à cota. Retratos fotorrealistas publicados como `persona-<nome>.jpg.asset.json` no CDN, imports com `.url` e monogramas SVG provisórios removidos. Validador próprio, tsc, lint dos arquivos alterados, build e checagem HTTP passaram; teste conversacional depende de `CLAUDE_API_KEY`. Detalhes em [FORTALEZA_MM_JOAOCORDEIRO.md](./FORTALEZA_MM_JOAOCORDEIRO.md).

- ✅ **Salvador Centro — avatares (2026-12-03)** — quatro retratos fictícios gerados e conectados às personas, substituindo monogramas. PNGs salvos diretamente em `src/assets/` por preferência explícita do solicitante. Prompts e decisão de armazenamento registrados na documentação do contexto; dados e prompts de atuação preservados.

- ✅ **Salvador Centro — quatro personas (2026-12-03)** — Nivaldo Araújo, Jenner Valadares, André Souto e Antônio Queiroz integrados em `salvador-centro`, com fichas e prompts próprios, filtro de projeto na galeria e renda sintética acima de R$ 100 mil conforme pedido. Fontes, ajuste de renda, monogramas provisórios e limites de validação documentados em [SALVADOR_CENTRO.md](./SALVADOR_CENTRO.md). Build, verificação de objetos e isolamento de histórico realizados; teste conversacional depende de `CLAUDE_API_KEY`.

- ✅ **Fortaleza/BLD — retratos e conferência (2026-11-12)** — sete retratos fictícios fotorrealistas 1280×960 publicados como `persona-<nome>.jpg.asset.json`, imports com `.url` e SVGs provisórios removidos. Galeria `/personas` conferida com as sete personas em Fortaleza/CE; resposta real de Anderson Moreira recebida como JSON com `fala` e `interesse`, com somente a fala no balão e interesse separado na interface. Imagens validadas em 1280px e 625px sem erros de execução. IDs, contextos, prompts, fichas e fluxo de chat preservados. Verificação Git limitada às referências locais: fetch/pull não executados por restrição do ambiente; `secondary` sem referência disponível.

- ✅ **Pesquisa qualitativa** — 19 entrevistas com potenciais compradores (transcrições originais removidas em 2026-07-28 junto com a POC legada; síntese já incorporada nas personas).
- ✅ **Síntese de personas** — 3 personas sintéticas (Renato, Claudia, Rodrigo) com critérios, objeções e prompts.
- ✅ **POC inicial** — backend Express + frontend React separados (removida do disco em 2026-07-28; app atual roda inteiramente via Lovable a partir deste repositório).
- ✅ **Migração para app principal** — TanStack Start/Router + React 19 + Vite + Tailwind v4.
- ✅ **API server-side** — `/api/chat` (streaming SSE) e `/api/evaluate` (relatório JSON).
- ✅ **Chave de API protegida** — movida para `CLAUDE_API_KEY` server-side (não mais hardcoded no cliente).
- ✅ **Chat com streaming progressivo** — render da `fala` em tempo real a partir de JSON parcial.
- ✅ **Nível de interesse dinâmico** — automático por resposta + override manual.
- ✅ **Anexos** — colar/arrastar imagem e PDF (base64) para a conversa.
- ✅ **Múltiplas threads** por persona, persistidas em localStorage.
- ✅ **Relatório de avaliação** — resumo, interesse final, objeções, pontos positivos, próximos passos.
- ✅ **Exportar transcrição** em Markdown e modo debug (modelo/tokens).
- ✅ **Remoção das "Sugestões para começar"** do estado vazio do chat.
- ✅ **Documentação** — `docs/DESENVOLVIMENTO.md` e `docs/ROADMAP.md`.
- ✅ **Hardening parcial (M1)** — model id atualizado, `forcedInterest` validado, limite de payload, erros genéricos ao cliente, `saveThreads` com try/catch, banner de erro com dismiss, `ErrorComponent` com stack trace em dev.
- ✅ **Múltiplos anexos por mensagem** — colar/arrastar/selecionar até 5 imagens (ou PDF) numa mesma mensagem, com miniaturas removíveis individualmente.
- ✅ **Recuperação automática de cota do localStorage** — ao estourar a cota, remove base64 de anexos de threads antigas (mantendo o texto) e tenta salvar de novo; corrige perda de histórico relatada por usuários.
- ✅ **Segundo empreendimento (Novo Mandara — Porto das Dunas/CE)** — 4 novas personas (Sérgio, Henrique, Ester, Paula) com campo `context: "aquiraz"`, isoladas das personas PLAENGE (`context: "plaenge"`); seletor agrupado por contexto (`<optgroup>`); troca entre contextos diferentes abre thread nova automaticamente, sem modal.
- ✅ **Terceiro contexto (Presidente Prudente/SP)** — 2 novas personas (Anderson Ribeiro e Sérgio Marmuro) com campo `context: "prudente"`, prompts e fichas markdown próprias, agrupadas no seletor de personas.
- ✅ **Ajuste de naturalidade das 7 personas existentes à época (2026-07-29)** — correção de 5 críticas de analistas: excesso de perguntas por resposta, racionalização excessiva/baixa carga emocional, tom de consultor em vez de consumidor, ausência de imprevisibilidade e baixa diferenciação de estilo entre interesse MÉDIO e BAIXO. Ver detalhe em DESENVOLVIMENTO.md.
- ✅ **Correção do HTTP 413 com múltiplos anexos (2026-07-30)** — imagens são sempre reconvertidas para JPEG (mesmo sem precisar de redimensionamento) e `/api/chat`/`/api/evaluate` só recebem os anexos binários dos 2 turnos mais recentes da thread, evitando que o payload cresça a cada turno até estourar o limite de corpo da hospedagem.
- ✅ **Galeria por cidade e retratos realistas (2026-09-11)** — filtro de cidade compartilhável pela URL e substituição das quatro ilustrações mais recentes por retratos fotorrealistas.
- ✅ **Layout padrão BRAIN Qualitativa (2026-11-11)** — app adaptado a [LAYOUT_BRAIN_QUALITATIVA.md](./LAYOUT_BRAIN_QUALITATIVA.md): sidebar global (logo + "Qualitativa", busca Ctrl + K, menu recolhível com estado salvo, tema claro/escuro), Início por objetivo (hero, filtro de perfil, jornada "Conduzir entrevistas simuladas" com cards por cidade), galeria movida para `/personas` (links antigos `/?city=` redirecionam) e chat com a ficha da persona à direita. Perfis ficam preparados em `src/lib/navigation.tsx`, mas todos veem tudo até existir login (M3).

---

## Etapas Futuras ⏳

### Segurança (prioridade máxima)
- ✅ Rate-limiting em memória por IP/rota nos endpoints `/api/chat` e `/api/evaluate`.
- 🔄 Autenticação simples por token opcional (`PERSONA_API_TOKEN` + header `X-Persona-Api-Token`) implementada; ainda falta autenticação real por sessão/usuário.
- ⏳ Rotacionar a chave Anthropic que estava exposta no `.env` da POC legada (o arquivo local foi removido em 2026-07-28, mas isso não invalida a chave — a rotação no console Anthropic ainda não foi feita).
- ✅ Validar `forcedInterest` contra lista fechada e limitar tamanho do payload.
- ✅ Mensagens de erro genéricas ao cliente; log detalhado só no servidor.

### Robustez & Performance
- ✅ `try/catch` em `saveThreads` (tratar `QuotaExceededError`; aviso na UI).
- ✅ `saveThreads` recupera de cota estourada removendo anexos antigos e tentando salvar de novo (não perde mais histórico de texto).
- ✅ Imagens redimensionadas (máx. 1600px, JPEG 85%) antes do base64, reduzindo o crescimento do localStorage.
- ⏳ Memoizar `MessageBubble` para evitar re-render da lista no streaming.
- ⏳ Tirar base64 de anexos do localStorage de vez (IndexedDB ou só metadados) — a recuperação automática mitiga, mas não elimina a causa raiz.
- ⏳ Autoscroll inteligente (só quando perto do fim).
- ✅ Atualizar model id para `claude-sonnet-4-6`.

### Produto & UX
- ⏳ Acessibilidade: revisão completa de `aria-label` e navegação por teclado.
- ✅ Banner de erro dispensável (botão ✕).
- ✅ Anexar múltiplas imagens (até 5) numa mesma mensagem, com remoção individual.
- ⏳ Feedback de limite de anexo ao ultrapassar cota.
- ⏳ Persona admin: criar/editar personas e prompts sem mexer no código.
- ⏳ Painel de comparação entre personas e histórico de avaliações.

### Plataforma
- ⏳ Backend de persistência (substituir localStorage por banco) com contas de usuário.
- ⏳ Telemetria de uso e custo de tokens por sessão.
- ⏳ Deploy com variáveis de ambiente gerenciadas e observabilidade.

---

## Milestones Principais

### M1 — Hardening da POC 🔄
Tornar a POC atual segura e estável para uso interno/demonstração.

Concluído neste milestone:
- ✅ `forcedInterest` validado; limite de payload 20 MB; erros genéricos ao cliente.
- ✅ `saveThreads` com try/catch; banner de erro dispensável; model id `claude-sonnet-4-6`.
- ✅ `ErrorComponent` exibe stack trace em modo DEV.

Pendente para fechar o M1:
- 🔄 Auth + rate-limit nos endpoints: mitigação inicial entregue com token opcional e rate-limit em memória; falta login/sessão para fechar o risco em produção.
- ⏳ Rotação da chave Anthropic exposta no `.env` da POC legada (arquivo removido do disco, chave ainda não rotacionada).

**Critério de pronto:** endpoints protegidos por autenticação real/sessão em produção e UI sem travamentos conhecidos.

### M2 — Qualidade de Produto ⏳
Elevar a experiência de entrevista e a confiabilidade dos dados.
- Acessibilidade, tratamento de erros, feedback de anexos.
- Histórico de avaliações e exportação consolidada.
- **Critério de pronto:** fluxo de entrevista completo, acessível e auditável.

### M3 — Plataforma Multiusuário ⏳
Sair do armazenamento local e suportar times.
- Contas, persistência em banco, permissões.
- Telemetria de uso/custo.
- **Critério de pronto:** múltiplos usuários com dados isolados e métricas de custo.

### M4 — Escala de Personas ⏳
Tornar a criação de personas um processo de produto, não de engenharia.
- Admin de personas/prompts, versionamento, pipeline a partir de novas entrevistas.
- **Critério de pronto:** nova persona publicada sem deploy de código.
