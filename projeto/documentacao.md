# Documentação · Portfólio de TI

**Autor:** Hiram Pessoa Carneiro
**Tecnologias:** HTML5, CSS3 e JavaScript (sem frameworks ou bibliotecas)

## 1. Visão geral

Página de portfólio com apresentação pessoal e uma lista de projetos. O visitante pode **buscar** projetos por texto e **filtrar** pelas tecnologias usadas (Inteligência Artificial · Automação, HTML · CSS · JavaScript ou Python). Os projetos que não correspondem ao filtro ficam **escondidos temporariamente** e voltam a aparecer quando o filtro é alterado ou limpo.

Projetos exibidos:

| Projeto | Categoria do filtro (`data-categoria`) |
|---|---|
| LinkedIn Bot | Inteligência Artificial · Automação |
| Calculadora Web | HTML · CSS · JavaScript |
| Portfólio de TI | HTML · CSS · JavaScript |
| Calculadora em Python | Python |

## 2. Estrutura de arquivos

```
portfolio/
├── index.html      # estrutura e conteúdo da página
├── style.css       # aparência e responsividade
├── script.js       # busca, filtros e interação
├── wireframe.svg   # esboço das telas (também em wireframe.png)
└── documentacao.md # este documento
```

Os três arquivos principais precisam ficar **na mesma pasta**, pois o `index.html` carrega `style.css` e `script.js` pelo nome. Para executar, basta abrir o `index.html` no navegador.

## 3. Wireframe

![Wireframe do portfólio nas versões desktop e celular](wireframe.svg)

O esboço mostra duas versões (os botões de filtro do esboço ainda aparecem com os nomes antigos Web, Automação e Python; no código, eles usam as tecnologias):

- **Desktop (a partir de 992px):** cartões em 3 colunas e filtros em uma única linha.
- **Celular (até 767px):** tudo em uma coluna, com os filtros empilhados e os botões de categoria quebrando de linha.

Entre 768px e 991px (tablet), os cartões ficam em 2 colunas.

## 4. HTML5 semântico

O `index.html` usa tags que descrevem o papel de cada parte da página:

| Tag | Função na página |
|---|---|
| `<header>` | Apresentação: nome, subtítulo, frase de apresentação e link para os projetos |
| `<main>` | Conteúdo principal |
| `<section id="projetos">` | Bloco dos projetos, ligado ao título por `aria-labelledby` |
| `<article>` | Cada projeto, como item independente |
| `<footer>` | Rodapé |

Outros pontos:

- `lang="pt-BR"` informa o idioma da página.
- Cada campo tem um `<label for="...">` associado, o que ajuda leitores de tela e aumenta a área de clique.
- O parágrafo de status usa `role="status"`, então leitores de tela anunciam a nova quantidade de projetos a cada filtro.
- Os botões de categoria usam `aria-pressed` para indicar qual está ativo.
- Cada `<article>` guarda sua categoria no atributo `data-categoria`, que o JavaScript lê para filtrar.

## 5. CSS e design responsivo

- **Variáveis CSS (`:root`):** a paleta verde e preto fica em um só lugar (`--fundo`, `--verde`, `--superficie` etc.). Para trocar o tema, basta editar esses valores.
- **Meta viewport:** faz a página se ajustar à largura real do celular.
- **Abordagem mobile first:** as regras base valem para telas pequenas e as media queries ampliam o layout.
- **CSS Grid:** organiza os filtros e os cartões em colunas.
- **Flexbox:** organiza os botões de categoria, que quebram de linha quando falta espaço.
- **`clamp()`:** faz o título e o espaçamento do topo crescerem ou diminuírem com a largura da tela.
- **`:focus-visible`:** mostra um contorno verde ao navegar pelo teclado.
- **`[hidden]`:** regra com `!important` que garante que os cartões escondidos pelo JavaScript realmente desapareçam.

| Largura da tela | Cartões | Filtros |
|---|---|---|
| até 767px | 1 coluna | empilhados |
| 768px a 991px | 2 colunas | em uma linha |
| a partir de 992px | 3 colunas | em uma linha |

## 6. JavaScript

### Funções

| Função | O que faz |
|---|---|
| `normalizar(texto)` | Remove acentos, converte para minúsculas e tira espaços das pontas. Assim, "automacao" encontra "Automação". |
| `atualizarProjetos()` | Lê a busca e a categoria, esconde ou mostra cada cartão, atualiza a mensagem de status e destaca o botão de categoria ativo. |

### Eventos

| Elemento | Evento | Ação |
|---|---|---|
| Campo de busca | `input` | Filtra a cada letra digitada |
| Lista de categoria | `change` | Filtra ao escolher outra categoria |
| Botões de categoria | `click` | Copia a categoria do botão para a lista e filtra |
| Botão "Limpar filtros" | `click` | Zera busca e categoria e mostra todos os projetos |

### Manipulação do DOM

- `querySelector` e `querySelectorAll` obtêm as referências dos elementos.
- `card.hidden = true/false` esconde ou mostra cada projeto. O cartão **continua no HTML**, então o efeito é temporário.
- `card.dataset.categoria` lê o atributo `data-categoria` de cada cartão.
- `status.textContent` troca a mensagem de contagem (singular, plural ou "Nenhum projeto encontrado.").
- `setAttribute('aria-pressed', ...)` atualiza qual botão de categoria está ativo.

### Fluxo do filtro

1. O visitante digita na busca ou escolhe uma categoria.
2. O evento correspondente chama `atualizarProjetos()`.
3. Para cada cartão, a função verifica se o texto contém o termo buscado **e** se a categoria coincide.
4. Os cartões que não passam nos dois testes recebem `hidden`.
5. O contador de projetos e o botão ativo são atualizados.

## 7. Como adicionar um novo projeto

Copie um bloco `<article>` dentro de `#lista` no `index.html` e altere o conteúdo:

```html
<article class="project" data-categoria="HTML · CSS · JavaScript">
  <p class="category">Web</p>
  <h3>Nome do projeto</h3>
  <p>Descrição curta do projeto.</p>
  <p class="stack">Tecnologias usadas</p>
</article>
```

Escreva em `data-categoria` exatamente o mesmo texto de uma das opções da lista `#categoria`. Se for uma combinação nova de tecnologias, acrescente também uma `<option>` na lista `#categoria` e um botão em `#chips`, usando o mesmo texto em `data-filtro`. O contador inicial ("4 projetos encontrados") é recalculado pelo JavaScript ao carregar a página.

## 8. Possíveis melhorias

- Adicionar links para o GitHub ou para a demonstração de cada projeto.
- Incluir foto e seção de contato.
- Permitir ordenar os projetos (por nome ou categoria).
