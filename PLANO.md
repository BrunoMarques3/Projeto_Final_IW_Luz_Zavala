# Plano de trabalho — Projeto Final de Interfaces Web

**Projeto:** Luz de la Rosa
**Modalidade:** individual
**Objetivo:** solução intermédia do enunciado; avançada apenas se sobrar tempo
**Última atualização:** 10/12/2026
**Estado do documento no repositório local:** presentes na raiz do repositório e integrados em `main` e `develop`, conforme confirmado pelo Bruno.

## Estado conhecido

- `frontend/` com React + Vite; dependências instaladas. `npm run lint` passou e `npm audit` indicou zero vulnerabilidades após correção do lockfile.

- ESLint selecionado; Vite DevTools não instalado.

- Primeiro `git push` para `main` realizado.

- O site antigo continua publicado e deve permanecer separado.

- Backend inicializado em `backend/`; Express `5.3.0` e `better-sqlite3` `13.2.0` instalados. `GET /api/health` e `GET /api/terapias` testados; o segundo devolve terapia e categoria em JSON. As tabelas e os dados de teste persistem após reiniciar o servidor. Restantes endpoints, autenticação e novo deploy Netlify ainda não implementados.

- Ambiente confirmado pelo Bruno em 09/12/2026: Node.js `v24.21.0` e npm `11.19.0`.

## Regras para cada passo

1. Fazer apenas um passo de cada vez.

1. Antes de qualquer alteração de código, explicar brevemente o que será feito e porquê, e esperar pelo OK do Bruno.

1. Após implementar, explicar cada ficheiro novo/alterado, como executar e como testar manualmente.

1. Terminar o passo com três perguntas de compreensão e uma mensagem de commit sugerida. O commit é feito pelo Bruno.

1. Não avançar sem confirmação do Bruno.

1. Não adicionar dependências sem pedir autorização e justificar a necessidade.

1. Se um erro não ficar resolvido após duas tentativas, parar, explicar a hipótese e pedir a informação em falta.

1. Atualizar este plano e `DECISOES.md` no início/fim dos passos relevantes. O relatório académico não será escrito pelo assistente; manter apenas o registo de decisões.

## Fase 1 — teste de ponta a ponta

**Data-alvo: 09/12/2026**

- [x] **1.1 — Confirmar ambiente Node.js.** Verificado no terminal do WebStorm em 09/12/2026: Node.js `v24.21.0` e npm `11.19.0`.

- [x] **1.2 — Preparar pasta e configuração do backend.** Criados `backend/` e `backend/package.json` com `npm init -y` em 09/12/2026; não foram instaladas dependências.
- [x] **1.3 — Primeiro endpoint.** Criado `backend/index.js` com a rota `GET /api/health`; script `npm start` configurado e resposta JSON testada em `http://localhost:3000/api/health` em 09/12/2026. A rota `/` não está definida e responde `Cannot GET /`, como esperado.

- [x] **1.4 — Ligar SQLite.** Instalado `better-sqlite3` `13.2.0`; criado `backend/database.js` para abrir `backend/database.sqlite`, ativar chaves estrangeiras e criar as tabelas `categorias` e `terapias` com relação 1:N. `backend/index.js` carrega a ligação; tabelas e rota health verificadas. `backend/database.sqlite` está excluído pelo `.gitignore`.

- [x] **1.5 — Dados de exemplo.** Criado `backend/inserir_dados.js` e o script npm `dados`; inseridas duas categorias e duas terapias de teste. Uma verificação impede duplicados. A consulta JOIN confirmou a relação e a persistência após reiniciar o servidor.

- [x] **1.6 — Leitura de terapias.** Implementada em `backend/index.js` a rota `GET /api/terapias`, com consulta SQL `JOIN` entre `terapias` e `categorias`. Testada em `http://localhost:3000/api/terapias`; devolveu as duas terapias com as respetivas categorias.

- [x] **1.7 — Cliente API do frontend.** Criado `frontend/src/services/api.js` com `getTerapias()`, usando `fetch`, verificação de `response.ok` e conversão para JSON. `npm run lint` passou; após `npm audit fix`, `npm audit` indicou zero vulnerabilidades.

- [x] **1.8 — Primeiro fluxo completo.** O React chama `getTerapias()` através de `frontend/src/services/api.js` e apresenta carregamento, erro ou lista. O proxy do Vite encaminha `/api` para `http://localhost:3000` durante o desenvolvimento; não foi instalada nenhuma dependência.

- [x] **1.9 — Verificação manual.** Bruno confirmou no browser as duas terapias e categorias, após iniciar frontend e backend. `npm run lint` terminou sem erros.

**Critério de conclusão da fase:** endpoint de health a responder, SQLite com as duas tabelas e dados de exemplo, listagem obtida do backend pelo módulo `api.js` e apresentada em React. Código explicado pelo Bruno e teste manual repetível.

## Fase 2 — solução básica

**Data-alvo: 20/12/2026**

- [ ] **2.1 — Fechar os dados e regras das terapias.** Confirmar campos, imagem, duração, preço e validações com o conteúdo real.

- [ ] **2.2 — Leitura da API.** Completar as operações de consulta necessárias para listar, obter detalhes e consultar categorias.

- [ ] **2.3 — Catálogo público.** Mostrar terapias com imagem e estados de carregamento, vazio e erro.

- [ ] **2.4 — Pesquisa e paginação.** Implementar pesquisa e paginação, definindo onde se aplicam e como se preserva a pesquisa ao mudar de página.

- [ ] **2.5 — Detalhe.** Criar página de detalhe da terapia com imagem, descrição e dados confirmados.

- [ ] **2.6 — Autenticação.** Decidir e implementar a autenticação do backoffice, com verificação feita pela API, não apenas por elementos escondidos no React. Registar a decisão e testar acesso anónimo.

- [ ] **2.7 — Passwords.** Implementar hashing adequado através de dependência aprovada; nunca guardar passwords em texto simples.

- [ ] **2.8 — CRUD de terapias.** Criar, consultar, editar e apagar terapias através da API e da interface de backoffice.

- [ ] **2.9 — Testes da solução básica.** Verificar permissões, operações válidas, validações e erros essenciais.

**Critério de conclusão da fase:** frontoffice com imagem, pesquisa, paginação e detalhe; backoffice autenticado a executar CRUD através da API; operações críticas testadas.

## Fase 3 — solução intermédia

**Data-alvo: 03/01/2027**

- [ ] **3.1 — Relação Categoria–Terapia na API.** Confirmar a integridade da relação e o tratamento de categorias inexistentes.

- [ ] **3.2 — Relação no backoffice.** Permitir associar uma categoria a cada terapia e consultar/gerir categorias conforme o âmbito acordado.

- [ ] **3.3 — Relação no frontoffice.** Mostrar a categoria associada e implementar filtro por categoria.

- [ ] **3.4 — Apagar categoria em uso.** Definir e implementar uma regra compreensível para impedir inconsistências quando uma categoria tem terapias associadas.

- [ ] **3.5 — Verificar solução intermédia.** Confirmar que as duas entidades estão relacionadas e que a relação é visível nos ecrãs e suportada pela API.

**Critério de conclusão da fase:** categorias e terapias relacionadas e utilizáveis de ponta a ponta; pesquisa, paginação e filtro por categoria coerentes; integridade ao apagar categoria verificada.

## Fase 4 — fecho e defesa

**Data-alvo: 08/01/2027**

- [ ] **4.1 — Responsividade.** Verificar e ajustar os ecrãs para smartphone e computador.

- [ ] **4.2 — Testes manuais.** Completar uma tabela com cenário, resultado esperado, resultado observado e estado.

- [ ] **4.3 — Qualidade básica.** Executar os comandos de verificação existentes, rever validações e acessibilidade básica e corrigir problemas prioritários.

- [ ] **4.4 — README.** Documentar objetivo, estrutura, requisitos, comandos de execução, API e estado real do projeto.

- [ ] **4.5 — Preparar defesa.** Ensaiar o fluxo completo e explicar o percurso dos dados, endpoints, autenticação, relação entre entidades e limitações.

- [ ] **4.6 — Relatório e pacote final.** O Bruno redige o relatório com base no trabalho efetivo, atualiza limitações e conclusões, confirma o formato ZIP exigido e verifica se relatório, código e demonstração coincidem.

- [ ] **4.7 — Funcionalidades avançadas.** Só avaliar comentários/likes depois de a solução intermédia estar concluída, testada, documentada e compreendida.

**Critério de conclusão da fase:** interface verificada em smartphone e computador, testes registados, README atualizado e demonstração de defesa repetível. O deploy Netlify só será dado como concluído depois de ser verificado o URL e o commit publicado.

## Próximo passo proposto

**Passo 2.1:** confirmar os campos e regras das terapias a partir do conteúdo real do site e do enunciado. Não iniciar alterações de código sem aprovação do Bruno.
