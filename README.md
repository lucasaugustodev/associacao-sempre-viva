# Associação Sempre Viva

Site da associação com informações sobre acolhimento, assembleia de constituição e participação de associados fundadores. [Abrir o site no GitHub Pages](https://lucasaugustodev.github.io/associacao-sempre-viva/).

[![Prévia da página inicial da Associação Sempre Viva](docs/previa.webp)](https://lucasaugustodev.github.io/associacao-sempre-viva/)

## Prévia local

Na raiz do projeto, com o Python 3 instalado, execute

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra [a página inicial local](http://127.0.0.1:8000/). Para encerrar o servidor, pressione Ctrl+C.

## Publicação

O GitHub Actions publica o conteúdo de `dist/` a cada envio à branch `main`. Também é possível iniciar o fluxo pela aba Actions do repositório.
