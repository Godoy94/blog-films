# Blog Filmes

Aplicação em Angular para buscar filmes e séries na [OMDb API](https://www.omdbapi.com/), salvar os títulos como posts e abrir a ficha de cada um. Os posts ficam neste navegador: o projeto sobe com um comando e publica na Vercel como site estático.

![Tela inicial do Blog Filmes com o post Breaking Bad](docs/preview-home.png)

## O que faz

A página inicial lista os posts salvos. Em **Novo post**, a busca consulta a OMDb e **Adicionar** guarda o título. **Detalhes** mostra pôster, sinopse, ficha técnica e notas, com link para o IMDb. **Excluir** pede confirmação e apaga o post só deste navegador.

Quando ainda não há lista salva, o primeiro item é Breaking Bad, lido de `src/app/data/db.json`.

![Ficha de Spirited Away, com sinopse, elenco e notas](docs/preview-detalhes.png)

## Stack

- Angular 16 e TypeScript
- Bootstrap 5
- RxJS
- [OMDb API](https://www.omdbapi.com/)
- `localStorage` para os posts

## Funcionalidades

- Busca de filmes e séries
- Aviso claro quando `OMDB_API_KEY` não está configurada ou é inválida
- Lista com pôster, ano e tipo (filme, série, episódio ou jogo)
- Ficha do título e link para o IMDb
- Incluir e excluir posts sem servidor próprio
- Layout que se adapta ao celular, textos em português e navegação por teclado
- Página para endereços que não existem

## Como executar

É preciso ter Node.js 18 ou superior e npm.

1. Clone o repositório e entre na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo de ambiente a partir do exemplo:

   ```bash
   cp .env.example .env
   ```

4. Peça uma chave gratuita em [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) e coloque o valor em `OMDB_API_KEY`.
5. Inicie a aplicação:

   ```bash
   npm start
   ```

6. Abra [http://localhost:4200](http://localhost:4200).

Sem a chave, a lista de posts continua disponível. A busca e a tela de detalhes explicam como definir `OMDB_API_KEY`.

Para gerar o build de produção e rodar os testes:

```bash
npm run build
npm test
```

## Deploy na Vercel

O arquivo `vercel.json` define o build (`npm run build`), a pasta publicada (`dist/blog-filmes`) e um rewrite para `index.html`. Assim, atualizar a página em `/new-post` ou `/details-post/...` continua dentro da aplicação.

Na Vercel, crie a variável `OMDB_API_KEY` nos ambientes Production e Preview e faça um novo deploy. O script `scripts/write-env.js` lê essa variável na hora do build. A chave não entra no Git.

## Demo

Demo ao vivo: em breve.

Quando o projeto estiver no ar, troque esta linha pelo endereço publicado, por exemplo `https://blog-filmes.vercel.app`.

## Autor

Gustavo Godoy — [github.com/Godoy94](https://github.com/Godoy94)
