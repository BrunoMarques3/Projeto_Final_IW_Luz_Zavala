# Registo de decisões — Projeto Final de Interfaces Web

**Projeto:** Luz de la Rosa  
**Última atualização:** 10/12/2026  
**Estado do documento no repositório local:** presentes na raiz do repositório e integrados em `main` e `develop`, conforme confirmado pelo Bruno.

Uma linha por decisão, incluindo motivo e alternativa não escolhida. Quando o motivo não foi explicitado pelo Bruno, fica assinalado como não registado em vez de ser inventado. Decisões novas devem ser acrescentadas com data e confirmação.

- **D-01 — Trabalho individual.** Decisão: Bruno desenvolve sozinho. **Motivo:** modalidade definida pelo aluno. **Alternativa não escolhida:** trabalho em grupo.
- **D-02 — Frontend em React + Vite, dentro de `frontend/`.** **Motivo:** React é requisito do enunciado e Vite já foi inicializado e executado localmente. **Alternativa não escolhida:** continuar o site escolar em HTML/CSS/JavaScript puro ou usar outro framework; manter o site original separado.
- **D-03 — API REST própria em Node.js + Express, com SQLite através de `better-sqlite3`, dentro de `backend/`.** **Motivo:** decisão explícita do aluno; a API deve ser explicável na defesa e não depender de serviços pagos. **Alternativa não escolhida agora:** Sheety. **Estado:** projeto Node inicializado; Express `5.3.0` e `better-sqlite3` `13.2.0` instalados com aprovação. Ligação SQLite, tabelas, dados de exemplo e `GET /api/terapias` estão implementados e testados; faltam restantes endpoints.
- **D-04 — Sheety apenas como plano B se Bruno o pedir.** **Motivo:** não substituir a API própria escolhida nesta fase. **Alternativa não escolhida:** começar já com Sheety.
- **D-05 — Comunicação React–API centralizada em `frontend/src/services/api.js`.** **Motivo:** os componentes não devem chamar a API diretamente; centralizar os pedidos num módulo torna o fluxo mais fácil de entender e manter. **Alternativa não escolhida:** usar chamadas `fetch` dispersas pelos componentes.
- **D-06 — Entidades `Categorias` e `Terapias`, com relação 1:N.** **Motivo:** cumprir a solução intermédia com duas entidades relacionadas e representar a organização do catálogo. **Alternativa não escolhida:** manter uma única entidade sem relação; regras e campos definitivos ainda por confirmar.
- **D-07 — Priorizar a solução intermédia; avançada apenas se sobrar tempo.** **Motivo:** primeiro concluir e compreender os requisitos intermédios do enunciado. **Alternativa não escolhida:** iniciar comentários/likes antes de fechar o núcleo obrigatório.
- **D-08 — Implementação pedagógica, um passo de cada vez e com autorização antes de código.** **Motivo:** Bruno precisa compreender e defender o código como autor. Antes de cada alteração de código, explicar objetivo e razão e esperar OK; depois, explicar os ficheiros, execução e teste manual, propor três perguntas de compreensão e um commit sugerido; aguardar confirmação antes do passo seguinte. **Alternativa não escolhida:** gerar uma implementação extensa sem revisão por etapas.
- **D-09 — Não instalar dependências novas sem pedir e justificar.** **Motivo:** manter o projeto simples e o aluno consciente das ferramentas usadas. **Alternativa não escolhida:** adicionar bibliotecas por conveniência sem aprovação.
- **D-10 — Código simples e credenciais protegidas.** **Motivo:** facilitar leitura e defesa, sem expor segredos. Usar nomes claros; não pôr segredos no repositório nem em variáveis `VITE_*`. **Alternativa não escolhida:** abstrações sofisticadas sem necessidade ou segredos no bundle do frontend.
- **D-11 — O assistente não redige o relatório académico.** **Motivo:** o aluno deve ser autor do relatório. O assistente mantém apenas `DECISOES.md` atualizado, salvo nova instrução explícita. **Alternativa não escolhida:** entregar um relatório escrito pelo assistente como se fosse do aluno.
- **D-12 — Parar se um erro persistir após duas tentativas.** **Motivo:** evitar alterações especulativas; explicar a hipótese e pedir a informação em falta. **Alternativa não escolhida:** continuar a alterar código sem diagnóstico suficiente.
- **D-13 — Site publicado original separado do projeto escolar.** **Motivo:** preservar o website com finalidade própria e evitar que alterações académicas o afetem. **Alternativa não escolhida:** substituir o site existente pelo novo frontend escolar.
- **D-14 — Datas-alvo por fase.** **Decisão registada:** Fase 1 até 09/12/2026; Fase 2 até 20/12/2026; Fase 3 até 03/01/2027; Fase 4 até 08/01/2027; entrega por volta de 11/01/2027. **Motivo:** organização proposta pelo aluno no documento de trabalho. **Alternativa não escolhida:** trabalhar sem marcos intermédios. Confirmar a data/hora oficial no PDF do enunciado.
- **D-15 — Ambiente Node.js/npm verificado.** Bruno confirmou Node.js `v24.21.0` e npm `11.19.0` em 09/12/2026. **Motivo:** registar o ambiente antes de preparar o backend. **Alternativa não escolhida:** avançar sem confirmar as versões. Esta entrada regista o ambiente atual, não fixa versões para produção.
- **D-16 — Inicialização do backend com `npm init -y`.** Decisão: gerar `backend/package.json` com as opções padrão, incluindo `type: commonjs`, sem instalar dependências. **Motivo:** criar a configuração mínima do projeto Node antes de iniciar a API. **Alternativa não escolhida:** instalar dependências no mesmo passo.
- **D-17 — Express `5.3.0` para a API.** Decisão: instalar Express após aprovação do Bruno e usá-lo para criar o servidor e a rota `GET /api/health`, testada em `http://localhost:3000/api/health`. **Motivo:** implementar a API REST própria em Node.js. **Alternativa não escolhida:** usar o servidor HTTP nativo do Node nesta primeira rota.
- **D-18 — SQLite local com `better-sqlite3` `13.2.0`.** Decisão: instalar a dependência após aprovação; abrir `backend/database.sqlite` em `backend/database.js`, ativar chaves estrangeiras e criar `categorias` e `terapias`, ligadas por `categoria_id`. A base local é ignorada em `.gitignore`. **Motivo:** persistir dados localmente e cumprir a relação 1:N sem servidor de bases de dados. **Alternativa não escolhida:** usar um serviço de base de dados externo.
- **D-19 — Dados de teste inseridos por script npm `dados`.** Decisão: criar `backend/inserir_dados.js`, executado por `npm run dados`, para inserir duas categorias e duas terapias de teste, evitando duplicação quando já existem categorias. A consulta confirmou a relação e a persistência após reinício do servidor. **Motivo:** testar a base sem misturar exemplos com a inicialização da API. **Alternativa não escolhida:** inserir automaticamente os dados sempre que o servidor arranca.
- **D-20 — Leitura inicial de terapias via `GET /api/terapias`.** Decisão: a rota consulta `terapias` e `categorias` com `JOIN` e devolve `id`, nome da terapia e nome da categoria em JSON; o Bruno confirmou a resposta HTTP em 10/12/2026. **Motivo:** expor dados relacionados do SQLite numa rota de leitura da API. **Alternativa não escolhida:** devolver apenas terapias sem o nome da categoria.

## Decisões ainda em aberto

- Porta local, origem CORS e forma mais simples de resolver CORS sem adicionar dependências sem aprovação.
- Esquema SQLite definitivo, campos e validações.
- Autenticação do administrador: sessão/cookie ou outra solução, criação da conta e ciclo de vida da sessão.
- Regra para apagar uma categoria que ainda tenha terapias.
- Pesquisa/paginação: campos pesquisados, parâmetros, limite de página e resposta da API.
- Alojamento e URL da API; configuração e URL do novo deploy Netlify.
- Conteúdo, categorias, imagens e valores finais do catálogo.
