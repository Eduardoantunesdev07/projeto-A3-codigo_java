# Fluxora — Gestão de Fluxo

Frontend final do protótipo acadêmico de gestão de projetos, solicitações e tarefas.
O código Java existente foi preservado. A interface web deste protótipo utiliza React, Vite e JavaScript.

## Executar no computador

Instale o Node.js 24 e, na pasta do projeto, execute:

```sh
npm ci
npm run dev
```

Abra o endereço que o Vite informar, incluindo a subpasta `/projeto-A3-codigo_java/`.
Não abra o `index.html` diretamente: o navegador precisa receber a versão processada pelo Vite.

## Compilar e conferir a publicação

```sh
npm run build
npm run preview
```

O resultado fica em `dist/`. A configuração `base` corresponde ao nome deste repositório.
O logotipo, favicon e script funcional usam essa mesma base para funcionar no GitHub Pages.

## Publicar no GitHub Pages

1. Envie os arquivos deste projeto para a raiz da branch `main`, incluindo `src`, `public`, `.figma/make/site.json` e `.github/workflows/deploy-pages.yml`.
2. No repositório, abra **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
3. Na aba **Actions**, execute **Publicar Fluxora no GitHub Pages → Run workflow**. Novos envios para `main` também publicam automaticamente.
4. Aguarde os jobs `build` e `deploy` ficarem verdes.
5. Abra https://eduardoantunesdev07.github.io/projeto-A3-codigo_java/ e atualize com Ctrl+F5.

O workflow instala as dependências, compila e publica somente a pasta `dist`.

## Funcionalidades

- Visão geral e indicadores.
- Cadastro e edição de projetos.
- Registro e acompanhamento de solicitações.
- Aprovação/rejeição e geração de tarefas.
- Tarefas por etapa, relatórios e exportação JSON.
- Demonstração de perfis e permissões.

## Dados do protótipo

Os dados ficam no `localStorage` do navegador: não são compartilhados entre computadores.
A troca de perfil é demonstrativa. Esta versão não possui autenticação real nem conexão do frontend com o backend Java.
Para reiniciar a demonstração, no console do navegador:

```js
localStorage.removeItem('fluxora-demo-v1');
location.reload();
```

## Correção da tela branca

O site anterior apontava diretamente para `/src/main.tsx`, sem compilação, e o repositório não continha `src` e `public`.
Esta atualização inclui os arquivos finais do frontend, corrige os caminhos para a subpasta do GitHub Pages e acrescenta a publicação automática.
