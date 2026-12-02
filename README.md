<div align="center">

<a href="https://davialcanfor.github.io/sotaque-site/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/DaviAlcanfor/sotaque-design-system/main/brand/sotaque-logo-reverse.svg">
    <img src="https://raw.githubusercontent.com/DaviAlcanfor/sotaque-design-system/main/brand/sotaque-logo.svg" alt="Sotaque" width="260">
  </picture>
</a>

# sotaque-site

**Site e landing page.**

![HTML e CSS](https://img.shields.io/badge/HTML_e_CSS-12372F?logo=html5&logoColor=white) [![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-12372F?logo=github&logoColor=white)](https://davialcanfor.github.io/sotaque-site/) [![License MIT](https://img.shields.io/badge/License_MIT-F4B331)](LICENSE)

Parte do Sotaque, tutor de idiomas para brasileiros:<br>
[core-api](https://github.com/DaviAlcanfor/sotaque-core-api) · [agents](https://github.com/DaviAlcanfor/sotaque-agents) · [channels](https://github.com/DaviAlcanfor/sotaque-channels) · [app](https://github.com/DaviAlcanfor/sotaque-app) · [database](https://github.com/DaviAlcanfor/sotaque-database) · [design-system](https://github.com/DaviAlcanfor/sotaque-design-system) · **site**

</div>

---

## Sobre

O site do Sotaque, no ar em **https://davialcanfor.github.io/sotaque-site/**. Hoje é a landing page; depois entram a política de privacidade (as lojas exigem, porque o app grava a voz), os termos de uso e o suporte.

## O que tem aqui

| Arquivo | Conteúdo |
|---|---|
| `index.html` | A landing |
| `css/sotaque.css` | Tokens e componentes `sq-*`, copiados do design system (não edite aqui) |
| `css/site.css` | O estilo da landing, por seção, com as regras de celular no fim |
| `js/main.js` | O chat do topo que digita, os links do topo que trocam de idioma, a escolha de idioma e nível e o streak |
| `assets/` | `brand/`, `tutors/`, `topics/`, `culture/` (pixel art de cada país) e `flags/` |

Sem build e sem dependências. As animações respeitam o "reduzir movimento" do aparelho.

## Como usar

```sh
python -m http.server 8000   # http://localhost:8000
```

A primeira versão foi gerada da tela `screens/Landing.dc.html` do [sotaque-design-system](https://github.com/DaviAlcanfor/sotaque-design-system). A partir de agora o site é editado aqui.

## Deploy

GitHub Pages, publicando o `main` direto: cada push atualiza o site em um ou dois minutos. O Pages guarda o CSS e o JS por 10 minutos no navegador, então, ao mudar `css/` ou `js/`, aumente o `?v=` dos três links no `index.html`.

## Falta antes de divulgar

- O botão "Abrir no WhatsApp" aponta para `#`: trocar por `https://wa.me/<número>` quando o número do bot for público (hoje é o número de teste da Meta, só para a allowlist).
- Política de privacidade e termos de uso.
- Imagem de compartilhamento (`og:image`).

## Licença

Código sob a licença MIT ([LICENSE](LICENSE)). A marca (nome, logo, Tico, tutores e ilustrações) não entra na licença MIT: todos os direitos reservados. As fontes vêm do Google Fonts (SIL Open Font License).

<div align="center">

Feito por [Davi Alcanfor](https://github.com/DaviAlcanfor)

</div>
