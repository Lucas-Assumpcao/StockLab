# StockLab — Documentação técnica e histórico de evolução

## 1. Identificação

| Campo | Valor |
|---|---|
| Produto | StockLab |
| Versão documentada | 1.6 (demonstração) |
| Tipo | Aplicação web estática para controle demonstrativo de estoque |
| Idioma e moeda | Português do Brasil (pt-BR), real (BRL) |
| Estado do código | Implementação local, sem backend ou serviço externo |
| Histórico coberto | Todos os commits existentes na branch consultada, de `dee16f6` a `9f93f30` |
| Público | Operadores, gestores e pessoas que darão continuidade ao projeto |

O StockLab é um sistema fictício de estoque para um comércio de bairro. Este documento descreve a versão encontrada no repositório e permite que outra pessoa entenda sua evolução e a execute. O acesso da v1.6 é demonstrativo: não representa autenticação segura nem protege dados reais.

## 2. Objetivo e escopo

A aplicação permite consultar indicadores de estoque, manter um catálogo de produtos, registrar entradas e saídas e exportar o catálogo filtrado em CSV. A v1.6 acrescenta uma tela demonstrativa de entrada e saída de sessão usando `sessionStorage`.

### Incluído

- Painel com totais de produtos, unidades, valor em estoque e alertas de estoque baixo.
- Cadastro, edição e exclusão de produtos; busca por nome ou SKU e filtro por categoria.
- Exportação do catálogo filtrado em CSV.
- Registro e consulta de entradas e saídas, com validação para impedir saída acima do saldo.
- Restauração dos dados iniciais da demonstração.
- Tela de login local com credenciais fixas, sessão da aba e botão de saída.
- Persistência de produtos e movimentações no armazenamento local do navegador.

### Fora do escopo implementado

- Backend, API, banco de dados remoto e sincronização entre dispositivos.
- Autenticação real, gestão de contas, permissões ou autorização no servidor.
- Auditoria de usuários, recuperação de senha, MFA e integração com provedor de identidade.
- Importação de arquivos, paginação e limites de estoque configuráveis por produto.

## 3. Requisitos e como executar

### Requisitos

- Navegador moderno (Chrome ou Edge são as opções indicadas no material do projeto).
- Os arquivos HTML, CSS e JavaScript deste repositório.
- Não há instalação de pacotes, compilação, Node.js, banco de dados ou Docker.

### Execução direta

1. Baixe ou clone o repositório e mantenha os arquivos na mesma pasta.
2. Abra `login.html` no navegador. Se abrir diretamente `index.html`, o app redirecionará para a tela de entrada.
3. Use as credenciais demonstrativas exibidas na própria página: `admin@stocklab.local` / `stocklab123`.
4. Selecione **Acessar demonstração**. Use **Sair** no cabeçalho para encerrar a sessão da aba.

Se o navegador restringir armazenamento em arquivos locais, sirva a pasta por HTTP. Por exemplo, com Python instalado, execute no diretório do projeto:

```bash
python -m http.server 8000
```

Então acesse `http://localhost:8000/login.html`. O comando acima é opcional e não é uma dependência de build do projeto.

Os produtos e movimentos são salvos na chave `stocklab.demo.v14` do `localStorage`; a sessão demonstrativa usa `stocklab.demo.access` no `sessionStorage`. Limpar os dados do site pode apagar os registros locais. O botão **Restaurar dados** substitui as alterações pelos dados de exemplo após confirmação.

## 4. Estrutura técnica

```text
StockLab/
├── index.html                    # Painel e diálogos de produto/movimentação
├── app.js                        # Estado, regras, renderização e persistência
├── styles.css                    # Estilos do painel
├── login.html                    # Formulário de acesso demonstrativo
├── login.js                      # Validação local e criação da sessão demonstrativa
├── login.css                     # Estilos do formulário de acesso
├── LEIA-ME.txt                   # Instruções curtas de execução e limitações
├── SOLUCAO.md                    # Diagnóstico inicial, backlog e proposta v1.5
├── esboco_v1_5.md                # Esboço de correções e melhorias
├── PLANO_LOGIN_AUTENTICACAO.md   # Planejamento de autenticação real (não implementada)
├── Roteiro_Alunos_StockLab.pdf   # Orientações da atividade
├── image.png                     # Material visual incluído no histórico
└── DOCUMENTACAO_TECNICA_v1.6.md  # Este documento
```

### Componentes e fluxo

- `login.html` carrega `login.css` e `login.js`. O JavaScript compara e-mail e senha com valores constantes no próprio cliente; se coincidirem, grava o e-mail na sessão da aba e navega para `index.html`.
- `index.html` carrega `styles.css` e `app.js`. Antes de iniciar o painel, `app.js` consulta a chave de sessão; sem ela, redireciona para `login.html`.
- O painel é uma aplicação de página única: as seções Visão geral, Produtos, Movimentações e Sobre alternam visibilidade no DOM, sem roteador ou framework.
- `app.js` mantém os dados em um objeto JavaScript, renderiza as tabelas e indicadores e persiste alterações no `localStorage`.
- Não existem dependências externas, scripts de build, configuração de servidor ou arquivos de ambiente.

### Dados e regras principais

- Produto: identificador numérico, nome, SKU, categoria, preço unitário e saldo inteiro não negativo.
- Movimento: identificador, nome do produto no momento do registro, tipo (`entrada` ou `saida`), quantidade inteira, observação e data/hora ISO.
- Valor em estoque: soma de `preço × saldo` por produto.
- Estoque baixo: saldo menor que `LOW_STOCK_LIMIT` (5); saldo zero aparece como “Sem estoque”. A contagem de alertas também inclui saldo zero.
- Saídas maiores que o saldo disponível são recusadas. Entradas aumentam o saldo; saídas reduzem.
- A exportação CSV inclui os produtos atualmente filtrados e usa `;` como separador.
- Os dados de exemplo são carregados quando não existe estrutura persistida válida.

## 5. Decisões técnicas e limitações

1. **Aplicação estática:** HTML, CSS e JavaScript sem framework foram mantidos para facilitar execução e distribuição local sem instalação.
2. **Persistência local:** `localStorage` permite manter a demonstração no mesmo perfil de navegador. Isso não cria backup, compartilhamento, controle de concorrência ou proteção de dados.
3. **Entrada demonstrativa:** credenciais fixas no código e marcador em `sessionStorage` apenas controlam o fluxo visual. Qualquer pessoa com acesso ao cliente pode inspecionar ou contornar essa verificação. Não usar para dados reais.
4. **Preço de estoque:** a métrica considera o preço cadastrado no produto multiplicado pelo saldo; não existe distinção entre custo de aquisição e preço de venda.
5. **Limite fixo:** o limite de estoque baixo é global e está codificado como 5.
6. **Histórico:** a movimentação armazena o nome do produto como texto, não uma referência estável ao produto. A exclusão do produto não apaga movimentos anteriores.
7. **Sem confirmação ao excluir:** a ação de exclusão é imediata; apenas a restauração dos dados pede confirmação.

## 6. Changelog completo do repositório

Os registros abaixo seguem a ordem cronológica dos commits disponíveis. Os títulos são preservados como aparecem no Git; os resumos descrevem as mudanças observáveis nos arquivos e estatísticas de cada commit.

| Data | Commit | Título | Alterações registradas |
|---|---|---|---|
| 25/11/2026 | `dee16f6` | `inicio-projeto-software` | Criação do app inicial: `index.html`, `app.js`, `styles.css`, instruções e roteiro PDF. Painel e operações de estoque no navegador. |
| 25/11/2026 | `2ab7e66` | `solução-ambiente` | Inclusão de `SOLUCAO.md`, com identificação do produto, diagnóstico, necessidades, demandas, backlog e proposta de evolução para v1.5. |
| 25/11/2026 | `e568ecf` | `solução-trello` | Inclusão de `image.png` como material associado à solução/atividade. |
| 25/11/2026 | `896246c` | `solução-trello` | Atualização/substituição de `image.png`. |
| 26/11/2026 | `d118401` | `esboco v1.5` | Revisão ampla de `app.js` e criação de `esboco_v1_5.md`; inclui melhorias e correções de estoque, catálogo, movimentações e interface, além da proposta v1.5. |
| 30/11/2026 | `2084008` | `atualização` | Corrige o valor total para preço × saldo, centraliza o limite de estoque baixo em constante, rejeita preço negativo na validação, salva o preço editado e aplica a baixa de saldo ao registrar saída; remove um bloco antigo do rodapé lateral e atualiza os estilos de armazenamento local e feedback visual. |
| 30/11/2026 | `546c3fa` | `correcao_card_30/11` | Ajuste pontual no conteúdo do painel/cartão e respectivo estilo, em `index.html` e `styles.css`. |
| 01/12/2026 | `2eaa8a8` | `correção 01/12` | Correções de apresentação e conteúdo em `index.html`/`styles.css` e ajuste pontual na lógica de `app.js`. |
| 01/12/2026 | `4cde478` | `esboço v1.6` | Criação de `PLANO_LOGIN_AUTENTICACAO.md`, que define necessidades e proposta de autenticação real, distinguindo-a da tela demonstrativa. |
| 01/12/2026 | `9f93f30` | `implementação  v1.6` | Criação de `login.html`, `login.js` e `login.css`; verificação demonstrativa de sessão no painel, identificação visual do usuário e saída; atualização das instruções e do plano. Os dados continuam locais e não há autenticação real. |

### Linha de evolução funcional

- **Início:** sistema demonstrativo de estoque executado no navegador.
- **v1.5:** correções e melhorias funcionais no estoque, incluindo cálculo de valor, edição de preço e refinamentos visuais, conforme histórico e documentos de planejamento.
- **v1.6:** inclusão de fluxo local de login e logout para demonstração e elaboração do plano para uma futura autenticação real.

## 7. Pendências e próximos passos

### Consistência da versão publicada

- Atualizar o texto visível no painel, que ainda apresenta **“VERSÃO 1.5”** e **“1.5 (demonstração)”**, para refletir 1.6.
- Corrigir no rodapé do catálogo a frase **“catálogo no servidor”**: os dados estão no `localStorage`, não em servidor.
- A chave de persistência `stocklab.demo.v14` é um nome legado e não acompanha as versões mostradas. Decidir se deve ser migrada e preservar dados existentes caso isso seja feito.

### Produto e operação

- Confirmar com o responsável se o limite de estoque deve ser configurável por item e se “sem estoque” deve contar junto com “estoque baixo”.
- Definir se o valor financeiro representa custo, preço de venda ou ambos.
- Adicionar confirmação de exclusão e decidir como preservar a integridade do histórico relacionado ao produto.
- Avaliar importação, paginação e necessidade de trilha de auditoria.

### Arquitetura e segurança

- Escolher backend/API, banco de dados e provedor de identidade antes de implementar autenticação real.
- Definir contas, papéis, permissões, recuperação de acesso, expiração de sessão e auditoria com os responsáveis do negócio.
- Migrar os dados para uma API protegida caso seja necessário controle de acesso, integridade compartilhada ou sincronização entre dispositivos.
- Planejar exportação/backup e migração opcional dos registros já armazenados nos navegadores.
- Só anunciar proteção de dados depois que autenticação e autorização forem verificadas no servidor.

## 8. Referência do repositório

Para reproduzir a versão descrita, use o commit `9f93f30` ou um descendente que mantenha os arquivos indicados. O changelog desta documentação foi levantado a partir do histórico Git presente no repositório; um clone superficial pode não conter os commits anteriores.
