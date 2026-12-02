# sotaque-site

Site do Sotaque. Hoje é a landing page; depois entram a política de privacidade (exigida pelas lojas, porque o app grava a voz), os termos de uso e o suporte.

HTML, CSS e um pouco de JS, sem build: `index.html`, `styles.css`, `main.js` (animações) e `assets/`. As animações respeitam o "reduzir movimento" do aparelho.

## Ver local

```sh
python -m http.server 8000   # http://localhost:8000
```

## Deploy

Qualquer hospedagem estática serve, sem comando de build e com a raiz do repositório como pasta publicada. Vercel: importe o repositório e deixe "Framework: Other". Cloudflare Pages: "Build command" vazio, "Build output directory" `/`.

## De onde veio

A primeira versão foi gerada da tela "Landing page" do [sotaque-design-system](https://github.com/DaviAlcanfor/sotaque-design-system) (`screens/Landing.dc.html`), com os tokens e componentes de lá em `styles.css` e regras novas para telas menores no fim do arquivo. A partir de agora o site é editado aqui.

## Falta antes de publicar

- O botão "Abrir no WhatsApp" aponta para `#`: trocar pelo link `https://wa.me/<número>` quando o número do bot for público. Hoje o bot usa o número de teste da Meta, só para a allowlist.
- Página de política de privacidade e termos.
- Imagem de compartilhamento (`og:image`).

## Licença

O código está sob MIT (`LICENSE`). A marca (nome, logo, Tico e os retratos dos tutores em `assets/`) não está incluída: todos os direitos reservados. As fontes vêm do Google Fonts (SIL Open Font License).
