# RED-e Soluções e Serviços

Backup do site [web789.net.br](https://web789.net.br/), com o código da aplicação e arquivos do PocketBase. A página apresenta os serviços da RED-e e inclui formulários de contato e de novidades.

## Tecnologias e estrutura

- **React e React Router**: interface e renderização do site.
- **Node.js e Express**: servidor da aplicação.
- **Bun**: instalação das dependências.
- **PocketBase**: banco de dados e serviços incluídos no backup.
- **Static Forms**: serviço de envio dos formulários de contato e novidades.

```text
apps/web/                 Aplicação web
apps/web/src/routes/      Páginas e rotas
apps/pocketbase/          Configuração, hooks e dados do PocketBase
apps/pocketbase/pb_data/  Banco de dados e arquivos enviados, quando presentes
.env                      Configurações e credenciais
```

As páginas principais são `/`, `/tecnologia`, `/sobre` e `/contato`.

## Requisitos

- [Node.js 24 ou superior](https://nodejs.org/).
- [Bun](https://bun.com/).
- [PocketBase 0.42.3 para Windows x64](https://ganigeorgiev.com/meta/pocketbase/pocketbase/download/v0.42.3/pocketbase_0.42.3_windows_amd64.zip), para as funcionalidades que usam o banco de dados.

No computador em que este backup foi testado, o Node.js, o Bun e o PocketBase já foram instalados. Reinicie o VS Code depois de instalar ferramentas para atualizar o `PATH`. Confira no terminal:

```powershell
node --version
bun --version
pocketbase --version
```

Se necessário, instale o Bun no Windows com `winget install --id Oven-sh.Bun --exact --source winget`. Para o PocketBase, extraia o arquivo baixado e adicione a pasta que contém `pocketbase.exe` ao `PATH` do usuário.

## Instalar as dependências

Abra a pasta do backup no VS Code. No menu **Terminal > Novo Terminal**, escolha PowerShell e execute na pasta raiz do projeto:

```powershell
bun install
```

Neste computador, as dependências já foram instaladas; não é necessário repetir o comando a cada inicialização.

## Visualizar o site no Windows

No terminal PowerShell do VS Code, execute a partir da pasta raiz do projeto:

```powershell
cd apps\web
$env:NODE_ENV = "development"
$env:HOST = "127.0.0.1"
node --conditions=development --env-file=..\..\.env server.ts
```

Aguarde a mensagem indicando que o servidor está escutando e abra **http://127.0.0.1:3000** no navegador. Mantenha o terminal aberto; para parar o servidor, pressione **Ctrl+C**. Se o terminal já estiver em `apps\web`, não repita o comando `cd`.

O comando `npm run dev` da raiz não funciona diretamente no PowerShell do Windows: o script da aplicação web usa sintaxe de variável de ambiente de outros sistemas. Os comandos acima iniciam a aplicação web e foram testados neste computador.

## Limitações do teste local

- A página inicial e as rotas de tecnologia, sobre e contato responderam localmente. A navegação da página inicial para contato também foi testada no navegador.
- O PocketBase 0.42.3 iniciou e respondeu ao teste usando uma **cópia** dos dados do backup. O comando de visualização acima não inicia o PocketBase.
- O endereço `/hcgi/platform`, usado pelo navegador para acessar o PocketBase, retornou **404** no servidor web local.
- Os formulários de contato e novidades enviam os dados ao Static Forms, inclusive nos testes locais, e não usam o PocketBase. Confirme no painel do serviço se a chave está ativa e se o domínio é permitido; faça um envio de teste e confira a caixa de entrada. O formulário de novidades também aparece na página Sobre.
- Serviços externos, notificações e outras integrações não foram validados. O arquivo `.env` pode conter configurações que apontam para serviços publicados: não suponha que uma operação de teste esteja isolada.

## Segurança e backup

O arquivo `.env` contém credenciais e deve permanecer privado. **Ele não está listado no `.gitignore` atual**: não publique nem compartilhe o projeto sem antes protegê-lo. O banco e os arquivos em `apps/pocketbase/pb_data/` também podem conter informações sensíveis.

Antes de executar migrações, alterar o banco ou testar envios, faça uma cópia de segurança dos dados e confirme quais serviços serão afetados.

O arquivo [HOW-TO-RUN.md](HOW-TO-RUN.md) contém instruções gerais incluídas no backup; para visualizar o site no Windows, use os comandos específicos acima.

## Alguns Ajustes Dinâmicos aplicados à Página com efeitos visuais:

Foram efetuados ajustes na página principal (Inicio) para que a navegação entre as seções seja exibida de forma que cada seção se sobreponha gradativamente sobre a seção anterior à medida que o usuário rola a tela para as seções inferiores (verticalmente) e desfazendo esse efeito gradativamente quando o usuário navega rolando a tela para cima. A intenção é propiciar uma navegação agradável para o usuário com senção de dinamismo efeito de animação na página. Foi aplicado esse efeito de sobreposição a partir da seção Missão.

## LEMBRETE IMPORTANTE PARA EXECUTAR A PÁGINA NO Localhost VIA TERMINAL:
cd "C:\Users\elias\OneDrive\Documentos 1\REDe\HomePageHostinger\public_html\apps\web"
$env:NODE_ENV = "development"
$env:HOST = "127.0.0.1"
node --conditions=development --env-file=..\..\.env server.ts

Após inicializar o locahost, acessar http://localhost:3000/ ou http://127.0.0.1:3000

FIM, Por Enquanto...