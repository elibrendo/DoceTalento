const LOJA = {
  whatsapp: '5535998380259',
  mensagemPedido: 'Olá! Gostaria de fazer o seguinte pedido:',
  mensagemContato: 'Olá! Vim pelo link da Doce Talento.',
  maxProdutos: 50,
};

// tipo: 'percentual' (valor em %) ou 'fixo' (valor em R$). Códigos em MAIÚSCULAS.
const CUPONS = [
  { codigo: 'TESTE', tipo: 'percentual', valor: 10 },
];

const CATEGORIAS = [
  { id: 'natal', nome: '🎄 Natal' },
  { id: 'todos', nome: 'Tudo' },
  { id: 'bolachinhas', nome: 'Bolachinhas' },
  { id: 'doces', nome: 'Doces' },
  { id: 'pudins', nome: 'Pudins' },
];

// Cada produto tem:
//   midias: lista de arquivos (fotos .jpeg/.jpg ou vídeos .mp4). Mais de um vira galeria de arrastar.
//   (deixe os vídeos primeiro na lista para aparecerem antes das fotos)
//   categoria: um id ou uma lista de ids (ex.: ['pudins', 'natal'] aparece nas duas abas).
//   opcoes: tamanhos/quantidades do menor para o maior; a primeira já vem selecionada.
const KG = [
  { rotulo: '250 g', preco: 9.5 },
  { rotulo: '500 g', preco: 19 },
  { rotulo: '1 kg', preco: 38 },
];

const PRODUTOS = [
  {
    nome: 'Sequilhos',
    midias: ['img/novos/1.jpeg'],
    opcoes: KG,
    categoria: 'bolachinhas',
  },
  {
    nome: 'Goiabinha',
    midias: ['img/novos/goiabinha.jpeg'],
    opcoes: KG,
    categoria: 'bolachinhas',
  },
  {
    nome: 'Nata',
    midias: ['img/novos/nata.jpeg'],
    opcoes: KG,
    categoria: 'bolachinhas',
  },
  {
    nome: 'Bolachinha de coco',
    midias: ['img/novos/3.jpeg'],
    opcoes: KG,
    categoria: 'bolachinhas',
  },
  {
    nome: 'Bolachinha de queijo',
    midias: ['img/novos/4.jpeg'],
    opcoes: KG,
    categoria: 'bolachinhas',
  },
  {
    nome: 'Bolachinha de chocolate',
    midias: ['img/novos/5.jpeg'],
    opcoes: [
      { rotulo: '200 g', preco: 10 },
      { rotulo: '400 g', preco: 19 },
    ],
    categoria: 'bolachinhas',
  },
  {
    nome: 'Bolachinha de limão',
    midias: ['img/novos/6.jpeg'],
    opcoes: KG,
    categoria: 'bolachinhas',
  },
  {
    nome: 'Brownie',
    descricao: 'Consulte os sabores disponíveis.',
    midias: ['img/novos/7.jpeg', 'img/novos/8.jpeg', 'img/novos/9.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 12 }],
    categoria: 'doces',
  },
  {
    nome: 'Brownie nuvem',
    midias: ['img/novos/10.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 25 }],
    categoria: 'doces',
  },
  {
    nome: 'Palha italiana de Oreo',
    midias: ['img/novos/11.jpeg', 'img/novos/12.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 12 }],
    categoria: 'doces',
  },
  {
    nome: 'Bombom de brownie',
    descricao: 'Consulte os recheios disponíveis.',
    midias: ['img/novos/13.jpeg', 'img/novos/14.jpeg', 'img/novos/15.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 13 }],
    categoria: 'doces',
  },
  {
    nome: 'Pão de mel',
    descricao: 'Recheio de doce de leite.',
    midias: ['img/novos/18.mp4', 'img/novos/16.jpeg', 'img/novos/17.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 10 }],
    categoria: 'doces',
  },
  {
    nome: 'Cones',
    descricao: 'Consulte os sabores disponíveis.',
    midias: ['img/novos/22.mp4', 'img/novos/19.jpeg', 'img/novos/20.jpeg', 'img/novos/21.jpeg'],
    opcoes: [
      { rotulo: '1 unidade', preco: 12 },
      { rotulo: '2 unidades', preco: 20 },
    ],
    categoria: 'doces',
  },
  {
    nome: 'Bombom de morango',
    midias: ['img/novos/24.mp4', 'img/novos/23.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 10 }],
    categoria: 'doces',
  },
  {
    nome: 'Pudim',
    descricao: 'Porção aproximada de 8 fatias.',
    midias: ['img/novos/pudim pequeno.jpeg'],
    opcoes: [{ rotulo: '900 g', preco: 35 }],
    categoria: ['pudins', 'natal'],
  },
  {
    nome: 'Pudim grande',
    descricao: 'Porção aproximada de 16 fatias.',
    midias: ['img/novos/pudim grande.jpeg'],
    opcoes: [{ rotulo: '1,6 kg', preco: 45 }],
    categoria: ['pudins', 'natal'],
  },
  {
    nome: 'Trufa lembrança natalina',
    descricao: 'Sabor brigadeiro.',
    midias: ['img/natal/trufa-lembranca.mp4', 'img/natal/trufa-lembranca.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 8 }],
    categoria: 'natal',
  },
  {
    nome: 'Pão de mel natalino',
    descricao: 'Recheio de doce de leite.',
    midias: ['img/natal/pao-de-mel-natalino.mp4', 'img/natal/pao-de-mel-natalino.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 15 }],
    categoria: 'natal',
  },
  {
    nome: 'Quadradinho dois amores',
    descricao: 'Brigadeiro branco com tradicional.',
    midias: ['img/natal/quadradinho-dois-amores.mp4', 'img/natal/quadradinho-dois-amores.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 8 }],
    categoria: 'natal',
  },
  {
    nome: 'Caixa brownie grande',
    descricao: 'Recheios de brigadeiro com ninho com Nutella ou doce de leite.',
    midias: ['img/natal/caixa-brownie-grande-1.jpeg', 'img/natal/caixa-brownie-grande-2.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 40 }],
    categoria: 'natal',
  },
  {
    nome: 'Árvore natalina',
    descricao: 'Recheio de brigadeiro.',
    midias: ['img/natal/arvore-natalina.mp4', 'img/natal/arvore-natalina.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 12 }],
    categoria: 'natal',
  },
  {
    nome: 'Barra Papai Noel',
    descricao: 'Brigadeiro tradicional ou ninho.',
    midias: ['img/natal/barra-papai-noel.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 20 }],
    categoria: 'natal',
  },
  {
    nome: 'Caixinha de mini brownies',
    descricao: 'Vem com: 2 ninho com Oreo, 2 brigadeiro e 2 brigadeiro com nozes.',
    midias: ['img/natal/caixinha-mini-brownies.mp4', 'img/natal/caixinha-mini-brownies.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 20 }],
    categoria: 'natal',
  },
  {
    nome: 'Sacola doce Natal',
    descricao: 'Vem com: 5 cookies tradicionais, 1 cookie red velvet e 6 mini pães de mel.',
    midias: ['img/natal/sacola-doce-natal.mp4', 'img/natal/sacola-doce-natal.jpeg'],
    opcoes: [{ rotulo: 'Unidade', preco: 30 }],
    categoria: 'natal',
  },
  {
    nome: 'Bolachas natalinas',
    descricao: 'Bolachas amantegadas decoradas com chocolate.',
    midias: ['img/natal/bolachas-natalinas.mp4', 'img/natal/bolachas-natalinas.jpeg'],
    opcoes: [{ rotulo: 'Aprox. 250 g', preco: 20 }],
    categoria: 'natal',
  },
];
