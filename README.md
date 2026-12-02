# Blog Filmes

[![CI](https://github.com/Godoy94/blog-films/actions/workflows/ci.yml/badge.svg)](https://github.com/Godoy94/blog-films/actions/workflows/ci.yml)

Um blog pequeno para buscar filmes e séries, guardar o título como post e abrir a ficha. A lista fica neste navegador: não tem servidor próprio. O mesmo aplicativo existe em Angular, React e Vue, com as mesmas telas.

![Tela inicial do Blog Filmes com o post Breaking Bad](docs/preview-home.png)

## O que ele faz

A página inicial lista os posts. Em **Novo post**, a busca traz os títulos e **Adicionar** guarda o escolhido. **Detalhes** mostra pôster, sinopse, ficha técnica, notas e um link para o IMDb. **Excluir** pede confirmação e apaga o post só deste navegador.

Quando ainda não existe lista salva, o primeiro item é Breaking Bad, lido de um arquivo que vem com o projeto.

![Ficha de Spirited Away, com sinopse, elenco e notas](docs/preview-detalhes.png)

Endereços que não existem caem numa página própria. O texto está em português e o layout se adapta ao celular.

## A chave da OMDb

A busca completa usa a [OMDb API](https://www.omdbapi.com/). A chave é gratuita: peça em [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx).

Ela não entra no Git. Na raiz do repositório:

```bash
cp .env.example .env
```

Abra o `.env` e preencha:

```bash
OMDB_API_KEY=sua_chave_aqui
```

Dá para deixar esse arquivo na raiz, e as três versões encontram. Se preferir, copie o `.env.example` da pasta da versão (`angular/`, `react/` ou `vue/`) e preencha lá. Uma variável já exportada no terminal ganha dos dois arquivos. No React e no Vue, `VITE_OMDB_API_KEY` também é aceita.

Sem a chave, o aplicativo continua abrindo. A lista de posts funciona, e a busca e os detalhes usam uma amostra que vem no código: Breaking Bad, Spirited Away, Interstellar, Matrix, O Poderoso Chefão e Parasita, inclusive pelos nomes em português (Interestelar, A Viagem de Chihiro, Parasita). A tela avisa que aquilo é a amostra. Com a chave preenchida, a consulta vai para a OMDb e o aviso some.

A chave é colocada no JavaScript na hora do build, do mesmo jeito que a versão Angular já fazia. Não use uma chave que você não queira ver num site público.

Na Vercel, o `vercel.json` publica a versão Angular (`angular/dist/blog-filmes`). Crie `OMDB_API_KEY` nos ambientes Production e Preview e faça um deploy novo.

## As três versões

É preciso ter Node.js 18 ou superior.

| Pasta | Como é feita | No navegador |
| --- | --- | --- |
| `angular/` | Angular 16, TypeScript, Bootstrap 5 | http://localhost:4200 |
| `react/` | React 19, Vite, TypeScript, Bootstrap 5 | http://localhost:5173 |
| `vue/` | Vue 3, Vite, TypeScript, Bootstrap 5 | http://localhost:5174 |

### Angular

```bash
cd angular
npm ci
npm start
```

### React

```bash
cd react
npm ci
npm start
```

### Vue

```bash
cd vue
npm ci
npm start
```

Os testes não chamam a OMDb. A rede é simulada, e o caso sem chave usa a amostra. Na raiz, `npm test` roda os três, e `npm run build` gera os três pacotes. Dentro de cada pasta, os mesmos comandos valem só para aquela versão:

```bash
npm test
npm run build
```

O Angular abre o Chrome em modo headless. React e Vue usam o Vitest com jsdom.

O workflow [CI](https://github.com/Godoy94/blog-films/actions/workflows/ci.yml) faz a instalação, o build e os testes das três versões a cada push e em cada pull request.

## Autor

Gustavo Godoy — [github.com/Godoy94](https://github.com/Godoy94)
