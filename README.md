# Brasil Municípios

Aplicação web SPA (Single Page Application) desenvolvida em React.js que permite pesquisar e explorar municípios brasileiros utilizando a API pública do IBGE.

## Funcionalidades

- Busca de municípios por nome
- Filtro por estado (UF) e região do Brasil
- Validação de campos obrigatórios em tempo real
- Listagem dos resultados em cards
- Painel de detalhes do município (nome, estado, região, mesorregião, microrregião e código IBGE)
- Indicador de carregamento e mensagens de erro

## Tecnologias

| Tecnologia | Finalidade |
|------------|------------|
| React.js + Vite | Framework e bundler |
| React Hook Form | Gerenciamento e validação de formulários |
| Context API + useReducer | Gerenciamento de estado global |
| IBGE API | Fonte de dados pública |

## Como executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## API utilizada

[IBGE Localidades](https://servicodados.ibge.gov.br/api/docs/localidades)

## Autor

Antonio Freire — Projeto 1 — Programação Web Fullstack (UTFPR)
