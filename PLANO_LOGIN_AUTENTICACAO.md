# Plano da solução — Login e autenticação de usuários no StockLab

> **Organização da entrega:** atividade realizada por uma pessoa. Todo o levantamento, priorização, planejamento e apresentação será feito pelo mesmo participante.

## 1. Identificação e resumo do software

O **StockLab** é um sistema fictício de controle de estoque para um comércio de bairro. A versão atual é a **1.5**, funciona no navegador e mantém produtos e movimentações em `localStorage`. Não possui servidor, autenticação ou banco de dados externo.

**Objetivo da evolução:** planejar a inclusão de uma página de login e autenticação de usuários, com controle real de acesso às funções e aos dados do estoque.

**Premissa técnica:** uma tela de login implementada somente em HTML e JavaScript não autentica usuários de forma segura. As credenciais, sessões e permissões precisam ser verificadas por um serviço confiável no servidor ou por um provedor de identidade integrado a uma API protegida. Dados guardados em `localStorage` continuam acessíveis a quem usa aquele perfil do navegador.

## 2. Funcionalidades existentes

- Painel com quantidade de produtos, unidades, valor em estoque e alertas.
- Cadastro, edição, exclusão, pesquisa e filtro de produtos.
- Exportação do catálogo filtrado em CSV.
- Registro de entradas e saídas e consulta ao histórico.
- Armazenamento de produtos e movimentações no `localStorage` do navegador.
- Restauração dos dados iniciais da demonstração.
- Não há contas de usuário, servidor, API, banco de dados externo ou controle de acesso.

## 3. Usuários e necessidades

### Operador de estoque

Precisa entrar com uma conta individual, consultar o estoque e registrar operações sem compartilhar credenciais com outras pessoas.

### Gestor ou responsável pela loja

Precisa saber quem está usando o sistema e, caso aprovado, administrar contas e permissões. A definição de quais ações cada perfil poderá executar ainda depende do cliente.

### Responsável pela manutenção

Precisa escolher e configurar uma solução de identidade, proteger as rotas e dados no servidor, orientar a criação de contas e documentar a recuperação de acesso sem expor senhas.

## 4. Diagnóstico inicial

### Pontos positivos

- O sistema tem telas e operações principais identificadas, que podem ser protegidas após a autenticação.
- O aviso de armazenamento local já informa que os dados pertencem ao navegador atual.
- O projeto atual é pequeno e permite planejar a evolução antes de introduzir dependências de infraestrutura.

### Limitações e dúvidas

- Não existe um servidor que valide a identidade de quem usa a aplicação.
- O conteúdo do site e o `localStorage` podem ser acessados pelo próprio navegador; esconder a interface não protege os dados.
- Não há cadastro, desativação, recuperação de conta, sessão, encerramento de sessão ou registro de responsável pelas operações.
- Não foi escolhido um provedor de identidade, backend, banco de dados ou ambiente de hospedagem.
- Ainda não há decisão sobre perfis, permissões, criação de usuários, redefinição de senha ou autenticação multifator.
- A proteção dos dados exige que as operações sejam autorizadas no servidor; uma verificação apenas no front-end pode ser contornada.

## 5. Demandas priorizáveis

Como a entrega é individual, o participante será responsável pela análise e pelo registro de todas as demandas no backlog.

### Demanda 1 — Definir a arquitetura de autenticação

- **Contexto e impacto:** não existe serviço capaz de validar usuários. Uma tela local com senha fixa ou armazenada no navegador criaria uma falsa sensação de segurança.
- **Tipo:** requisito técnico e decisão de arquitetura.
- **Prioridade:** alta, pois as demais demandas dependem desta escolha.
- **Proposta:** avaliar um provedor de identidade gerenciado ou autenticação implementada no servidor, com API protegida. Documentar custos, hospedagem, operação e compatibilidade com o projeto.
- **Responsável pela análise:** participante individual.

### Demanda 2 — Criar a página e o fluxo de login

- **Contexto e impacto:** operadores não têm identidade individual e não podem iniciar uma sessão própria.
- **Tipo:** funcionalidade.
- **Prioridade:** alta, depois da decisão de arquitetura.
- **Proposta:** criar uma página acessível de entrada com identificador e credencial, validação no serviço de autenticação, mensagens claras e retorno seguro ao sistema após sucesso.
- **Responsável pela análise:** participante individual.

### Demanda 3 — Proteger o acesso e encerrar a sessão

- **Contexto e impacto:** sem proteção no servidor, telas e operações continuariam acessíveis mesmo sem login ou após sair da aplicação.
- **Tipo:** segurança e funcionalidade.
- **Prioridade:** alta, necessária para que o login tenha efeito real.
- **Proposta:** exigir uma sessão válida nas páginas e chamadas da API, permitir sair, invalidar a sessão no servidor e encaminhar usuários não autenticados à página de login.
- **Responsável pela análise:** participante individual.

### Demanda 4 — Definir contas, recuperação e ciclo de vida dos usuários

- **Contexto e impacto:** contas sem responsável por criação, recuperação e desativação podem ficar inacessíveis ou continuar ativas após a saída de alguém.
- **Tipo:** dúvida de requisito e processo operacional.
- **Prioridade:** alta, antes da disponibilização para uso real.
- **Proposta:** confirmar quem cria, aprova, recupera e desativa contas e qual canal será usado. Preferir o fluxo seguro oferecido pelo provedor escolhido.
- **Responsável pela análise:** participante individual.

### Demanda 5 — Decidir como proteger os dados do estoque

- **Contexto e impacto:** os dados atuais ficam no navegador e não podem receber autorização confiável do servidor. Um login visual não impede sua leitura ou alteração local.
- **Tipo:** decisão de escopo e arquitetura.
- **Prioridade:** alta, pois define se a autenticação protegerá dados reais ou somente a navegação.
- **Proposta:** confirmar se a entrega incluirá API e banco de dados centralizados para produtos e movimentações. Se os dados permanecerem locais, declarar explicitamente que o login não fornece confidencialidade ou controle de acesso sobre esses dados.
- **Responsável pela análise:** participante individual.

### Demanda 6 — Definir perfis e permissões

- **Contexto e impacto:** autenticar identifica a pessoa, mas não define quais operações ela pode realizar.
- **Tipo:** dúvida de requisito.
- **Prioridade:** média; precisa ser decidida antes de introduzir diferenças entre operadores e gestores.
- **Proposta:** perguntar ao cliente se haverá perfis distintos e registrar as permissões por operação. Aplicar as regras no servidor, além de refletir a interface.
- **Responsável pela análise:** participante individual.

## 6. Backlog organizado

As demandas serão registradas em um quadro próprio, no Trello ou em papel, com as colunas:

- **Ideias/pendências**
- **Priorizado**
- **Planejado**
- **Em andamento**
- **Concluído**

Cada cartão deverá conter:

- Título curto;
- Descrição da situação;
- Impacto no usuário;
- Tipo da demanda;
- Prioridade;
- Responsável pela análise: participante individual;
- Critério de conclusão;
- Comentários ou resposta do cliente.

Organização inicial:

- `Priorizado`: definir arquitetura; decidir proteção e armazenamento dos dados; criar login e sessão com validação no servidor.
- `Planejado`: definir processo de contas e recuperação; avaliar perfis e permissões.
- `Ideias/pendências`: autenticação multifator e auditoria de operações, condicionadas ao risco e às necessidades confirmadas.

A página de login, isoladamente, não será considerada uma entrega concluída. O primeiro lançamento precisa validar a sessão e proteger no servidor as operações que se pretende restringir. A decisão sobre migrar produtos e movimentações para uma API e banco de dados deve ser tomada antes de afirmar que os dados estão protegidos por autenticação.

## 7. Proposta da versão 1.6

### Objetivo

Permitir que cada pessoa autorizada entre com sua própria conta e que o servidor valide a sessão antes de liberar as funções protegidas do StockLab.

### Demandas selecionadas

1. **Definir e configurar o provedor de identidade ou autenticação no servidor** — estabelece a fonte confiável para validar usuários.
2. **Criar a página de login e o fluxo de saída** — oferece entrada e encerramento de sessão compreensíveis.
3. **Proteger páginas e operações por sessão no servidor** — impede que a autenticação exista apenas como elemento visual.
4. **Decidir o armazenamento protegido dos dados do estoque** — determina se produtos e movimentações precisam sair do `localStorage` e passar por API e banco de dados.

### Justificativa da seleção

Identidade, sessão e proteção do acesso são partes do mesmo fluxo. Implementar somente o formulário não atende à necessidade de autenticação. A migração dos dados deve ser dimensionada e aprovada como parte da arquitetura, porque a versão atual não tem servidor que possa aplicar permissões sobre o `localStorage`.

### Escopo

**Entra:**

- Decisão documentada sobre provedor de identidade ou autenticação no servidor;
- Página de login e mensagens de erro que não revelem se uma conta específica existe;
- Início, validação, expiração e encerramento de sessão;
- Proteção de páginas e chamadas da API no servidor;
- Transporte seguro por HTTPS no ambiente publicado;
- Definição do processo de criação, recuperação e desativação de contas;
- Decisão registrada sobre migração de produtos e movimentações para API e banco de dados;
- Revisão de acessibilidade e estados de carregamento, erro e sucesso.

**Não entra até confirmação do cliente:**

- Perfis e permissões diferentes entre operador e gestor;
- Cadastro público de contas;
- Autenticação multifator;
- Login social ou integração com diretório corporativo;
- Auditoria completa de todas as operações;
- Migração automática de dados locais de todos os navegadores;
- Escolha de fornecedor, serviço pago ou infraestrutura sem avaliação de custo e operação.

### Regras de segurança propostas

- Nunca armazenar senhas em texto puro, em `localStorage` ou no código do front-end. Se a aplicação gerenciar senhas, armazená-las no servidor com algoritmo apropriado de hash de senha e salt individual.
- Preferir provedor de identidade estabelecido ou mecanismos maduros do framework, em vez de criar criptografia e gerenciamento de sessão próprios.
- Usar HTTPS em produção. Se a aplicação usar sessão por cookie, configurar atributos `Secure`, `HttpOnly` e `SameSite` de acordo com o fluxo adotado e renovar a sessão após autenticação.
- Validar autenticação e autorização em cada chamada protegida no servidor; esconder botões no navegador não substitui essa validação.
- Definir duração de sessão e encerramento por inatividade com base no risco e nas necessidades do cliente.
- Não incluir senhas, tokens ou identificadores de sessão em logs, mensagens de erro ou URLs.

As regras devem ser detalhadas durante a escolha da arquitetura e revisadas contra recomendações atuais de segurança, incluindo as orientações OWASP de [autenticação](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [armazenamento de senhas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) e [gerenciamento de sessão](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).

## 8. Plano simples de evolução — entrega individual

| Ordem | Atividade | Responsável | Estimativa |
| ----: | --- | --- | ---: |
| 1 | Confirmar usuários, processo de contas, permissões e nível de proteção esperado | Participante individual | 3 horas |
| 2 | Comparar arquitetura, provedor de identidade, backend, armazenamento e custos | Participante individual | 4 horas |
| 3 | Planejar os fluxos de login, saída, expiração e recuperação de acesso | Participante individual | 3 horas |
| 4 | Implementar e validar interface, sessão e proteção no servidor, após aprovação da arquitetura | Participante individual | 12 horas |
| 5 | Revisar segurança, acessibilidade, documentação e preparar a apresentação | Participante individual | 4 horas |

**Esforço estimado para planejamento e implementação:** 26 horas para uma pessoa. A estimativa de implementação é preliminar e pode mudar conforme a escolha de provedor, backend, banco de dados e hospedagem.

**Organização do trabalho:**

- Levantamento e decisão de requisitos: 3 horas.
- Avaliação da arquitetura e dos custos: 4 horas.
- Planejamento dos fluxos: 3 horas.
- Implementação e validação: 12 horas.
- Revisão e apresentação: 4 horas.

## 9. Recursos necessários

- Uma pessoa responsável pela atividade;
- Cliente ou responsável pela loja para decidir contas e permissões;
- Computador, VS Code e navegador atualizado;
- Backend/API com suporte a autenticação e autorização;
- Provedor de identidade ou biblioteca mantida para o framework escolhido;
- Banco de dados e hospedagem, caso o cliente exija proteção centralizada dos dados;
- HTTPS, configuração segura de segredos e ambiente separado para desenvolvimento;
- Documentação técnica do provedor e checklist de segurança baseado em OWASP;
- Estimativa de custos recorrentes antes da contratação de serviços.

A versão demonstrativa atual pode continuar funcionando localmente para apresentação, mas não deve ser anunciada como protegida por autenticação real enquanto não houver validação confiável no servidor.

## 10. Risco e prevenção

| Risco | Impacto | Medida de prevenção |
| --- | --- | --- |
| Implementar login apenas no front-end | Acesso contornável; dados locais continuam visíveis | Validar identidade e permissões no servidor e explicar os limites do armazenamento local |
| Expor ou reutilizar senhas | Comprometimento de contas | Usar provedor confiável ou armazenamento seguro de senhas no servidor; nunca registrar credenciais em texto puro |
| Sessão permanecer válida em dispositivo compartilhado | Acesso indevido após o usuário sair do local | Definir expiração, saída explícita e invalidação da sessão conforme o mecanismo adotado |
| Escolher serviço sem avaliar custo ou dependência | Aumento de custo ou dificuldade de manutenção | Comparar opções, limites, exportação de usuários e responsabilidades operacionais antes da escolha |
| Migrar dados locais de forma incompleta | Perda ou divergência no catálogo e histórico | Planejar exportação, validação, cópia de segurança e procedimento de transição antes da migração |
| Requisitos de acesso não definidos | Operadores recebem permissões excessivas ou insuficientes | Confirmar papéis e operações autorizadas com o cliente antes de implementar autorização |
| Fluxo de recuperação de conta fraco | Tomada de conta ou bloqueio de usuários | Usar fluxo de recuperação do provedor e definir quem atende solicitações de suporte |

## 11. Perguntas pendentes para o cliente

- O sistema será usado por uma pessoa ou por várias pessoas e em quais dispositivos?
- Quem pode criar, aprovar, bloquear e remover contas?
- O login será por e-mail, nome de usuário ou conta corporativa já existente?
- Operadores e gestores terão permissões diferentes? Quais ações cada perfil poderá realizar?
- É necessário redefinir senha por e-mail ou o acesso será administrado por uma pessoa responsável?
- Autenticação multifator é necessária para algum perfil?
- Os dados de estoque precisam ser privados por usuário ou compartilhados por toda a loja?
- O cliente aprova transferir os dados do `localStorage` para uma API e banco de dados centralizados?
- Qual o orçamento e quem ficará responsável por operar e manter o serviço de autenticação e a hospedagem?
- Qual duração de sessão e comportamento em computadores compartilhados são aceitáveis?
- Há exigência de registrar quem realizou cada entrada, saída, edição ou exclusão?

## Registro do escopo executado

O escopo foi reduzido para uma **tela de login demonstrativa e acesso visual no navegador**, sem servidor, banco de dados ou autenticação real. Esta implementação serve para apresentação da interface e do fluxo; não cumpre os requisitos de segurança descritos nas seções anteriores.

- A página de login aceita as credenciais demonstrativas exibidas na própria tela.
- O acesso é lembrado somente na sessão da aba com `sessionStorage`; sair remove essa marcação.
- Produtos e movimentações continuam no `localStorage` do navegador.
- Não há contas individuais, sincronização, autorização de API ou proteção dos dados. As credenciais e a verificação estão no JavaScript e podem ser contornadas.
- Uma autenticação real continua dependendo de serviço confiável no servidor e de uma decisão futura de arquitetura, conforme o plano acima.
