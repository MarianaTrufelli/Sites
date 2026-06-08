```markdown
# Ótica Helena — Versao Upgrade

Este diretório contém a "Versao Upgrade" do site da Ótica Helena — a versão nova/modernizada que será integrada com a Versao Atual. Use este README para entender a arquitetura, como rodar/gerar builds e as convenções para desenvolver aqui.

Sumário
- Sobre
- Tecnologias
- Estrutura do projeto
- Como rodar localmente (sem Git local e com git)
- Build / Produção
- Deploy recomendados
- Branching e fluxo de trabalho
- Checklist antes de abrir PR
- Contato / Suporte

Sobre
------
A Versao Upgrade é uma versão atualizada do site com foco em:
- Design moderno e responsivo
- Melhor experiência mobile
- Componentização do layout (header/footer) para facilitar a fusão com a Versao Atual
- Boas práticas de SEO e acessibilidade (meta tags, JSON‑LD, aria)
- Preparada para integrar com serviços (Formspree / SendGrid) ou manter widgets (Elfsight)

Tecnologias
-----------
- HTML5, CSS3, JavaScript (vanilla)
- Tailwind CSS (pode estar via CDN ou build — este repositório tem configuração para ambos)
- Flexslider / pequenas libs para carrossel (se usadas)
- Elfsight widgets (opcional / integrados como snippets)
- Google Tag / AW (presente na Versao Atual; conservar quando integrar)
- (Opcional) Node.js + npm para workflow local e build do Tailwind

Estrutura sugerida
------------------
- index.html              — homepage (Versao Upgrade)
- sobre.html              — página Sobre
- contato.html            — página Contato (pode conter widget ou form nativo)
- css/                   — estilos custom (ou saída do build Tailwind)
- js/                    — scripts (main.js, helpers)
- images/                — imagens/ícones/assets
- README.md              — este arquivo
- .gitignore
- package.json (opcional) — se usar build local

Como rodar localmente
---------------------
Opção A — Sem Node / build (rápido)
- Se a Versao Upgrade está configurada usando o CDN do Tailwind, basta abrir `index.html` no navegador (ou usar um servidor estático simples).
- Recomendo servir com um servidor estático local para evitar problemas de CORS nos widgets (ex.: Live Server, http-server).

Opção B — Com Node + Tailwind build (recomendado para desenvolvimento)
1. Instalar Node.js (v16+)
2. Instalar dependências (se houver package.json)
   npm install
3. Rodar modo de desenvolvimento (exemplo usando Tailwind CLI)
   npx tailwindcss -i ./src/input.css -o ./css/tailwind.css --watch
   # abrir index.html em um servidor (ex.: npx http-server . -p 8080)
4. Fazer alterações nos arquivos .html, .js, .css; o Tailwind watch recompila automaticamente.

Observação: se não houver package.json, não é obrigatório usar Node — esta etapa é opcional e depende de como o projeto foi enviado.

Build / Produção
----------------
- Se estiver usando Tailwind com build:
  1. npm run build (ou o comando definido em package.json)
  2. Isso gera os arquivos CSS otimizados em `css/` (minificados)
- Otimize imagens para produção (WebP / srcset / lazy-loading)
- Remova comentários de debug em JS e console.log antes do deploy

Deploy recomendados
-------------------
- Netlify / Vercel: integração direta com o repositório e previews por PR (recomendado)
- GitHub Pages: funciona para site estático simples (pode usar Action para publicar)
- Hospedagem tradicional: enviar os arquivos do build/minificados para o host

Branching e fluxo de trabalho (recomendado)
------------------------------------------
- main — produção (não alterar diretamente; só via PR)
- versao-upgrade — branch que contém esta versão (importe aqui)
- versao-atual — branch com snapshot da versão online
- develop — branch de integração entre Versao Atual e Versao Upgrade
- feature/<nome> — branches pequenas para cada mudança (feature/header, feature/form)

Fluxo sugerido (web-only / PRs)
1. Crie branch `versao-upgrade` e faça upload dos arquivos desta versão.
2. Crie `develop` como branch de integração.
3. Para cada componente (header/footer/form/slider) crie `feature/*` branch a partir de `develop`, abra PR para `develop`, revise no preview e depois faça merge.
4. Ao final, abra PR de `develop -> main` para deploy.

Checklist antes de abrir PR
---------------------------
- [ ] PR pequeno e focado (um componente / ajuste)
- [ ] Não existem credenciais embutidas (.env, chaves)
- [ ] Meta tags / JSON-LD mantidos ou atualizados conforme necessário
- [ ] Todos os links target="_blank" têm rel="noopener noreferrer"
- [ ] Widgets externos (Elfsight) testados no preview
- [ ] Formulário de contato validado (ou instruções claras para integração)
- [ ] Testes básicos de responsividade no DevTools (mobile/tablet/desktop)
- [ ] Acessibilidade mínima verificada (alt nas imagens, labels em inputs)
- [ ] Imagens otimizadas / uso de lazy-loading onde aplicável

Boas práticas e notas
- Evite misturar duas grandes frameworks CSS em produção (Bootstrap + Tailwind) — prefira migrar por etapas.
- Mantém sempre um backup da Versao Atual antes de qualquer merge com a Versao Upgrade.
- Se usar Elfsight, confirme que a conta/ID do widget está ativa (os snippets aparecem apenas com o script certo).
- Para formulários, se optar por enviar e‑mails direto, use Formspree/Netlify Forms para evitar precisar de backend.

Contribuindo
------------
1. Crie um issue descrevendo o que vai mudar (se aplicável).
2. Crie uma branch `feature/<nome>` a partir de `develop`.
3. Faça commits pequenos e descritivos.
4. Abra PR para `develop` com checklist preenchido.
5. Ao aprovar e testar no preview, o PR será mesclado.

Licença
-------
- Sugerimos MIT como licença padrão para este repositório. Ajuste conforme necessidade do projeto/cliente.

Contato / Suporte
-----------------
- Se precisar de ajuda para:
  - configurar previews (Netlify / Vercel),
  - configurar GitHub Actions para Lighthouse,
  - integrar formulários (Formspree / SendGrid),
  - preparar PRs para mesclagem com Versao Atual
  envie uma mensagem no repositório (Issues) com detalhes e eu te guio passo a passo.

```
