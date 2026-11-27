/* =====================================================================
   HORIZONTE AGÊNCIA DE VIAGENS — DADOS EDITÁVEIS
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa abrir para trocar preços,
   datas, etiquetas promocionais, avaliações e perguntas frequentes.
   Não é preciso mexer no HTML. Não há banco de dados nem painel: o que
   está escrito aqui é exatamente o que o site exibe.

   COMO EDITAR UM PACOTE
   1) Localize o destino na lista "DESTINOS" (mais abaixo).
   2) Preencha só o que quiser mostrar. Campo vazio ("") = não aparece.
   3) Salve o arquivo e atualize a página no navegador.

   PREÇOS (campos de cada destino)
     parcelas          → quantidade de parcelas.            Ex.: 10
     valorParcela      → valor de cada parcela.             Ex.: 199.95  ou  "199,95"
     condicaoPagamento → texto após o "x".                  Ex.: "sem juros"
     precoVista        → valor total à vista.               Ex.: 1999.50 ou "1.999,50"
     precoPorPessoa    → preço "a partir de ... por pessoa". Se "parcelas" estiver preenchido
                         e "valorParcela" vazio, aparece também "ou em até Nx sem juros"
                         (sem calcular o valor da parcela).
     promocao          → etiqueta dentro da caixa de preço. Ex.: "BLACK NOVEMBER"

   Os valores são formatados sozinhos em Real (R$). O site NÃO calcula nada:
   o que você digitar é o que aparece. Sem valor preenchido, o card mostra
   "Consulte o valor" (nunca R$ 0,00).

   ATENÇÃO com números: use ponto para decimais quando for número (1999.5)
   ou texto com vírgula ("1.999,50"). Evite "1.999" sem vírgula.
   ===================================================================== */

const CONFIG = {
  whatsappNumero: "5538999819222",          // DDI + DDD + número, sem espaços
  whatsappExibicao: "(38) 99981-9222",
  instagramUrl: "https://www.instagram.com/horizonteagenciadeviagens/",
  instagramUsuario: "@horizonteagenciadeviagens",
  cadasturUrl: "https://cadastur.turismo.gov.br/cadastur/#!/public/qrcode/52693647000140",

  // true  = os pacotes só aparecem depois que o visitante escolhe o local de embarque.
  // false = os pacotes ficam sempre visíveis e a escolha é exigida ao clicar em "Consultar pacote".
  exigirEmbarqueParaVerPacotes: true,

  // Intervalo da passagem automática dos carrosséis (sorteado entre os dois valores, em ms).
  intervaloCarrosselMs: [5000, 7000],

  mensagemGeral:
    "Olá! Gostaria de obter mais informações sobre os serviços da Horizonte Agência de Viagens. Poderia me ajudar?",
  mensagemFlutuante:
    "Olá! Gostaria de falar com um consultor da Horizonte Agência de Viagens. Poderia me ajudar?",

  // Texto exibido em "Origem:" nos cards quando o visitante escolhe "Outros locais de embarque".
  origemOutros: "Outro local de embarque (qualquer aeroporto do Brasil)",

  // Mensagem do botão que aparece quando o visitante escolhe "Outros locais de embarque".
  mensagemOutrosEmbarques:
    "Olá! Gostaria de consultar valores de pacotes com saída de outros locais de embarque. Poderia me ajudar?",

  // Frases acrescentadas à mensagem de cada pacote, conforme o embarque escolhido.
  embarque: {
    moc: "Meu local de embarque desejado é Montes Claros - MG.",
    outros: "Gostaria de consultar outras opções de locais de embarque.",
  },
};

/* Gera os caminhos das fotos: assets/img/destinos/<pasta>/1.jpg, 2.jpg ... */
const fotos = (pasta, quantidade) =>
  Array.from({ length: quantidade }, (_, i) => `assets/img/destinos/${pasta}/${i + 1}.jpg`);

/* =====================================================================
   DESTINOS — 14 PACOTES
   ---------------------------------------------------------------------
   Campos de cada pacote (copie um bloco para criar outro):
     id               identificador interno (não repetir)
     nome             título do card
     complementoNome  texto extra no título. Ex.: "BLACK NOVEMBER" → "Gramado - RS - BLACK NOVEMBER"
     destino          linha "Destino:"
     categoria        "nacional" ou "internacional"
     textoInteresse   (opcional) trecho da mensagem do WhatsApp. Padrão: "na viagem para <nome>"
     imagens          fotos do carrossel (pasta + quantidade)
     etiquetaFoto     etiqueta sobre a foto. Ex.: "OFERTA ESPECIAL", "ÚLTIMAS VAGAS" (vazio = não aparece)
     origem           origem da viagem
     dataIda / dataVolta   Ex.: "04/04/2027"
     outrasDatas      Ex.: "Outras datas disponíveis de março a outubro de 2027, exceto julho."
     dataCotacao      Ex.: "23/11/2026"
     promocao, parcelas, valorParcela, condicaoPagamento, precoVista, precoPorPessoa  → ver topo do arquivo
   ===================================================================== */
const DESTINOS = [
  /* ---------------------------- NACIONAIS ---------------------------- */
  {
    id: "balneario-camboriu",
    nome: "Balneário Camboriú - SC",
    complementoNome: "",
    destino: "Balneário Camboriú - SC",
    categoria: "nacional",
    imagens: fotos("balneario-camboriu", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1380,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "beto-carrero-world",
    nome: "Beto Carrero World - SC",
    complementoNome: "",
    destino: "Beto Carrero World - SC",
    categoria: "nacional",
    imagens: fotos("beto-carrero-world", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1380,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "caldas-novas",
    nome: "Caldas Novas - GO",
    complementoNome: "",
    destino: "Caldas Novas - GO",
    categoria: "nacional",
    imagens: fotos("caldas-novas", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1385.9,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "campos-do-jordao",
    nome: "Campos do Jordão - SP",
    complementoNome: "",
    destino: "Campos do Jordão - SP",
    categoria: "nacional",
    imagens: fotos("campos-do-jordao", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1320,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "florianopolis",
    nome: "Florianópolis - SC",
    complementoNome: "",
    destino: "Florianópolis - SC",
    categoria: "nacional",
    imagens: fotos("florianopolis", 4), // a pasta original tinha uma foto de Copacabana (RJ), deixada de fora
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1410,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "gramado",
    nome: "Gramado - RS",
    complementoNome: "",
    destino: "Gramado - RS",
    categoria: "nacional",
    imagens: fotos("gramado", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1390,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "joao-pessoa",
    nome: "João Pessoa - PB",
    complementoNome: "",
    destino: "João Pessoa - PB",
    categoria: "nacional",
    imagens: fotos("joao-pessoa", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: "10",
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: "2279",
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "maceio",
    nome: "Maceió - AL",
    complementoNome: "",
    destino: "Maceió - AL",
    categoria: "nacional",
    imagens: fotos("maceio", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 2195,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "morro-de-sao-paulo",
    nome: "Morro de São Paulo - BA",
    complementoNome: "",
    destino: "Morro de São Paulo - BA",
    categoria: "nacional",
    imagens: fotos("morro-de-sao-paulo", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1410,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "porto-de-galinhas",
    nome: "Porto de Galinhas - PE",
    complementoNome: "",
    destino: "Porto de Galinhas - PE",
    categoria: "nacional",
    imagens: fotos("porto-de-galinhas", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1850,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "recife",
    nome: "Recife - PE",
    complementoNome: "",
    destino: "Recife - PE",
    categoria: "nacional",
    imagens: fotos("recife", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1690,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "rio-de-janeiro",
    nome: "Rio de Janeiro - RJ",
    complementoNome: "",
    destino: "Rio de Janeiro - RJ",
    categoria: "nacional",
    imagens: fotos("rio-de-janeiro", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1350,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
  {
    id: "salvador",
    nome: "Salvador - BA",
    complementoNome: "",
    destino: "Salvador - BA",
    categoria: "nacional",
    imagens: fotos("salvador", 5),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: 10,
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: 1290,
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },

  /* ------------------------- INTERNACIONAL -------------------------- */
  {
    id: "medicina-no-paraguai",
    nome: "Medicina no Paraguai",
    complementoNome: "",
    destino: "Desembarque em Campo Grande-RS",
    categoria: "internacional",
    textoInteresse: "no pacote Medicina no Paraguai",
    imagens: fotos("medicina-no-paraguai", 1),
    etiquetaFoto: "",
    origem: "Montes Claros (MOC)",
    dataIda: "",
    dataVolta: "",
    outrasDatas: "",
    dataCotacao: "",
    // ▼▼▼ PREÇOS DESTE PACOTE ▼▼▼
    promocao: "",
    parcelas: "10",
    valorParcela: "",
    condicaoPagamento: "sem juros",
    precoVista: "",
    precoPorPessoa: "549",
    // ▲▲▲ FIM DOS PREÇOS ▲▲▲
  },
];

/* =====================================================================
   AVALIAÇÕES ILUSTRATIVAS
   ---------------------------------------------------------------------
   Nomes e comentários abaixo são FICTÍCIOS, só para mostrar o layout.
   Para usar depoimentos reais: troque nome/nota/comentario e coloque
   ilustrativa: false (o aviso "ilustrativa" some do card). Quando todas
   forem reais, mude AVALIACOES_AVISO para "".
   ===================================================================== */
const AVALIACOES_AVISO = "";

const AVALIACOES = [
  { nome: "Luiz Henrique", nota: 5, ilustrativa: true,
    comentario: "Melhor valor que achei entre as agência, foi dado todo suporte durante toda viagem. Recomendo demais!" },
  { nome: "Jean Oliveira", nota: 4, ilustrativa: true,
    comentario: "Gostei muito da experiência! O atendimento foi excelente e a viagem foi maravilhosa. Só faltou mais dias para aproveitar, foi pouco demais!" },
  { nome: "Gabi Pereira", nota: 5, ilustrativa: true,
    comentario: "Atendimento excelente, muita atenção e cuidado com os detalhes. Foi tudo melhor do que eu esperava!" },
  { nome: "Sabrina Santos", nota: 5, ilustrativa: true,
    comentario: "Foi uma viagem muito boa, tudo organizado e atendimento atencioso. Já estou pensando no próximo destino!" },
  { nome: "Fabrício Rodrigues", nota: 5, ilustrativa: true,
    comentario: "Minha família adorou a viagem! Conseguimos aproveitar cada momento. Com certeza faremos outras viagens pela Horizonte." },
  { nome: "Paula Ribeiro", nota: 4, ilustrativa: true,
    comentario: "Adorei conhecer o destino! Foi uma experiência muito positiva. Na próxima vez quero ficar mais dias para aproveitar ainda mais." },
  { nome: "André Luiz", nota: 5, ilustrativa: true,
    comentario: "Equipe atenciosa do início ao fim. Tirei todas as dúvidas pelo WhatsApp e a viagem saiu exatamente como combinamos." },
  { nome: "Andressa Oliveira", nota: 5, ilustrativa: true,
    comentario: "Viagem muito agradável e bem planejada. O retorno das mensagens foi rápido e já estamos organizando a próxima com a família." },
  { nome: "Fellipe Assis", nota: 5, ilustrativa: true,
    comentario: "Fiz a consultoria sem compromisso e gostei da clareza nas explicações. Recomendo para quem quer viajar com tranquilidade." },
  { nome: "Livia Emanuele", nota: 4, ilustrativa: true,
    comentario: "Ótima experiência! Do embarque ao retorno, tudo correu bem. Só queria ter ficado mais tempo por lá." },
];

/* =====================================================================
   FEEDBACKS EM IMAGENS (prints reais de clientes)
   ---------------------------------------------------------------------
   1) Copie as imagens para a pasta assets/img/feedbacks/
   2) Liste os nomes dos arquivos abaixo, um por linha.
   Enquanto a lista estiver vazia, a seção não aparece na página.
   As imagens são exibidas inteiras, sem corte e sem alteração.
   ===================================================================== */
const FEEDBACKS = [
  // Exemplo:
  // { arquivo: "assets/img/feedbacks/feedback-01.jpg", alt: "Mensagem de cliente elogiando a viagem" },
];

/* =====================================================================
   PERGUNTAS FREQUENTES
   ===================================================================== */
const FAQ = [
  { p: "Como faço para reservar uma viagem?",
    r: "Escolha o pacote que mais combina com você e clique em “Consultar pacote”. A conversa abre no WhatsApp com o destino e o local de embarque já informados. A equipe confirma valores, datas e disponibilidade e orienta você nos próximos passos da reserva." },
  { p: "Os pacotes incluem passagens aéreas?",
    r: "Depende do pacote. A Horizonte trabalha com passagens aéreas e com pacotes, e o que está incluído em cada um é informado na consulta. Pergunte pelo WhatsApp antes de fechar." },
  { p: "Posso embarcar em Montes Claros?",
    r: "Sim. Os pacotes da vitrine são consultados com origem em Montes Claros (MOC). Datas e disponibilidade variam de acordo com cada pacote, então confirme com a equipe." },
  { p: "Posso embarcar em Belo Horizonte?",
    r: "Sim. Além de Montes Claros, a Horizonte consulta saídas de outros aeroportos do Brasil, incluindo Belo Horizonte. Na vitrine, escolha “Outros locais de embarque” e informe sua cidade pelo WhatsApp; a equipe confirma disponibilidade e condições." },
  { p: "A hospedagem está inclusa?",
    r: "Isso depende do pacote escolhido. Também é possível reservar hospedagem separadamente. Informe o destino e o período e a equipe apresenta as opções." },
  { p: "Os pacotes incluem café da manhã?",
    r: "Varia conforme o hotel e a condição de cada pacote. Pergunte pelo café da manhã e por outras refeições na hora da consulta." },
  { p: "A agência oferece seguro viagem?",
    r: "Fale com a equipe pelo WhatsApp para saber como contratar seguro viagem para o seu roteiro. A cobertura e as condições dependem da viagem." },
  { p: "Posso personalizar minha viagem?",
    r: "Sim. A Horizonte monta pacotes sob medida, com datas, hospedagem e serviços de acordo com o que você procura. Conte seu plano à equipe e receba uma proposta." },
  { p: "Como solicito um orçamento?",
    r: "Clique no botão verde “Solicitar orçamento personalizado” ou em “Consultar pacote” em qualquer card. A consultoria é gratuita e o atendimento é feito pelo WhatsApp." },
];
