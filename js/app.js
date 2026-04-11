const dataBase = {
  "tesouro selic": {
    risco: "Baixo",
    tipo: "Renda Fixa",
    descricao: "Título público pós-fixado atrelado à taxa Selic: costuma ser usado como referência de liquidez e segurança no Brasil.",
    liquidez: "D+1",
    prazo: "Curto a médio",
    rentabilidade: "Baixa a moderada (acompanha Selic)",
    emResumo: "É como “emprestar” para o governo e receber juros próximos da Selic. Muito comum para reserva e objetivos de curto prazo.",
    quandoFazSentido: "Quando você quer entender o básico de renda fixa, manter valor disponível com baixa volatilidade ou comparar com CDB pós-fixado.",
    riscosComuns: "Marcação a mercado em títulos longos (aqui o foco costuma ser NTN-B ou prefixado); para Selic, a leitura típica é mais sobre poder de compra no longo prazo do que “perda diária” como ação.",
    tributacaoIR: "Tabela regressiva de IR sobre o rendimento em resgates (quanto mais tempo, menor a alíquota). IOF pode incidir em resgates muito curtos."
  },
  "tesouro ipca": {
    risco: "Baixo",
    tipo: "Renda Fixa",
    descricao: "Título público indexado à inflação (IPCA) com taxa real contratada: protege o poder de compra ao longo do tempo.",
    liquidez: "D+1 (mercado secundário)",
    prazo: "Longo",
    rentabilidade: "Moderada (taxa real + IPCA)",
    emResumo: "Combina IPCA com uma taxa fixa real. Ajuda a pensar em metas longas (aposentadoria, filhos) sem “apostar” só em taxa nominal.",
    quandoFazSentido: "Objetivos multi-anuais e quando você quer que o resultado acompanhe a inflação oficial, não apenas juros de curto prazo.",
    riscosComuns: "Volatilidade de preço antes do vencimento; taxa real pode subir e pressionar preço de títulos longos. Liquidez existe, mas o preço de venda varia.",
    tributacaoIR: "IR regressivo sobre ganho; sem isenção automática como alguns títulos privados específicos."
  },
  "tesouro prefixado": {
    risco: "Médio",
    tipo: "Renda Fixa",
    descricao: "Título com taxa nominal definida na compra; você sabe o que recebe se segurar até o vencimento, mas o preço oscila com juros.",
    liquidez: "D+1 (mercado secundário)",
    prazo: "Médio a longo",
    rentabilidade: "Moderada a alta (contratada x cenário de juros)",
    emResumo: "Útil para “travar” uma taxa quando você aceita ficar até o fim do título. Se vender antes, o preço pode variar bastante.",
    quandoFazSentido: "Quando a taxa prefixada compensa seu planejamento e você não precisa do dinheiro antes do vencimento.",
    riscosComuns: "Marcação a mercado: se os juros sobem, o preço do título cai (e vice-versa). Não confundir com “renda garantida” no curto prazo se houver venda antecipada.",
    tributacaoIR: "IR regressivo sobre o rendimento; IOF em resgates muito rápidos."
  },
  cdb: {
    risco: "Baixo",
    tipo: "Renda Fixa",
    descricao: "Certificado de depósito bancário: empréstimo a uma instituição financeira em troca de remuneração acordada.",
    liquidez: "D+0 a vencimento (depende do contrato)",
    prazo: "Curto a médio",
    rentabilidade: "Baixa a moderada",
    emResumo: "Produto bancário com regras próprias (pré, pós, híbrido). FGC pode proteger até o limite legal por instituição — verifique sempre o contrato.",
    quandoFazSentido: "Reserva de emergência (se houver liquidez diária), metas de curto prazo e comparação com Tesouro Selic.",
    riscosComuns: "Risco de crédito do banco emissor; CDB sem liquidez pode penalizar se você precisar do dinheiro antes; ler Cetip/registro.",
    tributacaoIR: "IR regressivo sobre o rendimento (pessoa física); regras específicas para LCIs/LCAs não se aplicam ao CDB comum."
  },
  lci: {
    risco: "Baixo",
    tipo: "Renda Fixa",
    descricao: "Letra de crédito imobiliário: financiamento ao setor imobiliário com tratamento tributário diferenciado para PF em muitos casos.",
    liquidez: "Baixa a média",
    prazo: "Médio",
    rentabilidade: "Moderada",
    emResumo: "Pode ser isenta de IR para pessoa física (verifique emissão e regras vigentes). Costuma ter carência ou menor liquidez que CDB diário.",
    quandoFazSentido: "Quando o prazo combina com seu objetivo e a isenção melhora o retorno líquido frente a alternativas tributadas.",
    riscosComuns: "Crédito do emissor; carência; resgate antecipado com desconto ou impossibilidade conforme contrato.",
    tributacaoIR: "Muitas LCIs para PF são isentas; confirme no prospecto e com a instituição."
  },
  lca: {
    risco: "Baixo",
    tipo: "Renda Fixa",
    descricao: "Letra de crédito do agronegócio: lastro em cadeia agro; frequentemente com isenção de IR para PF em condições típicas.",
    liquidez: "Baixa a média",
    prazo: "Médio",
    rentabilidade: "Moderada",
    emResumo: "Similar à LCI em ideia de prazo e emissor, com foco no agronegócio. Compare taxa líquida, prazo e garantias.",
    quandoFazSentido: "Diversificar emissores de renda fixa privada com horizonte alinhado ao produto.",
    riscosComuns: "Risco de crédito; concentração em um único banco; atenção a carência.",
    tributacaoIR: "LCAs frequentemente isentas para PF — confirme no contrato."
  },
  debentures: {
    risco: "Médio",
    tipo: "Renda Fixa Privada",
    descricao: "Dívida de empresa: você empresta para a companhia em troca de juros; risco depende do emissor e da estrutura (sênior, subordinada etc.).",
    liquidez: "Baixa",
    prazo: "Médio a longo",
    rentabilidade: "Moderada a alta",
    emResumo: "Mais retorno potencial costuma vir com mais risco de crédito e menos liquidez que título público ou grande banco.",
    quandoFazSentido: "Investidores que já entendem análise de empresa e aceitam calendário de pagamentos e risco de inadimplência.",
    riscosComuns: "Crise do emissor, reestruturação, baixa liquidez na secundária, cláusulas específicas (make-whole, call).",
    tributacaoIR: "IR sobre ganhos conforme tipo de debênture e investidor; verificar se é incentivada ou não."
  },
  fii: {
    risco: "Médio",
    tipo: "Fundo Imobiliário",
    descricao: "Cotas de fundo que investem em imóveis, recebíveis ou projetos ligados ao setor; rendimentos podem ser distribuídos periodicamente.",
    liquidez: "D+2 (pregão B3)",
    prazo: "Médio a longo",
    rentabilidade: "Moderada (variável)",
    emResumo: "Tipos comuns: tijolo (imóveis), papel (CRIs), híbrido. Leia regulamento, vacância, alavancagem e gestão.",
    quandoFazSentido: "Exposição ao mercado imobiliário sem comprar um imóvel físico; combina com diversificação em renda variável no Brasil.",
    riscosComuns: "Vacância, revisão de aluguel, taxa de juros, concentração em um segmento, risco de gestão.",
    tributacaoIR: "Regras específicas para distribuições e ganho de capital em cota; acompanhar comunicados do fundo e orientação profissional."
  },
  "etf ivvb11": {
    risco: "Médio",
    tipo: "ETF Internacional",
    descricao: "ETF negociado no Brasil com exposição ao S&P 500 (via BDR/cotas): acesso a grandes empresas dos EUA em real.",
    liquidez: "D+2",
    prazo: "Longo",
    rentabilidade: "Moderada a alta (variável)",
    emResumo: "Forma simples de diversificar para fora do Brasil em uma cesta ampla. Acompanha oscilação do dólar e do índice subjacente.",
    quandoFazSentido: "Quem busca diversificação internacional com ticket baixo e transparência de índice.",
    riscosComuns: "Câmbio, geopolítica, concentração em grandes techs no índice, tracking error.",
    tributacaoIR: "Ganho de capital em venda na bolsa; regras de come-cotas não se aplicam como fundo tradicional — verifique tabela de IR em renda variável."
  },
  "etf bova11": {
    risco: "Médio",
    tipo: "ETF Ações Brasil",
    descricao: "ETF que replica o Ibovespa: uma cesta das ações mais negociadas da B3.",
    liquidez: "D+2",
    prazo: "Médio a longo",
    rentabilidade: "Moderada a alta (variável)",
    emResumo: "Alternativa a escolher ações uma a uma para acompanhar o “mercado amplo” brasileiro.",
    quandoFazSentido: "Base de renda variável nacional com custos em geral menores que fundos ativos.",
    riscosComuns: "Concentração setorial do índice, volatilidade cambial indireta de empresas exportadoras, ano ruim de commodities afeta o índice.",
    tributacaoIR: "IR somente sobre ganho de capital na alienação; isenção até limite legal em vendas mensais (consulte regras vigentes)."
  },
  acoes: {
    risco: "Alto",
    tipo: "Renda Variável",
    descricao: "Pequena parte do capital de uma companhia listada: retorno vem de preço e eventual dividendos.",
    liquidez: "D+2",
    prazo: "Médio a longo",
    rentabilidade: "Alta (variável)",
    emResumo: "Você vira sócio de negócios reais. Exige tolerância a quedas e estudo (resultados, setor, governança).",
    quandoFazSentido: "Após reserva de emergência e alinhamento de prazo; idealmente com diversificação (várias empresas ou ETFs).",
    riscosComuns: "Quedas bruscas, risco país, concentração em uma única empresa, decisões emocionais de curto prazo.",
    tributacaoIR: "IR sobre dividendos conforme regras da empresa e legislação; ganho de capital em venda."
  },
  bitcoin: {
    risco: "Alto",
    tipo: "Criptomoeda",
    descricao: "Ativo digital descentralizado, muito volátil, com adoção e regulagem em evolução.",
    liquidez: "Alta (24/7 em exchanges)",
    prazo: "Longo",
    rentabilidade: "Alta (alta oscilação)",
    emResumo: "Pode ter grandes oscilações em poucos dias. O BC orienta cautela; não há FGC nem lastro tradicional.",
    quandoFazSentido: "Somente com capital que você aceita perder parcialmente e após entender custódia, taxas e segurança (phishing, exchanges).",
    riscosComuns: "Regulagem, falência de exchange, perda de chave, fraudes, volatilidade extrema.",
    tributacaoIR: "Declaração e tributação conforme operações; busque orientação atualizada para seu caso."
  },
  ethereum: {
    risco: "Alto",
    tipo: "Criptomoeda",
    descricao: "Rede programável com token nativo (ETH); usada em contratos, DeFi e NFTs — volatilidade elevada.",
    liquidez: "Alta",
    prazo: "Longo",
    rentabilidade: "Alta (alta oscilação)",
    emResumo: "Menos “só reserva de valor” e mais ecossistema tecnológico; riscos incluem atualizações da rede e competição entre blockchains.",
    quandoFazSentido: "Quem estuda o setor e aceita risco especulativo; fatia pequena no patrimônio, se fizer sentido para você.",
    riscosComuns: "Smart contracts com falhas, exploits, custos de gas, correlação com Bitcoin em stress.",
    tributacaoIR: "Sem tratamento idêntico ao de renda fixa; declare operações conforme normas aplicáveis."
  },
  ouro: {
    risco: "Médio",
    tipo: "Commodities",
    descricao: "Metal precioso usado historicamente como reserva de valor e hedge em crises.",
    liquidez: "Média (depende do veículo: ETF, BDR, físico)",
    prazo: "Médio a longo",
    rentabilidade: "Moderada (variável)",
    emResumo: "Pode ajudar na diversificação, mas não paga juros: o retorno vem da variação de preço e do cenário macro.",
    quandoFazSentido: "Complemento para quem já tem bolsa e renda fixa e quer sensibilidade a fatores geopolíticos/inflação.",
    riscosComuns: "Oscilação real negativa por longos períodos, custos de custódia ou ETF, não é proteção diária garantida.",
    tributacaoIR: "Varia se for ETF, contrato ou físico; verifique ganho de capital e regras de declaração."
  }
};

const aliases = {
  "tesouro": "tesouro selic",
  "tesouro direto": "tesouro selic",
  "ipca": "tesouro ipca",
  "tesouro ipca+": "tesouro ipca",
  "prefixado": "tesouro prefixado",
  "ação": "acoes",
  "ações": "acoes",
  "fundos imobiliarios": "fii",
  "fundo imobiliario": "fii",
  "fundo imobiliário": "fii",
  "ivvb11": "etf ivvb11",
  "bova11": "etf bova11",
  "btc": "bitcoin",
  "eth": "ethereum",
  "spy": "etf ivvb11",
  "qqq": "etf ivvb11",
  "vti": "etf ivvb11",
  "eww": "etf ivvb11",
  "efa": "etf ivvb11",
  "ewz": "etf ivvb11",
  "tlt": "tesouro prefixado",
  "gld": "ouro",
  "msft": "acoes",
  "nvda": "acoes",
  "aapl": "acoes",
  "petr4": "acoes",
  "vale3": "acoes",
  "itub4": "acoes",
  "bbas3": "acoes",
  "tech11": "etf bova11",
  "energ3": "acoes",
  "logi4": "acoes",
  "agrox3": "acoes",
  "saud11": "fii"
};

/** Regras da assistente: ordem do mais específico ao mais amplo. */
const ASSISTANT_TOPIC_RULES = [
  { re: /tesouro\s*selic|ltn\s*selic|pós[-\s]?fixad.*selic|pos[-\s]?fixad.*selic/, chave: "tesouro selic" },
  { re: /tesouro\s*ipca|ipca\+|ntnb|inflação.*tesouro|inflacao.*tesouro/, chave: "tesouro ipca" },
  { re: /tesouro\s*prefix|prefixad.*tesouro|ltnf|ntnf/, chave: "tesouro prefixado" },
  { re: /\blci\b/, chave: "lci" },
  { re: /\blca\b/, chave: "lca" },
  { re: /\bcdb\b/, chave: "cdb" },
  { re: /debentur/, chave: "debentures" },
  { re: /\bfii\b|fundo\s*imob|knri|hglg|mxrf|xplg|saud11/, chave: "fii" },
  { re: /ivvb11|s&p|sp500|etf.*eua.*brasil/, chave: "etf ivvb11" },
  { re: /bova11|ibov|etf.*brasil|smal11/, chave: "etf bova11" },
  { re: /bitcoin|\bbtc\b/, chave: "bitcoin" },
  { re: /ethereum|\beth\b/, chave: "ethereum" },
  { re: /\bouro\b|\bgld\b|commodit.*ouro/, chave: "ouro" },
  { re: /petr4|petrobras|vale3|itub4|bbas|bbdc|wege|acao\s|acoes\s|ação\s|ações\s|bolsa\s*b3/, chave: "acoes" }
];

let chartInstance = null;
let lastChartContext = null;
let universeTab = "br";
const liveMarket = {
  brapi: {},
  fx: {},
  crypto: {},
  intl: {},
  news: [],
  updatedAt: null
};
const MERCADO_LINKS = {
  USDBRL: "https://br.investing.com/currencies/usd-brl",
  EURBRL: "https://br.investing.com/currencies/eur-brl",
  BOVA11: "https://br.tradingview.com/symbols/BMFBOVESPA-BOVA11/",
  IVVB11: "https://br.tradingview.com/symbols/BMFBOVESPA-IVVB11/",
  PETR4: "https://br.tradingview.com/symbols/BMFBOVESPA-PETR4/",
  VALE3: "https://br.tradingview.com/symbols/BMFBOVESPA-VALE3/",
  BTC: "https://www.coingecko.com/pt/moedas/bitcoin",
  ETH: "https://www.coingecko.com/pt/moedas/ethereum",
  SPY: "https://finance.yahoo.com/quote/SPY",
  QQQ: "https://finance.yahoo.com/quote/QQQ"
};
const NEWS_VISIBLE = 3;
const NEWS_ROTATE_MS = 28000;
/** Atualização das fontes de cotação / mercado (demonstração no navegador). */
const LIVE_REFRESH_MS = 22000;
const PENDING_PLAN_KEY = "investia_pending_plan";
const SUBS_KEY = "investia_subs_v1";
const ADMIN_EMAIL = "admin@investia.local";
/** Plano Pro — atribuído automaticamente à conta admin (demonstração). */
const PLANO_PRO_ADMIN = {
  id: "pro",
  nome: "Pro",
  precoMensal: 59,
  descricao: "Plano Pro (incluso na conta administrador — demo)."
};
let liveStatusBase = "";
let newsRotateIndex = 0;
let newsRotationInterval = null;
let lastChartPeriod = "1D";
const ativosPopulares = [
  "tesouro selic",
  "tesouro ipca",
  "cdb",
  "fii",
  "etf ivvb11",
  "acoes",
  "bitcoin",
  "ouro"
];
const maisVendidos = [
  { nome: "PETR4" },
  { nome: "VALE3" },
  { nome: "BOVA11" },
  { nome: "ITUB4" },
  { nome: "BBAS3" }
];
const lancamentosBolsa = [
  { nome: "TECH11" },
  { nome: "ENERG3" },
  { nome: "LOGI4" },
  { nome: "AGROX3" },
  { nome: "SAUD11" }
];
let ativoMaisVendidoAtual = "petr4";
let ativoRecemLancadoAtual = "tech11";
let autoTickerId = null;
let autoTickerPausado = false;
let tickerMaisVendidoAtualNome = "PETR4";
let tickerRecemLancadoAtualNome = "TECH11";
let ultimoTickerSelecionado = "";
let ultimaOrigemSelecao = "manual";
const basePorPerfil = {
  conservador: [
    { nome: "Renda Fixa", percentual: 70 },
    { nome: "Fundos Imobiliarios", percentual: 20 },
    { nome: "Acoes/ETFs", percentual: 10 }
  ],
  moderado: [
    { nome: "Renda Fixa", percentual: 45 },
    { nome: "Fundos Imobiliarios", percentual: 20 },
    { nome: "Acoes/ETFs", percentual: 35 }
  ],
  arrojado: [
    { nome: "Renda Fixa", percentual: 20 },
    { nome: "Fundos Imobiliarios", percentual: 15 },
    { nome: "Acoes/ETFs/Cripto", percentual: 65 }
  ]
};
const watchlistInvesting = [
  { ticker: "TESOURO SELIC", tipo: "Tesouro Direto" },
  { ticker: "TESOURO IPCA+", tipo: "Tesouro Direto" },
  { ticker: "TESOURO PREFIXADO", tipo: "Tesouro Direto" },
  { ticker: "CDB", tipo: "Renda Fixa Bancaria" },
  { ticker: "LCI", tipo: "Renda Fixa Bancaria" },
  { ticker: "LCA", tipo: "Renda Fixa Bancaria" },
  { ticker: "CRI", tipo: "Credito Privado" },
  { ticker: "CRA", tipo: "Credito Privado" },
  { ticker: "DEBENTURES", tipo: "Credito Privado" },
  { ticker: "FUNDO DI", tipo: "Fundos de Investimento" },
  { ticker: "FUNDO MULTIMERCADO", tipo: "Fundos de Investimento" },
  { ticker: "FUNDO DE ACOES", tipo: "Fundos de Investimento" },
  { ticker: "FII", tipo: "Fundos Imobiliarios" },
  { ticker: "HGLG11", tipo: "FII Logistica" },
  { ticker: "KNRI11", tipo: "FII Hibrido" },
  { ticker: "MXRF11", tipo: "FII Papel" },
  { ticker: "XPLG11", tipo: "FII Logistica" },
  { ticker: "BOVA11", tipo: "ETF Brasil" },
  { ticker: "SMAL11", tipo: "ETF Brasil" },
  { ticker: "IVVB11", tipo: "ETF Internacional" },
  { ticker: "HASH11", tipo: "ETF Cripto" },
  { ticker: "PETR4", tipo: "Acao Brasil" },
  { ticker: "VALE3", tipo: "Acao Brasil" },
  { ticker: "ITUB4", tipo: "Acao Brasil" },
  { ticker: "BBDC4", tipo: "Acao Brasil" },
  { ticker: "BBAS3", tipo: "Acao Brasil" },
  { ticker: "WEGE3", tipo: "Acao Brasil" },
  { ticker: "ABEV3", tipo: "Acao Brasil" },
  { ticker: "RENT3", tipo: "Acao Brasil" },
  { ticker: "SUZB3", tipo: "Acao Brasil" },
  { ticker: "RAIL3", tipo: "Acao Brasil" },
  { ticker: "MGLU3", tipo: "Acao Brasil" },
  { ticker: "PRIO3", tipo: "Acao Brasil" },
  { ticker: "EQTL3", tipo: "Acao Brasil" },
  { ticker: "TAEE11", tipo: "Acao Brasil" },
  { ticker: "AURE3", tipo: "Acao Brasil" },
  { ticker: "BTC", tipo: "Criptoativos" },
  { ticker: "ETH", tipo: "Criptoativos" },
  { ticker: "USDT", tipo: "Criptoativos" },
  { ticker: "OURO", tipo: "Commodities" },
  { ticker: "PRATA", tipo: "Commodities" },
  { ticker: "DOLAR", tipo: "Cambio" }
];
const watchlistInternacional = [
  { ticker: "SPY", tipo: "ETF EUA · S&P 500" },
  { ticker: "QQQ", tipo: "ETF EUA · Nasdaq 100" },
  { ticker: "VTI", tipo: "ETF EUA · mercado amplo" },
  { ticker: "IWM", tipo: "ETF EUA · small caps EUA" },
  { ticker: "DIA", tipo: "ETF EUA · Dow Jones" },
  { ticker: "XLK", tipo: "ETF EUA · tecnologia" },
  { ticker: "XLE", tipo: "ETF EUA · energia" },
  { ticker: "VEA", tipo: "ETF EUA · ações desenvolvidas" },
  { ticker: "VXUS", tipo: "ETF EUA · ex-EUA" },
  { ticker: "ARKK", tipo: "ETF EUA · inovação (ativo)" },
  { ticker: "ARKG", tipo: "ETF EUA · genômica" },
  { ticker: "EFA", tipo: "ETF EUA · MSCI EAFE" },
  { ticker: "EWW", tipo: "ETF EUA · México" },
  { ticker: "EWZ", tipo: "ETF EUA · Brasil (BDR)" },
  { ticker: "MSFT", tipo: "Ação EUA · Microsoft" },
  { ticker: "NVDA", tipo: "Ação EUA · Nvidia" },
  { ticker: "AAPL", tipo: "Ação EUA · Apple" },
  { ticker: "TLT", tipo: "Títulos longos EUA" },
  { ticker: "GLD", tipo: "Ouro (ETF EUA)" }
];
const mapaTickerParaBase = {
  "TESOURO SELIC": "tesouro selic",
  "TESOURO IPCA+": "tesouro ipca",
  "TESOURO PREFIXADO": "tesouro prefixado",
  "CDB": "cdb",
  "LCI": "lci",
  "LCA": "lca",
  "CRI": "debentures",
  "CRA": "debentures",
  "DEBENTURES": "debentures",
  "FUNDO DI": "cdb",
  "FUNDO MULTIMERCADO": "etf bova11",
  "FUNDO DE ACOES": "acoes",
  "FII": "fii",
  "HGLG11": "fii",
  "KNRI11": "fii",
  "MXRF11": "fii",
  "XPLG11": "fii",
  "BOVA11": "etf bova11",
  "SMAL11": "etf bova11",
  "IVVB11": "etf ivvb11",
  "HASH11": "bitcoin",
  "PETR4": "acoes",
  "VALE3": "acoes",
  "ITUB4": "acoes",
  "BBDC4": "acoes",
  "BBAS3": "acoes",
  "WEGE3": "acoes",
  "ABEV3": "acoes",
  "RENT3": "acoes",
  "SUZB3": "acoes",
  "RAIL3": "acoes",
  "MGLU3": "acoes",
  "PRIO3": "acoes",
  "EQTL3": "acoes",
  "TAEE11": "acoes",
  "AURE3": "acoes",
  "BTC": "bitcoin",
  "ETH": "ethereum",
  "USDT": "bitcoin",
  "OURO": "ouro",
  "PRATA": "ouro",
  "DOLAR": "ouro",
  "SPY": "etf ivvb11",
  "QQQ": "etf ivvb11",
  "VTI": "etf ivvb11",
  "EFA": "etf ivvb11",
  "EWW": "etf ivvb11",
  "EWZ": "etf ivvb11",
  "TLT": "tesouro prefixado",
  "GLD": "ouro",
  "IWM": "etf ivvb11",
  "DIA": "etf ivvb11",
  "XLK": "etf ivvb11",
  "XLE": "etf ivvb11",
  "VEA": "etf ivvb11",
  "VXUS": "etf ivvb11",
  "ARKK": "etf ivvb11",
  "ARKG": "etf ivvb11",
  "MSFT": "acoes",
  "NVDA": "acoes",
  "AAPL": "acoes"
};

function setUniverseTab(tab){
  universeTab = tab;
  const br = document.getElementById("tabBrasil");
  const ex = document.getElementById("tabExterior");
  if (br && ex) {
    br.classList.toggle("is-active", tab === "br");
    ex.classList.toggle("is-active", tab === "intl");
    br.setAttribute("aria-selected", tab === "br" ? "true" : "false");
    ex.setAttribute("aria-selected", tab === "intl" ? "true" : "false");
  }
  renderWatchlist();
}

async function fetchBrapiBatch(){
  const tickersFixed = [
    "PETR4",
    "VALE3",
    "BOVA11",
    "IVVB11",
    "SMAL11",
    "ITUB4",
    "BBAS3",
    "BBDC4",
    "WEGE3",
    "ABEV3",
    "MGLU3",
    "HGLG11",
    "RENT3",
    "MXRF11",
    "XPLG11",
    "KNRI11",
    "PRIO3",
    "EQTL3",
    "TAEE11"
  ];
  const out = {};
  const pushRow = (row) => {
    const sym = String(row.symbol || row.ticker || "").toUpperCase();
    if (!sym) return;
    const ch = row.regularMarketChangePercent ?? row.changePercent;
    const price = row.regularMarketPrice ?? row.price;
    out[sym] = {
      price: price != null ? Number(price) : null,
      changePercent: ch != null ? Number(ch) : null
    };
  };
  try {
    const list = tickersFixed.join(",");
    const res = await fetch(`https://brapi.dev/api/quote/${list}?fundamental=false`);
    if (res.ok) {
      const j = await res.json();
      const rows = Array.isArray(j.results) ? j.results : j.results && typeof j.results === "object" ? [j.results] : [];
      rows.forEach(pushRow);
    }
  } catch (_) {
    /* batch pode falhar no navegador */
  }
  const missing = tickersFixed.filter((t) => !out[t] || out[t].price == null);
  if (missing.length) {
    await Promise.all(
      missing.map(async (t) => {
        try {
          const res = await fetch(`https://brapi.dev/api/quote/${t}?fundamental=false`);
          if (!res.ok) return;
          const j = await res.json();
          const row = Array.isArray(j.results) ? j.results[0] : j.results;
          if (row && typeof row === "object") pushRow(row);
        } catch (_) {
          /* ignora ticker único */
        }
      })
    );
  }
  return out;
}

async function fetchCryptoCoingecko(){
  const res = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=brl&include_24hr_change=true"
  );
  if (!res.ok) throw new Error("coingecko");
  const j = await res.json();
  return {
    btc: j.bitcoin?.brl,
    btcChange: j.bitcoin?.brl_24h_change != null ? Number(j.bitcoin.brl_24h_change) : null,
    eth: j.ethereum?.brl,
    ethChange: j.ethereum?.brl_24h_change != null ? Number(j.ethereum.brl_24h_change) : null
  };
}

async function fetchAwesomeFx(){
  const res = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL");
  if (!res.ok) throw new Error("awesome");
  return res.json();
}

async function fetchNewsInfomoney(){
  const rss = encodeURIComponent("https://www.infomoney.com.br/feed/");
  const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rss}`);
  if (!res.ok) throw new Error("news");
  const j = await res.json();
  return Array.isArray(j.items) ? j.items.slice(0, 20) : [];
}

async function fetchIntlYahoo(){
  const batches = [
    "SPY,QQQ,VTI,IWM,DIA,XLK,XLE,VEA,VXUS,ARKK,ARKG",
    "EFA,EWW,EWZ,TLT,GLD,MSFT,NVDA,AAPL"
  ];
  const out = {};
  const parse = (text) => {
    let j;
    try {
      j = JSON.parse(text);
    } catch {
      return;
    }
    const list = j.quoteResponse?.result || [];
    for (const row of list) {
      const sym = row.symbol;
      if (!sym) continue;
      const ch = row.regularMarketChangePercent;
      out[sym] = {
        price: row.regularMarketPrice,
        changePercent: ch != null ? Number(ch) : null
      };
    }
  };
  await Promise.all(
    batches.map(async (syms) => {
      const yUrl = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${syms}`;
      const proxy = "https://api.allorigins.win/raw?url=" + encodeURIComponent(yUrl);
      try {
        const res = await fetch(proxy);
        if (!res.ok) return;
        parse(await res.text());
      } catch (_) {
        /* proxy pode falhar */
      }
    })
  );
  return out;
}

const TICKERS_INTL_US = new Set([
  "SPY",
  "QQQ",
  "VTI",
  "IWM",
  "DIA",
  "XLK",
  "XLE",
  "VEA",
  "VXUS",
  "ARKK",
  "ARKG",
  "EFA",
  "EWW",
  "EWZ",
  "TLT",
  "GLD",
  "MSFT",
  "NVDA",
  "AAPL"
]);

function resolveMercadoSymbol(entrada, chave, tickerSelecionado){
  const tRaw = (tickerSelecionado || "").toUpperCase().trim();
  if (TICKERS_INTL_US.has(tRaw)) return tRaw;

  const entradaNorm = (entrada || "").toUpperCase().replace(/\s+/g, "");
  if (TICKERS_INTL_US.has(entradaNorm)) return entradaNorm;

  const brPattern = /^[A-Z]{4}(11|[346])$/;
  if (brPattern.test(tRaw)) return tRaw;
  if (tRaw === "BTC") return "BTC";
  if (tRaw === "ETH") return "ETH";

  const fromEntrada = (entrada || "").toUpperCase().replace(/\s+/g, "");
  if (brPattern.test(fromEntrada)) return fromEntrada;

  if (chave === "etf ivvb11") return "IVVB11";
  if (chave === "etf bova11") return "BOVA11";
  if (chave === "acoes") return "BOVA11";
  if (chave === "bitcoin") return "BTC";
  if (chave === "ethereum") return "ETH";
  return null;
}

function computeLiveRiskAdjustment(ctx){
  const sym = resolveMercadoSymbol(ctx.entrada, ctx.chave, ultimoTickerSelecionado);
  if (!sym) {
    return {
      delta: 0,
      pct: null,
      symbol: null,
      detail:
        "Não há ticker de mercado associado a esta entrada; o gráfico usa apenas o risco estrutural do catálogo."
    };
  }
  let pct = null;
  if (sym === "BTC") {
    pct = liveMarket.crypto.btcChange;
  } else if (sym === "ETH") {
    pct = liveMarket.crypto.ethChange;
  } else if (liveMarket.brapi[sym] && liveMarket.brapi[sym].changePercent != null) {
    pct = liveMarket.brapi[sym].changePercent;
  } else if (liveMarket.intl[sym] && liveMarket.intl[sym].changePercent != null) {
    pct = liveMarket.intl[sym].changePercent;
  }
  if (pct == null || Number.isNaN(Number(pct))) {
    return {
      delta: 0,
      pct: null,
      symbol: sym,
      detail: `Sem variação ao vivo para ${sym} no momento (limite de API, pregão ou bloqueio de rede).`
    };
  }
  const magnitude = Math.abs(Number(pct));
  const delta = Math.min(22, Math.round(magnitude * 0.85));
  const sinal = Number(pct) >= 0 ? "+" : "";
  return {
    delta,
    pct: Number(pct),
    symbol: sym,
    detail: `Ticker ${sym}: variação referência ~${sinal}${Number(pct).toFixed(2)}%. Ajuste de intensidade aplicado: +${delta} pts (volatilidade observada).`
  };
}

function renderLiveStrip(){
  const wrap = document.getElementById("liveTickers");
  if (!wrap) return;
  const chips = [];
  const fxUsd = liveMarket.fx.usd;
  const fxEur = liveMarket.fx.eur;
  if (fxUsd != null) {
    const href = MERCADO_LINKS.USDBRL;
    chips.push(
      `<button type="button" class="live-chip" data-href="${escapeHtml(href)}" title="USD/BRL — abrir fonte"><b>USD/BRL</b> ${Number(fxUsd).toFixed(4)}</button>`
    );
  }
  if (fxEur != null) {
    const href = MERCADO_LINKS.EURBRL;
    chips.push(
      `<button type="button" class="live-chip" data-href="${escapeHtml(href)}" title="EUR/BRL — abrir fonte"><b>EUR/BRL</b> ${Number(fxEur).toFixed(4)}</button>`
    );
  }
  const addSym = (sym, label) => {
    const br = liveMarket.brapi[sym];
    const us = liveMarket.intl[sym];
    const row = br || us;
    const href = MERCADO_LINKS[sym] || MERCADO_LINKS.BOVA11;
    if (!row || row.price == null) return;
    const pct = row.changePercent;
    const cls = pct != null ? (pct >= 0 ? " positive" : " negative") : "";
    const pText = pct != null ? ` · ${pct >= 0 ? "+" : ""}${Number(pct).toFixed(1)}%` : "";
    chips.push(
      `<button type="button" class="live-chip${cls}" data-href="${escapeHtml(href)}" title="${escapeHtml(label)} — gráfico / cotação"><b>${escapeHtml(label)}</b> R$ ${Number(row.price).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}${pText}</button>`
    );
  };
  addSym("BOVA11", "BOVA11");
  addSym("IVVB11", "IVVB11");
  addSym("PETR4", "PETR4");
  addSym("VALE3", "VALE3");
  const cry = liveMarket.crypto;
  if (cry.btc != null) {
    const pc = cry.btcChange != null ? ` · ${cry.btcChange >= 0 ? "+" : ""}${Number(cry.btcChange).toFixed(1)}%` : "";
    const cls = cry.btcChange != null ? (cry.btcChange >= 0 ? " positive" : " negative") : "";
    chips.push(
      `<button type="button" class="live-chip${cls}" data-href="${escapeHtml(MERCADO_LINKS.BTC)}" title="Bitcoin — CoinGecko"><b>BTC</b> R$ ${Number(cry.btc).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}${pc}</button>`
    );
  }
  if (cry.eth != null) {
    const pc = cry.ethChange != null ? ` · ${cry.ethChange >= 0 ? "+" : ""}${Number(cry.ethChange).toFixed(1)}%` : "";
    const cls = cry.ethChange != null ? (cry.ethChange >= 0 ? " positive" : " negative") : "";
    chips.push(
      `<button type="button" class="live-chip${cls}" data-href="${escapeHtml(MERCADO_LINKS.ETH)}" title="Ethereum — CoinGecko"><b>ETH</b> R$ ${Number(cry.eth).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}${pc}</button>`
    );
  }
  ["SPY", "QQQ"].forEach((s) => {
    const row = liveMarket.intl[s];
    const href = MERCADO_LINKS[s];
    if (!row || row.price == null) return;
    const pct = row.changePercent;
    const cls = pct != null ? (pct >= 0 ? " positive" : " negative") : "";
    const pText = pct != null ? ` · ${pct >= 0 ? "+" : ""}${Number(pct).toFixed(1)}%` : "";
    chips.push(
      `<button type="button" class="live-chip${cls}" data-href="${escapeHtml(href)}" title="${s} — Yahoo Finance"><b>${s}</b> $${Number(row.price).toLocaleString("en-US", { maximumFractionDigits: 2 })}${pText}</button>`
    );
  });
  wrap.innerHTML = chips.length
    ? chips.join("")
    : '<span class="live-chip" role="status">Sem cotações clicáveis no momento — aguarde a próxima atualização.</span>';
}

function escapeHtml(s){
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripHtml(s){
  if (!s) return "";
  const t = String(s).replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  const d = document.createElement("div");
  d.innerHTML = t;
  return (d.textContent || d.innerText || "").replace(/\s+/g, " ").trim();
}

function newsItemExcerpt(item){
  let t = stripHtml(item.description || item.content || "");
  if (t.length < 50 && item.title) {
    const tit = stripHtml(item.title);
    t = t ? `${tit} — ${t}` : tit;
  }
  if (!t) return "Sem resumo no feed — veja a matéria completa.";
  if (t.length > 190) return `${t.slice(0, 187).trim()}…`;
  return t;
}

function newsItemFull(item){
  const t = stripHtml(item.description || item.content || item.title || "");
  return t || "Texto não veio no RSS. Abra o link do site da matéria.";
}

function renderNewsFeed(opts){
  const box = document.getElementById("newsFeed");
  const meta = document.getElementById("newsFeedMeta");
  if (!box) return;
  const pulse = Boolean(opts && opts.transition);
  if (pulse) {
    box.classList.add("news-feed--pulse");
  }

  if (!liveMarket.news.length) {
    if (meta) meta.textContent = "";
    box.innerHTML =
      '<p class="section-hint" style="margin:0;text-align:center;">Notícias indisponíveis (rede ou limite do agregador RSS).</p>';
    if (pulse) box.classList.remove("news-feed--pulse");
    return;
  }

  const n = liveMarket.news.length;
  const rows = [];
  for (let i = 0; i < Math.min(NEWS_VISIBLE, n); i++) {
    rows.push(liveMarket.news[(newsRotateIndex + i) % n]);
  }

  if (meta) {
    meta.textContent = `Três destaques de ${n} notícias · troca automática (~${Math.round(NEWS_ROTATE_MS / 1000)}s)`;
  }

  box.innerHTML = rows
    .map((item) => {
      const link = item.link ? String(item.link).trim() : "#";
      const title = escapeHtml(stripHtml(item.title || "Sem título"));
      const pub = item.pubDate
        ? new Date(item.pubDate).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
        : "";
      const excerpt = escapeHtml(newsItemExcerpt(item));
      const full = escapeHtml(newsItemFull(item));
      const href = escapeHtml(link);
      return `<article class="news-balloon">
  <h3 class="news-balloon__title">${title}</h3>
  <span class="news-balloon__time">${escapeHtml(pub)}</span>
  <p class="news-balloon__excerpt">${excerpt}</p>
  <p class="news-balloon__body">${full}</p>
  <div class="news-balloon__actions">
    <button type="button" class="news-balloon__more" aria-expanded="false">Ver mais</button>
    <a href="${href}" class="news-balloon__link" target="_blank" rel="noopener noreferrer">Matéria completa ↗</a>
  </div>
</article>`;
    })
    .join("");

  if (pulse) {
    requestAnimationFrame(() => box.classList.remove("news-feed--pulse"));
  }
}

function resetAndScheduleNewsRotation(){
  if (newsRotationInterval) {
    clearInterval(newsRotationInterval);
    newsRotationInterval = null;
  }
  newsRotateIndex = 0;
  renderNewsFeed();
  const n = liveMarket.news.length;
  if (n <= 1) return;
  newsRotationInterval = window.setInterval(() => {
    newsRotateIndex = (newsRotateIndex + 1) % n;
    renderNewsFeed({ transition: true });
  }, NEWS_ROTATE_MS);
}

function renderRiskDetailPanel(risco, perfil, nivelBase, nivelAtivo, tolerancia, aj, compLabel){
  const el = document.getElementById("riskDetailPanel");
  if (!el) return;
  const gap = nivelAtivo - tolerancia;
  let gapText = "Próximo da tolerância do perfil.";
  if (gap > 15) {
    gapText =
      "Intensidade (incluindo volatilidade recente) está bem acima da tolerância típica do perfil — útil rever concentração e liquidez.";
  } else if (gap > 5) {
    gapText = "Um pouco acima da tolerância; pode ser aceitável como posição minoritária.";
  } else if (gap < -15) {
    gapText = "Abaixo da tolerância do perfil — enxergado como mais conservador em relação ao que o perfil admite.";
  } else if (gap < -5) {
    gapText = "Levemente abaixo da tolerância.";
  }
  const baseLabel = `${nivelBase} (${risco})`;
  el.innerHTML = `
    <p style="margin:0 0 10px;"><strong>Resumo:</strong> o gráfico compara a <em>intensidade ajustada do ativo</em> (${nivelAtivo}) com a <em>tolerância do seu perfil</em> (${tolerancia}). Compatibilidade editorial: <strong>${compLabel}</strong>.</p>
    <p style="margin:0 0 10px; color:var(--muted); font-size:0.8rem;">${aj.detail || ""}</p>
    <div class="risk-detail-grid">
      <div class="risk-detail-cell"><strong>Base estrutural</strong>${baseLabel}</div>
      <div class="risk-detail-cell"><strong>Ajuste ao vivo</strong>${aj.delta ? `+${aj.delta} pts` : "—"} ${aj.pct != null ? `(${Number(aj.pct).toFixed(2)}%)` : ""}</div>
      <div class="risk-detail-cell"><strong>Tolerância (${formatarNome(perfil)})</strong>${tolerancia}</div>
      <div class="risk-detail-cell"><strong>Leitura do gap</strong>${gapText}</div>
    </div>
  `;
}

function refreshGraficoMercado(){
  if (!lastChartContext) return;
  const { risco, perfil, chave, entrada } = lastChartContext;
  gerarGrafico(risco, perfil, { chave, entrada });
}

function hashSeed(str){
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

function rngFactory(seed){
  return function next(){
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const CHART_PERIODS = [
  { id: "1D", label: "1 dia" },
  { id: "5D", label: "5 dias" },
  { id: "1M", label: "1 mês" },
  { id: "6M", label: "6 meses" },
  { id: "YTD", label: "Ano até" },
  { id: "1Y", label: "1 ano" },
  { id: "5Y", label: "5 anos" },
  { id: "ALL", label: "Todos" }
];

function buildSeriesForPeriod(periodId, nivelAtivo, seedStr){
  const seed = hashSeed(`${seedStr}|${periodId}`);
  const rnd = rngFactory(seed);
  const points =
    { "1D": 24, "5D": 30, "1M": 28, "6M": 26, "YTD": 24, "1Y": 32, "5Y": 40, "ALL": 48 }[periodId] || 24;
  const labels = [];
  for (let i = 0; i < points; i++) {
    if (periodId === "1D") {
      const h = 10 + Math.floor((i / Math.max(points - 1, 1)) * 7.5);
      const m = (i * 23) % 60;
      labels.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    } else {
      labels.push(`${i + 1}`);
    }
  }
  const values = [];
  let v = nivelAtivo * (0.92 + rnd() * 0.08);
  const first = v;
  for (let i = 0; i < points; i++) {
    v += (rnd() - 0.5) * (nivelAtivo * 0.045);
    v = Math.min(100, Math.max(4, v));
    values.push(v);
  }
  values[points - 1] = Math.min(100, Math.max(4, nivelAtivo + (rnd() - 0.5) * (nivelAtivo * 0.025)));
  const last = values[points - 1];
  const changePct = ((last - first) / Math.max(first, 0.01)) * 100;
  const prevClose = Math.min(100, Math.max(0, first + (rnd() - 0.5) * 4));
  return { labels, values, changePct, prevClose };
}

function limparGraficoRisco(){
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }
  const legend = document.getElementById("chartLegendMeta");
  if (legend) legend.innerHTML = "";
  const toolbar = document.getElementById("chartTvToolbar");
  if (toolbar) toolbar.innerHTML = "";
  const meta = document.getElementById("chartTvMeta");
  if (meta) meta.innerHTML = "";
  const risk = document.getElementById("riskDetailPanel");
  if (risk) {
    risk.innerHTML =
      '<p class="section-hint" style="margin:0;">Faça uma análise na consulta para ver risco estrutural, ajuste ao vivo e leitura do gap.</p>';
  }
}

function urlOndeNegociar(chave, entrada){
  const e = (entrada || "").toLowerCase();
  const tikU = (ultimoTickerSelecionado || "").toUpperCase();
  const entradaU = e.toUpperCase().replace(/\s+/g, "");

  if (/tesouro/.test(chave)) {
    return { url: "https://www.tesourodireto.com.br/titulos/", label: "Tesouro Direto (oficial)" };
  }
  if (chave === "cdb" || chave === "lci" || chave === "lca") {
    return { url: "https://www.bcb.gov.br/estabilidadefinanceira/buscanoportal", label: "Buscar instituição no BC" };
  }
  if (chave === "bitcoin" || chave === "ethereum") {
    return { url: "https://www.bcb.gov.br/estabilidadefinanceira/criptoativos", label: "Orientações BC sobre cripto" };
  }
  if (TICKERS_INTL_US.has(tikU) || TICKERS_INTL_US.has(entradaU)) {
    return { url: "https://www.infomoney.com.br/guias/corretoras/", label: "Guia de corretoras (acesso exterior)" };
  }
  if (chave === "fii") {
    return {
      url: "https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/renda-variavel/etf-e-fundos/",
      label: "FIIs e fundos na B3"
    };
  }
  if (chave === "etf bova11" || chave === "etf ivvb11" || chave === "acoes" || chave === "ouro" || chave === "debentures") {
    return {
      url: "https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/renda-variavel/",
      label: "Renda variável B3 — use sua corretora"
    };
  }
  return { url: "https://www.gov.br/cvm/pt-br/assuntos/regulados/corretoras", label: "Lista de corretoras (CVM)" };
}

async function fetchAllLive(){
  const settled = await Promise.allSettled([
    fetchAwesomeFx(),
    fetchBrapiBatch(),
    fetchCryptoCoingecko(),
    fetchNewsInfomoney(),
    fetchIntlYahoo()
  ]);

  const [fxR, brR, cryR, newsR, intlR] = settled;

  if (fxR.status === "fulfilled") {
    const o = fxR.value;
    liveMarket.fx.usd = o.USDBRL?.bid != null ? Number(o.USDBRL.bid) : null;
    liveMarket.fx.eur = o.EURBRL?.bid != null ? Number(o.EURBRL.bid) : null;
  }

  if (brR.status === "fulfilled") {
    liveMarket.brapi = brR.value;
  }

  if (cryR.status === "fulfilled") {
    liveMarket.crypto = cryR.value;
  }

  if (newsR.status === "fulfilled") {
    liveMarket.news = newsR.value;
  } else {
    liveMarket.news = [];
  }

  if (intlR.status === "fulfilled") {
    liveMarket.intl = intlR.value;
  }

  liveMarket.updatedAt = Date.now();

  const okCount = settled.filter((s) => s.status === "fulfilled").length;
  const t = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (okCount >= 3) {
    liveStatusBase = `Atualizado às ${t} · ${okCount}/5 fontes OK · uso educativo`;
  } else {
    liveStatusBase = `Atualização parcial às ${t}. Algumas fontes falharam (rede/CORS/limites).`;
  }

  renderLiveStrip();
  resetAndScheduleNewsRotation();
  refreshGraficoMercado();
  refreshWatchlistIfVisible();
  updateLiveStatusSuffix();
}

function updateLiveStatusSuffix(){
  const statusEl = document.getElementById("liveStatus");
  if (!statusEl || !liveStatusBase) return;
  if (!liveMarket.updatedAt) {
    statusEl.textContent = liveStatusBase;
    return;
  }
  const left = Math.max(0, Math.ceil((liveMarket.updatedAt + LIVE_REFRESH_MS - Date.now()) / 1000));
  statusEl.textContent = `${liveStatusBase} · próxima rodada ~${left}s`;
}

function refreshWatchlistIfVisible(){
  const modal = document.getElementById("modalUniverse");
  if (!modal || modal.hidden || !modal.classList.contains("modal--open")) return;
  renderWatchlist();
}

function getWatchlistQuoteLine(ticker){
  const T = String(ticker || "").toUpperCase().trim();
  if (T === "BTC") {
    const cry = liveMarket.crypto;
    if (cry.btc == null) return null;
    const ch = cry.btcChange;
    const pct =
      ch != null ? ` · ${ch >= 0 ? "+" : ""}${Number(ch).toFixed(1)}%` : "";
    const sign = ch != null && ch >= 0 ? "up" : ch != null ? "down" : "";
    return {
      text: `R$ ${Number(cry.btc).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}${pct}`,
      sign
    };
  }
  if (T === "ETH") {
    const cry = liveMarket.crypto;
    if (cry.eth == null) return null;
    const ch = cry.ethChange;
    const pct =
      ch != null ? ` · ${ch >= 0 ? "+" : ""}${Number(ch).toFixed(1)}%` : "";
    const sign = ch != null && ch >= 0 ? "up" : ch != null ? "down" : "";
    return {
      text: `R$ ${Number(cry.eth).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}${pct}`,
      sign
    };
  }
  if (T === "DOLAR" && liveMarket.fx.usd != null) {
    return { text: `USD/BRL ${Number(liveMarket.fx.usd).toFixed(4)}`, sign: "" };
  }
  const br = liveMarket.brapi[T];
  if (br && br.price != null) {
    const ch = br.changePercent;
    const pct =
      ch != null ? ` · ${ch >= 0 ? "+" : ""}${Number(ch).toFixed(1)}%` : "";
    const sign = ch != null && ch >= 0 ? "up" : ch != null ? "down" : "";
    return {
      text: `R$ ${Number(br.price).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}${pct}`,
      sign
    };
  }
  const us = liveMarket.intl[T];
  if (us && us.price != null) {
    const ch = us.changePercent;
    const pct =
      ch != null ? ` · ${ch >= 0 ? "+" : ""}${Number(ch).toFixed(1)}%` : "";
    const sign = ch != null && ch >= 0 ? "up" : ch != null ? "down" : "";
    return {
      text: `US$ ${Number(us.price).toLocaleString("en-US", { maximumFractionDigits: 2 })}${pct}`,
      sign
    };
  }
  return null;
}

function formatarNome(texto){
  return texto
    .split(" ")
    .filter(Boolean)
    .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1))
    .join(" ");
}

function compatibilidade(perfil, risco){
  if (risco === "Desconhecido") return "Indefinida";
  if (perfil === "conservador") return risco === "Baixo" ? "Alta" : "Baixa";
  if (perfil === "moderado") return risco === "Médio" ? "Alta" : "Média";
  return risco === "Alto" ? "Alta" : "Média";
}

function classeRisco(risco){
  if (risco === "Baixo") return "baixa";
  if (risco === "Médio") return "media";
  if (risco === "Alto") return "alta";
  return "";
}

function notaRisco(risco){
  if (risco === "Baixo") return 30;
  if (risco === "Médio") return 60;
  if (risco === "Alto") return 90;
  return 45;
}

function notaPerfil(perfil){
  if (perfil === "conservador") return 30;
  if (perfil === "moderado") return 60;
  return 90;
}

function notaCompatibilidade(perfil, risco){
  const diferenca = Math.abs(notaPerfil(perfil) - notaRisco(risco));
  return Math.max(10, 100 - diferenca);
}

function renderSugestoes(){
  const container = document.getElementById("suggestions");
  container.innerHTML = ativosPopulares
    .map((ativo) => `<button class="chip" onclick="selecionarSugestao('${ativo}')">${formatarNome(ativo)}</button>`)
    .join("");
}

function atualizarBaloesMercado(){
  const maisVendido = maisVendidos[Math.floor(Math.random() * maisVendidos.length)];
  const novoAtivo = lancamentosBolsa[Math.floor(Math.random() * lancamentosBolsa.length)];
  const volume = (Math.random() * 80 + 20).toFixed(1);
  ativoMaisVendidoAtual = maisVendido.nome.toLowerCase();
  ativoRecemLancadoAtual = novoAtivo.nome.toLowerCase();
  tickerMaisVendidoAtualNome = maisVendido.nome;
  tickerRecemLancadoAtualNome = novoAtivo.nome;

  document.getElementById("bestSellerBalloon").innerHTML = `
    <strong>Mais vendido hoje</strong>
    <span>${maisVendido.nome} · volume simulado ${volume} mi</span>
  `;

  document.getElementById("newLaunchBalloon").innerHTML = `
    <strong>Recém lançado (simulado)</strong>
    <span>${novoAtivo.nome} · clique para analisar</span>
  `;
}

function iniciarAutoAtualizacaoSinais(){
  if (autoTickerId) {
    clearInterval(autoTickerId);
  }

  autoTickerId = setInterval(() => {
    if (!autoTickerPausado) {
      atualizarBaloesMercado();
    }
  }, 9000);
}

function renderWatchlist(){
  const container = document.getElementById("watchlist");
  if (!container) return;
  const list = universeTab === "br" ? watchlistInvesting : watchlistInternacional;
  container.innerHTML = list
    .map((item, index) => {
      const q = getWatchlistQuoteLine(item.ticker);
      const liveCls = q
        ? ` asset-live-pill${q.sign ? ` asset-live-pill--${q.sign}` : ""}`
        : "";
      const liveText = q ? escapeHtml(q.text) : "Ativo sem cotação automática aqui";
      return `
    <div class="asset-cell" data-ticker="${item.ticker}" title="Analisar — cotação quando disponível" style="--i:${index}">
      <strong>${item.ticker}</strong>
      <small>${item.tipo}</small>
      <span class="asset-cell-live${liveCls}">${liveText}</span>
    </div>`;
    })
    .join("");
}

function renderCarteiraBase(perfil){
  const base = basePorPerfil[perfil] || basePorPerfil.moderado;
  const container = document.getElementById("allocationResult");
  const cardsBase = base.map((item) => `
    <div class="portfolio-item">
      <span>${item.nome}</span>
      <strong>${item.percentual}%</strong>
    </div>
  `).join("");
  const foco = ultimoTickerSelecionado || "—";
  container.innerHTML = `${cardsBase}
    <div class="portfolio-item">
      <span>Ativo em foco</span>
      <strong>${foco}</strong>
    </div>
  `;
}

function analisarAtivoDoBalao(tipo){
  const ativo = tipo === "mais-vendido" ? ativoMaisVendidoAtual : ativoRecemLancadoAtual;
  const tickerVisual = tipo === "mais-vendido" ? tickerMaisVendidoAtualNome : tickerRecemLancadoAtualNome;
  ultimaOrigemSelecao = tipo;
  ultimoTickerSelecionado = tickerVisual;
  document.getElementById("investment").value = ativo;
  analisar();
}

function alternarTema(){
  const body = document.body;
  body.classList.toggle("dark");
  const estaEscuro = body.classList.contains("dark");
  localStorage.setItem("investia-tema", estaEscuro ? "dark" : "light");
  const toggle = document.getElementById("themeToggle");
  if (toggle) toggle.textContent = estaEscuro ? "Tema claro" : "Tema escuro";

  if (chartInstance && lastChartContext) {
    const { risco, perfil, chave, entrada } = lastChartContext;
    gerarGrafico(risco, perfil, { chave, entrada });
  }
}

function selecionarSugestao(ativo){
  ultimaOrigemSelecao = "sugestao";
  ultimoTickerSelecionado = formatarNome(ativo);
  document.getElementById("investment").value = ativo;
  analisar();
}

function abrirModalUniverso(){
  const modal = document.getElementById("modalUniverse");
  const btn = document.getElementById("btnOpenUniverse");
  if (!modal) return;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  if (btn) btn.setAttribute("aria-expanded", "true");
  setUniverseTab("br");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => modal.classList.add("modal--open"));
  });
}

function fecharModalUniverso(){
  const modal = document.getElementById("modalUniverse");
  const btn = document.getElementById("btnOpenUniverse");
  if (!modal) return;
  modal.classList.remove("modal--open");
  if (btn) btn.setAttribute("aria-expanded", "false");
  window.setTimeout(() => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  }, 360);
}

function selecionarAtivoDaLista(ticker){
  const ativoBase = mapaTickerParaBase[ticker] || ticker.toLowerCase();
  ultimaOrigemSelecao = "lista";
  ultimoTickerSelecionado = ticker;
  document.getElementById("investment").value = ativoBase;
  fecharModalUniverso();
  analisar();
}

function atualizarSincronizacaoUI(){
  const status = document.getElementById("syncStatus");
  const origemTexto = {
    "mais-vendido": "Sinal · mais vendido",
    "recem-lancado": "Sinal · lançamento",
    "lista": "Grade de ativos",
    "sugestao": "Atalho",
    "manual": "Busca manual"
  };
  const origem = origemTexto[ultimaOrigemSelecao] || "Busca manual";
  const ticker = ultimoTickerSelecionado || "—";
  status.textContent = `${ticker} · ${origem}`;

  document.querySelectorAll(".asset-cell").forEach((item) => {
    item.classList.toggle("active", item.dataset.ticker === ticker);
  });

  const best = document.getElementById("bestSellerBalloon");
  const launched = document.getElementById("newLaunchBalloon");
  best.classList.toggle("active", ultimaOrigemSelecao === "mais-vendido");
  launched.classList.toggle("active", ultimaOrigemSelecao === "recem-lancado");
}

function analisarManual(){
  ultimaOrigemSelecao = "manual";
  ultimoTickerSelecionado = "";
  analisar();
}

function analisar(){
  const entrada = document.getElementById("investment").value.trim().toLowerCase();
  const perfil = document.getElementById("profile").value;
  const resultDiv = document.getElementById("result");
  renderCarteiraBase(perfil);

  if (!entrada){
    lastChartContext = null;
    limparGraficoRisco();
    resultDiv.innerHTML = `<p class="result-empty">Digite um ativo ou escolha um atalho abaixo.</p>`;
    atualizarSincronizacaoUI();
    return;
  }

  lastChartPeriod = "1D";

  const chave = aliases[entrada] || entrada;
  const raw = dataBase[chave] || {
    risco: "Desconhecido",
    tipo: "Desconhecido",
    descricao: "Não encontramos dados para esse ativo no exemplo atual.",
    liquidez: "Não informada",
    prazo: "Não informado",
    rentabilidade: "Não estimada"
  };
  const info = {
    ...raw,
    emResumo: raw.emResumo || raw.descricao,
    quandoFazSentido: raw.quandoFazSentido || "",
    riscosComuns: raw.riscosComuns || "",
    tributacaoIR: raw.tributacaoIR || ""
  };
  const comp = compatibilidade(perfil, info.risco);
  const score = notaCompatibilidade(perfil, info.risco);
  const nivelPerfil = notaPerfil(perfil);
  const nivelRisco = notaRisco(info.risco);
  if (!ultimoTickerSelecionado) {
    ultimoTickerSelecionado = formatarNome(chave);
  }

  const compra = urlOndeNegociar(chave, entrada);

  const blocoQuando = info.quandoFazSentido
    ? `<div class="result-edu-block"><h3 class="result-edu-title">Quando costuma fazer sentido</h3><p>${info.quandoFazSentido}</p></div>`
    : "";
  const blocoRiscos = info.riscosComuns
    ? `<div class="result-edu-block"><h3 class="result-edu-title">O que observar (riscos comuns)</h3><p>${info.riscosComuns}</p></div>`
    : "";
  const blocoIR = info.tributacaoIR
    ? `<div class="result-edu-block"><h3 class="result-edu-title">Impostos (visão geral)</h3><p>${info.tributacaoIR}</p></div>`
    : "";

  const texto = `
    <h2>${formatarNome(chave)}</h2>
    <p>
      <span class="badge">${info.tipo}</span>
      <span class="badge ${classeRisco(info.risco)}">Risco: ${info.risco}</span>
    </p>
    <div class="kpis">
      <div class="kpi">
        <small>Score de compatibilidade</small>
        <strong>${score}/100</strong>
      </div>
      <div class="kpi">
        <small>Nível de risco do ativo</small>
        <strong>${nivelRisco}</strong>
      </div>
      <div class="kpi">
        <small>Tolerância do perfil</small>
        <strong>${nivelPerfil}</strong>
      </div>
    </div>
    <p class="result-lead"><strong>Em uma frase:</strong> ${info.emResumo}</p>
    <p><b>O que é:</b> ${info.descricao}</p>
    <p><b>Liquidez:</b> ${info.liquidez} · <b>Horizonte típico:</b> ${info.prazo} · <b>Retorno esperado (conceitual):</b> ${info.rentabilidade}</p>
    <p><b>Seu perfil:</b> ${formatarNome(perfil)} · <b>Compatibilidade ilustrativa:</b> ${comp}</p>
    <div class="result-edu">${blocoQuando}${blocoRiscos}${blocoIR}</div>
    <p class="result-actions">
      <a href="${escapeHtml(compra.url)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-buy">Onde negociar</a>
      <span class="result-actions-hint">${escapeHtml(compra.label)}</span>
    </p>
    <p class="aviso">Conteúdo educativo. Não constitui recomendação financeira nem indicação de compra.</p>
  `;

  resultDiv.innerHTML = texto;

  gerarGrafico(info.risco, perfil, { chave, entrada });
  renderCarteiraBase(perfil);
  atualizarSincronizacaoUI();
}

function gerarGrafico(risco, perfil, meta){
  if (meta && typeof meta === "object" && meta.chave !== undefined) {
    lastChartContext = {
      risco,
      perfil,
      chave: meta.chave,
      entrada: meta.entrada != null ? meta.entrada : ""
    };
  }

  if (!lastChartContext) {
    return;
  }

  const nivelBase = notaRisco(risco);
  const aj = computeLiveRiskAdjustment(lastChartContext);
  const nivelAtivo = Math.min(100, Math.max(5, nivelBase + aj.delta));
  const toleranciaPerfil = notaPerfil(perfil);
  const compLabel = compatibilidade(perfil, risco);

  renderRiskDetailPanel(risco, perfil, nivelBase, nivelAtivo, toleranciaPerfil, aj, compLabel);

  const seedStr = `${lastChartContext.chave}|${lastChartContext.perfil}|${lastChartContext.entrada}|${nivelAtivo}`;
  const series = buildSeriesForPeriod(lastChartPeriod, nivelAtivo, seedStr);
  const up = series.changePct >= 0;
  const escuro = document.body.classList.contains("dark");
  const corLabel = escuro ? "#a3a3a3" : "#737373";
  const corGrid = escuro ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)";
  const lineRgb = up ? (escuro ? "74, 222, 128" : "21, 128, 61") : escuro ? "248, 113, 113" : "220, 38, 38";
  const lineColor = `rgb(${lineRgb})`;
  const fillColor = `rgba(${lineRgb}, ${escuro ? 0.22 : 0.18})`;
  const corTol = escuro ? "rgba(96, 165, 250, 0.95)" : "rgba(29, 78, 216, 0.9)";

  const metaEl = document.getElementById("chartTvMeta");
  if (metaEl) {
    metaEl.innerHTML = `
      <div class="chart-tv-meta-row">
        <span class="chart-tv-meta-label">Ref. anterior <small>(simulado)</small></span>
        <strong>${series.prevClose.toFixed(1)}</strong>
      </div>
      <div class="chart-tv-meta-row chart-tv-meta-row--now">
        <span class="chart-tv-meta-label">Intensidade atual</span>
        <strong>${series.values[series.values.length - 1].toFixed(1)}</strong>
      </div>
      <div class="chart-tv-meta-row">
        <span class="chart-tv-meta-label">Tolerância do perfil</span>
        <strong>${toleranciaPerfil}</strong>
      </div>
    `;
  }

  const legendEl = document.getElementById("chartLegendMeta");
  if (legendEl) {
    legendEl.innerHTML = `
      <span><i style="background:${lineColor}"></i> Intensidade (período ${lastChartPeriod})</span>
      <span><i style="background:${corTol}"></i> Tolerância do perfil · ${toleranciaPerfil}</span>
    `;
  }

  const toolbar = document.getElementById("chartTvToolbar");
  if (toolbar) {
    toolbar.innerHTML = CHART_PERIODS.map((p) => {
      const s = buildSeriesForPeriod(p.id, nivelAtivo, seedStr);
      const active = p.id === lastChartPeriod ? " is-active" : "";
      const neg = s.changePct < 0 ? " is-neg" : " is-pos";
      const pc = `${s.changePct >= 0 ? "+" : ""}${s.changePct.toFixed(2)}%`;
      return `<button type="button" class="chart-tv-btn${active}${neg}" data-period="${p.id}" title="Ver ${p.label}">
  <span class="chart-tv-btn-label">${p.label}</span>
  <span class="chart-tv-pct">${pc}</span>
</button>`;
    }).join("");
  }

  const canvas = document.getElementById("chart");
  if (chartInstance) {
    chartInstance.destroy();
  }

  const tolLine = series.values.map(() => toleranciaPerfil);

  chartInstance = new Chart(canvas, {
    type: "line",
    data: {
      labels: series.labels,
      datasets: [
        {
          label: "Tolerância do perfil",
          data: tolLine,
          borderColor: corTol,
          backgroundColor: "transparent",
          fill: false,
          borderDash: [5, 5],
          borderWidth: 1.5,
          pointRadius: 0,
          tension: 0,
          order: 0
        },
        {
          label: "Intensidade",
          data: series.values,
          borderColor: lineColor,
          backgroundColor: fillColor,
          fill: true,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5,
          order: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const v = ctx.parsed.y;
              if (v == null) return "";
              return ` ${ctx.dataset.label}: ${typeof v === "number" ? v.toFixed(1) : v} / 100`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: corLabel,
            font: { size: 10 },
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 8
          },
          grid: { color: corGrid, drawBorder: false }
        },
        y: {
          min: 0,
          max: 100,
          ticks: { color: corLabel, font: { size: 11 } },
          grid: { color: corGrid }
        }
      }
    }
  });
}

function bootInvestIAApp(){
  document.getElementById("investment").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      analisarManual();
    }
  });

  document.getElementById("themeToggle").addEventListener("click", alternarTema);
  document.getElementById("btnAnalyze").addEventListener("click", analisarManual);

  document.getElementById("btnOpenUniverse").addEventListener("click", abrirModalUniverso);
  document.getElementById("modalUniverseClose").addEventListener("click", fecharModalUniverso);
  document.getElementById("modalUniverseBackdrop").addEventListener("click", fecharModalUniverso);

  document.getElementById("tabBrasil")?.addEventListener("click", () => {
    setUniverseTab("br");
  });
  document.getElementById("tabExterior")?.addEventListener("click", () => {
    setUniverseTab("intl");
  });

  document.getElementById("chartTvToolbar").addEventListener("click", (e) => {
    const btn = e.target.closest(".chart-tv-btn");
    if (!btn || !btn.dataset.period) return;
    lastChartPeriod = btn.dataset.period;
    if (!lastChartContext) return;
    const { risco, perfil, chave, entrada } = lastChartContext;
    gerarGrafico(risco, perfil, { chave, entrada });
  });

  document.getElementById("liveTickers").addEventListener("click", (e) => {
    const chip = e.target.closest(".live-chip[data-href]");
    if (!chip) return;
    const u = chip.getAttribute("data-href");
    if (u) window.open(u, "_blank", "noopener,noreferrer");
  });

  document.getElementById("newsFeed").addEventListener("click", (e) => {
    const btn = e.target.closest(".news-balloon__more");
    if (!btn) return;
    e.preventDefault();
    const root = btn.closest(".news-balloon");
    const body = root && root.querySelector(".news-balloon__body");
    if (!body) return;
    const expanded = body.classList.toggle("is-expanded");
    btn.textContent = expanded ? "Ver menos" : "Ver mais";
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
  });

  renderSugestoes();
  atualizarBaloesMercado();
  iniciarAutoAtualizacaoSinais();
  renderCarteiraBase(document.getElementById("profile").value);

  document.getElementById("profile").addEventListener("change", (event) => {
    renderCarteiraBase(event.target.value);
    if (document.getElementById("investment").value.trim()) {
      analisar();
    } else {
      atualizarSincronizacaoUI();
    }
  });

  document.getElementById("watchlist").addEventListener("click", (event) => {
    const item = event.target.closest(".asset-cell");
    if (!item) return;
    selecionarAtivoDaLista(item.dataset.ticker);
  });

  document.getElementById("bestSellerBalloon").addEventListener("click", () => {
    analisarAtivoDoBalao("mais-vendido");
  });

  document.getElementById("newLaunchBalloon").addEventListener("click", () => {
    analisarAtivoDoBalao("recem-lancado");
  });

  document.getElementById("refreshBalloons").addEventListener("click", () => {
    atualizarBaloesMercado();
  });

  document.getElementById("bestSellerBalloon").addEventListener("mouseenter", () => {
    autoTickerPausado = true;
  });

  document.getElementById("bestSellerBalloon").addEventListener("mouseleave", () => {
    autoTickerPausado = false;
  });

  document.getElementById("newLaunchBalloon").addEventListener("mouseenter", () => {
    autoTickerPausado = true;
  });

  document.getElementById("newLaunchBalloon").addEventListener("mouseleave", () => {
    autoTickerPausado = false;
  });

  atualizarSincronizacaoUI();

  fetchAllLive();
  window.setInterval(fetchAllLive, LIVE_REFRESH_MS);
  window.setInterval(updateLiveStatusSuffix, 1000);
}

/* ---- Autenticação local (demonstração — não substitui backend seguro) ---- */
const AUTH_DB_KEY = "investia_db_v1";
const AUTH_SESSION_KEY = "investia_session";
const AUTH_SESSION_MS = 24 * 60 * 60 * 1000;

function getSubscriptionsObject(){
  try {
    return JSON.parse(localStorage.getItem(SUBS_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

function setSubscriptionForEmail(email, plan){
  if (!email || !plan || !plan.id) return;
  const o = getSubscriptionsObject();
  o[email] = { ...plan, at: Date.now() };
  localStorage.setItem(SUBS_KEY, JSON.stringify(o));
}

function getSubscriptionForEmail(email){
  if (!email) return null;
  return getSubscriptionsObject()[email] || null;
}

function hasAppAccess(){
  const s = getAuthSession();
  if (!s) return false;
  if (s.role === "admin") return true;
  const sub = getSubscriptionForEmail(s.email);
  return Boolean(sub && sub.id);
}

function normalizeAuthEmail(raw){
  const t = String(raw || "").trim().toLowerCase();
  if (t === "admin") return ADMIN_EMAIL;
  return t;
}

async function ensureDemoAdminUser(){
  const db = getAuthDb();
  const exist = db.users.find((u) => u.email === ADMIN_EMAIL);
  if (exist) {
    if (exist.role !== "admin") {
      exist.role = "admin";
      saveAuthDb(db);
    }
    setSubscriptionForEmail(ADMIN_EMAIL, PLANO_PRO_ADMIN);
    return;
  }
  const salt = "investia_demo_admin_v1";
  const hash = await hashPasswordAuth("admin", salt);
  db.users.push({
    email: ADMIN_EMAIL,
    hash,
    salt,
    role: "admin",
    createdAt: Date.now()
  });
  saveAuthDb(db);
  setSubscriptionForEmail(ADMIN_EMAIL, PLANO_PRO_ADMIN);
}

function getAuthDb(){
  try {
    return JSON.parse(localStorage.getItem(AUTH_DB_KEY)) || { users: [] };
  } catch {
    return { users: [] };
  }
}

function saveAuthDb(db){
  localStorage.setItem(AUTH_DB_KEY, JSON.stringify(db));
}

function randomSaltHex(){
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPasswordAuth(password, saltHex){
  const msg = saltHex + password;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(msg));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function registrarUsuario(email, password){
  const db = getAuthDb();
  if (db.users.some((u) => u.email === email)) {
    throw new Error("Este e-mail já está cadastrado.");
  }
  const salt = randomSaltHex();
  const hash = await hashPasswordAuth(password, salt);
  db.users.push({ email, hash, salt, role: "user", createdAt: Date.now() });
  saveAuthDb(db);
}

async function loginUsuario(email, password){
  const db = getAuthDb();
  const u = db.users.find((x) => x.email === email);
  if (!u) throw new Error("E-mail ou senha incorretos.");
  const h = await hashPasswordAuth(password, u.salt);
  if (h !== u.hash) throw new Error("E-mail ou senha incorretos.");
  const role = u.role || "user";
  sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ email, role, at: Date.now() }));
  if (role === "admin") {
    setSubscriptionForEmail(email, PLANO_PRO_ADMIN);
  }
}

function getAuthSession(){
  const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
  if (!raw) return null;
  try {
    const s = JSON.parse(raw);
    if (Date.now() - s.at > AUTH_SESSION_MS) {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      return null;
    }
    if (!s.role && s.email) {
      const db = getAuthDb();
      const u = db.users.find((x) => x.email === s.email);
      if (u) s.role = u.role || "user";
    }
    return s;
  } catch {
    return null;
  }
}

function logoutUsuario(){
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  atualizarHeaderAuth();
}

function atualizarHeaderAuth(){
  const session = getAuthSession();
  const label = document.getElementById("userLabel");
  const btnLogin = document.getElementById("btnLogin");
  const btnLogout = document.getElementById("btnLogout");
  if (!label || !btnLogin || !btnLogout) return;
  if (session) {
    const tag = session.role === "admin" ? " · administrador" : "";
    label.textContent = `${session.email}${tag}`;
    label.classList.remove("is-hidden");
    btnLogin.classList.add("is-hidden");
    btnLogout.classList.remove("is-hidden");
  } else {
    label.textContent = "";
    label.classList.add("is-hidden");
    btnLogin.classList.remove("is-hidden");
    btnLogout.classList.add("is-hidden");
  }
  refreshAdminPanel();
}

function refreshAdminPanel(){
  const sec = document.getElementById("adminPanel");
  const stats = document.getElementById("adminStats");
  if (!sec || !stats) return;
  const session = getAuthSession();
  if (session && session.role === "admin") {
    sec.classList.remove("is-hidden");
    const db = getAuthDb();
    const n = db.users.length;
    const sub = getSubscriptionForEmail(session.email);
    const planLabel = sub ? `${sub.nome} (R$ ${Number(sub.precoMensal || 0).toFixed(2)}/mês)` : "—";
    stats.innerHTML = `
      <li><span>Seu plano (melhor tier — Pro)</span> <strong>${planLabel}</strong> · incluído automaticamente na conta admin</li>
      <li><span>Usuários no armazenamento local</span> <strong>${n}</strong></li>
      <li><span>Acesso demo</span> usuário <strong>admin</strong> · senha <strong>admin</strong> (ou e-mail ${ADMIN_EMAIL})</li>
      <li><span>Fluxo padrão</span> <a href="index.html">Início</a> → plano → conta → <a href="pagamento.html">pagamento demo</a> → <a href="app.html">aplicativo</a></li>
    `;
  } else {
    sec.classList.add("is-hidden");
  }
}

function maybeOpenCheckoutFromQuery(){
  const p = new URLSearchParams(window.location.search);
  if (p.get("checkout") !== "1") return;
  setAuthModalRegisterMode(false);
  limparAuthAlert();
  abrirModalAuth();
  mostrarAuthAlert(
    "Entre com sua conta ou use «Criar conta». Em seguida você concluirá a ativação do plano no pagamento (demonstração)."
  );
}

function setAuthModalRegisterMode(isRegistro){
  modoRegistro = Boolean(isRegistro);
  const reg = document.getElementById("registerFields");
  const btn = document.getElementById("authToggleRegister");
  const submit = document.getElementById("authSubmit");
  const title = document.getElementById("modalAuthTitle");
  if (modoRegistro) {
    reg?.classList.remove("is-hidden");
    if (btn) btn.textContent = "Já tenho conta";
    if (submit) submit.textContent = "Cadastrar";
    if (title) title.textContent = "Criar conta";
  } else {
    reg?.classList.add("is-hidden");
    if (btn) btn.textContent = "Criar conta";
    if (submit) submit.textContent = "Entrar";
    if (title) title.textContent = "Acesso";
  }
  limparAuthAlert();
}

let modoRegistro = false;

function mostrarAuthAlert(texto){
  const el = document.getElementById("authAlert");
  if (!el) return;
  el.textContent = texto;
  el.classList.remove("is-hidden");
}

function limparAuthAlert(){
  const el = document.getElementById("authAlert");
  if (el) {
    el.textContent = "";
    el.classList.add("is-hidden");
  }
}

function abrirModalAuth(){
  const m = document.getElementById("modalAuth");
  if (!m) return;
  limparAuthAlert();
  m.hidden = false;
  m.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add("modal--open")));
}

function fecharModalAuth(){
  const m = document.getElementById("modalAuth");
  if (!m) return;
  m.classList.remove("modal--open");
  window.setTimeout(() => {
    m.hidden = true;
    m.setAttribute("aria-hidden", "true");
  }, 280);
}

function alternarModoRegistro(){
  setAuthModalRegisterMode(!modoRegistro);
}

/* ---- Assistente (respostas locais — troque por API em produção) ---- */
function normalizarTextoAssistente(str){
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function resolverChaveEducacaoPorPergunta(t){
  for (const rule of ASSISTANT_TOPIC_RULES) {
    if (rule.re.test(t)) return rule.chave;
  }
  const sortedAliases = Object.entries(aliases).sort((a, b) => b[0].length - a[0].length);
  for (const [needle, chave] of sortedAliases) {
    const n = normalizarTextoAssistente(needle).replace(/\s+/g, " ").trim();
    if (n.length >= 2 && t.includes(n.replace(/\s/g, ""))) return chave;
    if (n.length >= 3 && t.includes(n)) return chave;
  }
  for (const key of Object.keys(dataBase)) {
    const kn = normalizarTextoAssistente(key).replace(/\s+/g, " ").trim();
    const compact = kn.replace(/\s/g, "");
    if (compact.length >= 4 && (t.includes(compact) || t.includes(kn))) return key;
  }
  if (/\b[a-z]{4}(11|[0-9]{1,2})\b/i.test(t)) {
    return "acoes";
  }
  return null;
}

function montarRespostaEducacaoPorChave(chave){
  const raw = dataBase[chave];
  if (!raw) return null;
  const titulo = chave
    .split(" ")
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
  return (
    `Sobre «${titulo}» — só explicação educativa. Não é recomendação, nem sugestão de compra ou venda.\n\n` +
    `O que é: ${raw.descricao}\n\n` +
    `Como funciona, em linhas gerais: ${raw.emResumo}\n\n` +
    `Risco indicativo neste material: ${raw.risco}. Liquidez: ${raw.liquidez}. Horizonte típico: ${raw.prazo}. Retorno possível (conceitual, não garantido): ${raw.rentabilidade}.\n\n` +
    `Pontos de atenção: ${raw.riscosComuns}\n\n` +
    `Impostos (visão geral): ${raw.tributacaoIR}\n\n` +
    `Se for investir de verdade, leia o prospecto/regulamento do produto e procure orientação de profissional autorizado. Não incentivei nenhuma operação aqui.`
  );
}

function respostaAssistente(pergunta){
  const t = normalizarTextoAssistente(pergunta);
  const chaveEspecifica = resolverChaveEducacaoPorPergunta(t);
  if (chaveEspecifica && dataBase[chaveEspecifica]) {
    return montarRespostaEducacaoPorChave(chaveEspecifica);
  }
  if (/tesouro|selic|ipca|prefixad|renda fixa/.test(t)) {
    return (
      montarRespostaEducacaoPorChave("tesouro selic") +
      "\n\nHá variações (IPCA+, prefixado) e produtos bancários como CDB — digite o nome (ex.: «tesouro IPCA» ou «CDB») que eu detalho só a parte educativa."
    );
  }
  if (/etf|bolsa|ibov|renda variavel|renda variável/.test(t)) {
    return (
      montarRespostaEducacaoPorChave("etf bova11") +
      "\n\n---\n\n" +
      montarRespostaEducacaoPorChave("acoes")
    );
  }
  if (/fii|fundo imobili|imobiliario|imobiliário/.test(t)) {
    return montarRespostaEducacaoPorChave("fii");
  }
  if (/cripto|bitcoin|ethereum/.test(t)) {
    return montarRespostaEducacaoPorChave(/ethereum|\beth\b/.test(t) ? "ethereum" : "bitcoin");
  }
  if (/conservador|moderado|arrojado|perfil/.test(t)) {
    return "Perfil conservador prioriza preservação; moderado equilibra risco e retorno; arrojado aceita mais oscilação. O site usa isso só para ilustrar compatibilidade — não substitui o questionário de uma instituição regulada. Não indico onde aplicar.";
  }
  if (/comecar|inicio|como investir|por onde/.test(t)) {
    return "Um caminho só educativo: definir objetivo e prazo; separar reserva de emergência; aprender o que é cada produto antes de usar dinheiro real; diversificar quando fizer sentido para você. Posso explicar tesouro, CDB, ações, ETF, FII ou cripto se você perguntar pelo nome — sem dizer se deve comprar.";
  }
  return "Posso explicar como funcionam investimentos se você citar o nome ou o tipo (ex.: tesouro IPCA, CDB, PETR4, BOVA11, FII, bitcoin). Não recomendo compra ou venda nem digo se vale a pena — só conceitos e riscos gerais.";
}

function appendAssistenteMensagem(text, tipo){
  const box = document.getElementById("assistantMessages");
  if (!box) return;
  const div = document.createElement("div");
  div.className = `assistant-bubble assistant-bubble--${tipo}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function abrirAssistente(){
  const panel = document.getElementById("assistantPanel");
  const fab = document.getElementById("fabAssistant");
  if (!panel || !fab) return;
  panel.classList.remove("is-hidden");
  panel.setAttribute("aria-hidden", "false");
  fab.setAttribute("aria-expanded", "true");
}

function fecharAssistente(){
  const panel = document.getElementById("assistantPanel");
  const fab = document.getElementById("fabAssistant");
  if (!panel || !fab) return;
  panel.classList.add("is-hidden");
  panel.setAttribute("aria-hidden", "true");
  fab.setAttribute("aria-expanded", "false");
}

const INVESTIA_PAGE = window.INVESTIA_PAGE || "app";

function aplicarTemaSalvoGlobal(){
  const temaSalvo = localStorage.getItem("investia-tema");
  if (temaSalvo === "dark") {
    document.body.classList.add("dark");
    const tt = document.getElementById("themeToggle");
    if (tt) tt.textContent = "Tema claro";
  }
}

function atalhoTeclaEscapeInvestIA(e){
  if (e.key !== "Escape") return;
  const mu = document.getElementById("modalUniverse");
  if (mu && !mu.hidden) fecharModalUniverso();
  fecharModalAuth();
  fecharAssistente();
}

function initLandingPlanosEAlertas(){
  if (INVESTIA_PAGE !== "landing") return;
  document.querySelectorAll("[data-landing-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const raw = btn.getAttribute("data-landing-plan");
      if (!raw) return;
      try {
        JSON.parse(raw);
      } catch {
        return;
      }
      sessionStorage.setItem(PENDING_PLAN_KEY, raw);
      setAuthModalRegisterMode(true);
      abrirModalAuth();
      mostrarAuthAlert(
        "Crie sua conta com o e-mail que usará no InvestIA. Na sequência você verá o pagamento (demonstração) e então o aplicativo liberado."
      );
    });
  });
  const q = new URLSearchParams(window.location.search);
  if (q.get("precisa") === "ativo") {
    const el = document.getElementById("landingBanner");
    if (el) {
      el.classList.remove("is-hidden");
      el.textContent =
        "Sua sessão não tem plano ativo ou você não está logado. Escolha um plano abaixo (conta + pagamento demo) ou entre se já tiver ativado antes.";
    }
  }
  const goApp = document.getElementById("btnIrApp");
  if (goApp) {
    goApp.addEventListener("click", (ev) => {
      ev.preventDefault();
      if (hasAppAccess()) {
        window.location.href = "app.html";
      } else {
        setAuthModalRegisterMode(false);
        abrirModalAuth();
        mostrarAuthAlert("Use uma conta que já tenha plano ativado (após o pagamento demo) ou escolha um plano para começar.");
      }
    });
  }
  initLandingScrollNav();
}

/** Destaca “Planos” no menu ao rolar até a seção — sensação próxima a trocar de aba. */
function initLandingScrollNav(){
  const planos = document.getElementById("planos-landing");
  const linkInicio = document.getElementById("navLandingInicio");
  const linkPlanos = document.getElementById("navLandingPlanos");
  if (!planos || !linkInicio || !linkPlanos) return;
  function setActive(inPlans){
    linkInicio.classList.toggle("site-nav-link--current", !inPlans);
    linkPlanos.classList.toggle("site-nav-link--current", inPlans);
    if (inPlans) {
      linkInicio.removeAttribute("aria-current");
      linkPlanos.setAttribute("aria-current", "page");
    } else {
      linkInicio.setAttribute("aria-current", "page");
      linkPlanos.removeAttribute("aria-current");
    }
  }
  function update(){
    const rect = planos.getBoundingClientRect();
    const trigger = window.innerHeight * 0.36;
    const inPlans = rect.top < trigger && rect.bottom > 72;
    setActive(inPlans);
  }
  const onScroll = () => window.requestAnimationFrame(update);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

aplicarTemaSalvoGlobal();
document.addEventListener("keydown", atalhoTeclaEscapeInvestIA);

ensureDemoAdminUser().then(() => {
  atualizarHeaderAuth();

  document.getElementById("btnLogin").addEventListener("click", () => {
    setAuthModalRegisterMode(false);
    limparAuthAlert();
    abrirModalAuth();
  });

  document.getElementById("btnLogout").addEventListener("click", logoutUsuario);

  document.getElementById("modalAuthClose").addEventListener("click", fecharModalAuth);
  document.getElementById("modalAuthBackdrop").addEventListener("click", fecharModalAuth);

  document.getElementById("authToggleRegister").addEventListener("click", alternarModoRegistro);

  document.getElementById("formLogin").addEventListener("submit", async (e) => {
    e.preventDefault();
    limparAuthAlert();
    const email = normalizeAuthEmail(document.getElementById("authEmail").value);
    const password = document.getElementById("authPassword").value;
    const password2 = document.getElementById("authPassword2").value;
    try {
      if (modoRegistro) {
        if (INVESTIA_PAGE === "landing" && !sessionStorage.getItem(PENDING_PLAN_KEY)) {
          mostrarAuthAlert("Escolha um dos planos acima antes de criar a conta.");
          return;
        }
        if (INVESTIA_PAGE === "app" && !sessionStorage.getItem(PENDING_PLAN_KEY)) {
          mostrarAuthAlert("Novas contas são criadas na página inicial, com um plano escolhido.");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          mostrarAuthAlert("Use um e-mail válido para cadastro.");
          return;
        }
        if (password.length < 8) {
          mostrarAuthAlert("Use senha com pelo menos 8 caracteres.");
          return;
        }
        if (password !== password2) {
          mostrarAuthAlert("As senhas não coincidem.");
          return;
        }
        await registrarUsuario(email, password);
        await loginUsuario(email, password);
        atualizarHeaderAuth();
        const msgBox = document.getElementById("assistantMessages");
        if (msgBox) {
          appendAssistenteMensagem(
            `Olá! Conta criada para ${email}. Pergunte como funcionam ativos por nome — explico só de forma educativa.`,
            "bot"
          );
        }
        if (sessionStorage.getItem(PENDING_PLAN_KEY)) {
          window.location.href = "pagamento.html";
          return;
        }
        fecharModalAuth();
      } else {
        await loginUsuario(email, password);
        atualizarHeaderAuth();
        if (sessionStorage.getItem(PENDING_PLAN_KEY)) {
          window.location.href = "pagamento.html";
          return;
        }
        if (INVESTIA_PAGE === "landing") {
          if (hasAppAccess()) {
            window.location.href = "app.html";
            return;
          }
          mostrarAuthAlert(
            "Esta conta ainda não tem plano ativo. Escolha um plano na página ou conclua a ativação em Planos / pagamento (demo)."
          );
          return;
        }
        fecharModalAuth();
      }
    } catch (err) {
      mostrarAuthAlert(err.message || "Não foi possível concluir.");
    }
  });

  const fab = document.getElementById("fabAssistant");
  if (fab) {
    fab.addEventListener("click", () => {
      const panel = document.getElementById("assistantPanel");
      if (panel.classList.contains("is-hidden")) {
        abrirAssistente();
        const box = document.getElementById("assistantMessages");
        if (box && box.childElementCount === 0) {
          appendAssistenteMensagem(
            "Olá! Pergunte pelo nome do investimento (ex.: tesouro IPCA, CDB, PETR4, BOVA11, bitcoin). Explico como funciona, riscos e impostos em geral — sem dizer se você deve comprar.",
            "bot"
          );
        }
      } else {
        fecharAssistente();
      }
    });
  }

  document.getElementById("assistantClose")?.addEventListener("click", fecharAssistente);

  document.getElementById("assistantForm")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const input = document.getElementById("assistantInput");
    const text = (input.value || "").trim();
    if (!text) return;
    appendAssistenteMensagem(text, "user");
    input.value = "";
    window.setTimeout(() => {
      appendAssistenteMensagem(respostaAssistente(text), "bot");
    }, 280);
  });

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", alternarTema);

  initLandingPlanosEAlertas();

  if (INVESTIA_PAGE === "app") {
    if (!hasAppAccess()) {
      window.location.replace(`index.html${getAuthSession() ? "?precisa=ativo" : ""}`);
      return;
    }
    bootInvestIAApp();
    maybeOpenCheckoutFromQuery();
  } else if (INVESTIA_PAGE === "landing") {
    maybeOpenCheckoutFromQuery();
  }
});
