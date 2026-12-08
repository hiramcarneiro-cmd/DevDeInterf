/*
  JAVASCRIPT: função que padroniza o texto antes de comparar.
  Assim, "Automacao", "automação" e "AUTOMAÇÃO" são tratados como iguais na busca.
*/
function normalizar(texto) {
    return texto
      .normalize('NFD')                  // separa cada letra do seu acento (á vira a + ´)
      .replace(/[\u0300-\u036f]/g, '')   // remove os acentos soltos usando uma expressão regular
      .toLowerCase()                     // tudo em minúsculas
      .trim()                            // remove espaços no começo e no fim
  }
  
  /*
    MANIPULAÇÃO DO DOM: o DOM é a representação da página como objetos que o
    JavaScript consegue ler e alterar. querySelector busca o primeiro elemento
    que corresponde ao seletor CSS (#id, .classe...), e querySelectorAll busca todos.
    Guardamos as referências em constantes para não precisar procurá-las de novo.
  */
  const busca = document.querySelector('#busca')
  const categoria = document.querySelector('#categoria')
  const cards = document.querySelectorAll('#lista .project')
  const status = document.querySelector('#status')
  const chips = document.querySelectorAll('#chips .chip') // botões de filtro rápido
  
  /*
    JAVASCRIPT: esta função lê os filtros, decide quais cartões aparecem
    e atualiza a mensagem de status. Ela é chamada por todos os eventos abaixo.
  */
  function atualizarProjetos() {
    const termo = normalizar(busca.value) // .value é o texto digitado no campo
    let quantidade = 0                    // contador de cartões visíveis
  
    // Percorre cada cartão de projeto, um por vez.
    for (const card of cards) {
      // card.children são os elementos dentro do cartão (categoria, título, descrição, stack).
      // Juntamos o texto de todos eles para a busca encontrar o termo em qualquer parte.
      const texto = [...card.children].map(el => el.textContent).join(' ')
  
      // O cartão "corresponde" se o texto contém o termo digitado.
      const corresponde = normalizar(texto).includes(termo)
  
      // card.dataset.categoria lê o atributo data-categoria do HTML.
      // Se nenhuma categoria foi escolhida (valor vazio), todas passam.
      const categoriaCorreta = !categoria.value || card.dataset.categoria === categoria.value
  
      // MANIPULAÇÃO DO DOM: a propriedade hidden esconde (true) ou mostra (false) o cartão.
      // Ele só fica visível se passar nos dois filtros ao mesmo tempo.
      // O esconder é temporário: o cartão continua no HTML e volta a aparecer
      // assim que o filtro mudar ou for limpo.
      card.hidden = !(corresponde && categoriaCorreta)
  
      if (!card.hidden) quantidade++
    }
  
    // MANIPULAÇÃO DO DOM: marca como ativo o botão da categoria escolhida.
    // aria-pressed muda entre "true" e "false", e o CSS destaca o botão ativo.
    for (const chip of chips) {
      chip.setAttribute('aria-pressed', String(chip.dataset.filtro === categoria.value))
    }
  
    // MANIPULAÇÃO DO DOM: textContent troca o texto do parágrafo de status.
    // O operador ternário (condição ? se_sim : se_não) escolhe a mensagem certa,
    // inclusive o singular ou plural.
    status.textContent = quantidade
      ? quantidade + (quantidade === 1 ? ' projeto encontrado' : ' projetos encontrados')
      : 'Nenhum projeto encontrado.'
  }
  
  /*
    EVENTOS: addEventListener "escuta" uma ação do usuário e executa uma função
    quando ela acontece.
    - 'input': dispara a cada letra digitada ou apagada no campo de busca.
    - 'change': dispara quando o usuário escolhe outra opção na lista de categoria.
  */
  busca.addEventListener('input', atualizarProjetos)
  categoria.addEventListener('change', atualizarProjetos)
  
  /*
    EVENTOS: cada botão de filtro rápido escuta o 'click'. Ao clicar, a categoria do
    botão (data-filtro) é copiada para a lista de categorias, e a função atualiza os
    cartões: os de outras categorias ficam escondidos temporariamente.
  */
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      categoria.value = chip.dataset.filtro
      atualizarProjetos()
    })
  }
  
  /*
    EVENTOS: o evento 'click' do botão "Limpar filtros" zera os dois campos
    (MANIPULAÇÃO DO DOM: alterando .value) e atualiza a lista para mostrar tudo.
    A função é escrita como arrow function (() => { ... }).
  */
  document.querySelector('#limpar').addEventListener('click', () => {
    busca.value = ''
    categoria.value = ''
    atualizarProjetos()
  })
  
  // Roda uma vez ao carregar a página para o contador de projetos já começar correto.
  atualizarProjetos()
