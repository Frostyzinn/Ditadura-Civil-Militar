window.HISTORICAL_DATA = {
  sources: {
    brazilCNV: {
      title: "Comissão Nacional da Verdade — relatório final",
      institution: "Governo Federal do Brasil",
      url: "https://www.gov.br/memoriasreveladas/pt-br/assuntos/comissao-nacional-da-verdade"
    },
    argentinaANM: {
      title: "Archivo Nacional de la Memoria",
      institution: "Argentina",
      url: "https://www.argentina.gob.ar/derechoshumanos/ANM"
    },
    chileJunta: {
      title: "Junta Militar de Gobierno",
      institution: "Memoria Chilena — Biblioteca Nacional de Chile",
      url: "https://www.memoriachilena.gob.cl/602/w3-article-92407.html"
    },
    chile1973: {
      title: "1973 — cronología",
      institution: "Memoria Chilena",
      url: "https://www.memoriachilena.gob.cl/602/w3-propertyvalue-137849.html"
    },
    chileRights: {
      title: "Violación a los derechos humanos",
      institution: "Memoria Chilena",
      url: "https://www.memoriachilena.gob.cl/602/w3-article-92415.html"
    },
    chileAmnesty: {
      title: "Ley de amnistía",
      institution: "Memoria Chilena",
      url: "https://www.memoriachilena.gob.cl/602/w3-article-95548.html"
    },
    chileAylwin: {
      title: "Período presidencial — Patricio Aylwin",
      institution: "Memoria Chilena",
      url: "https://www.memoriachilena.gob.cl/602/w3-article-96771.html"
    },
    chileMovement: {
      title: "El movimiento de derechos humanos en Chile, 1973–1990",
      institution: "Biblioteca Nacional de Chile",
      url: "https://www.memoriachilena.gob.cl/602/w3-article-9114.html"
    },
    unesco: {
      title: "Memory of the World",
      institution: "UNESCO",
      url: "https://www.unesco.org/en/memory-world"
    }
  },

  topics: [
    {
      id:"contexto", title:"Contexto histórico",
      summary:"Regimes autoritários podem surgir em cenários de crise institucional, polarização, conflitos sociais e rupturas da ordem constitucional. O contexto varia de país para país.",
      concepts:["crise política","polarização social","instabilidade econômica","golpe de Estado","ruptura institucional"],
      examples:["Chile: golpe de 11 de setembro de 1973.","Brasil: ruptura institucional em 1964.","Argentina: golpe de 24 de março de 1976."],
      sources:["chile1973","brazilCNV","argentinaANM"],
      questions:[
        ["Por que não existe uma única causa para todos os golpes?","Cada país tinha instituições, conflitos, atores e circunstâncias econômicas e sociais próprios."],
        ["O que significa ruptura institucional?","É a quebra da ordem política e constitucional vigente, como ocorre quando o poder é tomado fora dos mecanismos previstos pelas instituições."]
      ]
    },
    {
      id:"poder", title:"Estrutura de poder",
      summary:"A concentração de autoridade costuma reduzir controles institucionais e alterar o funcionamento do Estado. A composição e o grau de centralização variaram entre os regimes.",
      concepts:["Forças Armadas","junta militar","liderança centralizada","burocracia estatal","apoios civis"],
      examples:["Chile: Junta Militar formada após o golpe de 1973.","Em diferentes países, setores civis também participaram de disputas e apoios políticos."],
      sources:["chileJunta","chile1973"],
      questions:[
        ["O que é uma junta militar?","É um órgão colegiado formado por integrantes das Forças Armadas que assume funções de governo."]
      ]
    },
    {
      id:"controle", title:"Mecanismos de controle",
      summary:"Censura, vigilância, perseguição política, detenções e propaganda podem ser utilizados para limitar oposição e controlar a circulação de informações.",
      concepts:["censura","propaganda","vigilância","perseguição política","prisões","repressão"],
      examples:["Chile: órgãos estatais como DINA e CNI participaram do aparato repressivo.","A censura e o controle de informações afetaram imprensa, cultura e debate público."],
      sources:["chileRights","chileMovement"],
      questions:[
        ["Qual é a diferença entre censura e propaganda?","Censura restringe a circulação de conteúdos; propaganda procura influenciar percepções e comportamentos por meio de mensagens persuasivas."]
      ]
    },
    {
      id:"economia", title:"Economia",
      summary:"Políticas econômicas adotadas por regimes militares variaram muito. É importante distinguir decisões econômicas, resultados macroeconômicos e seus efeitos distributivos.",
      concepts:["industrialização","inflação","dívida pública","política econômica","desigualdade","impactos sociais"],
      examples:["Chile: a ditadura implementou um modelo econômico neoliberal, segundo a Biblioteca Nacional de Chile.","No Brasil, a política econômica mudou em diferentes fases do regime."],
      sources:["chileJunta","brazilCNV"],
      questions:[
        ["Uma política econômica pode ser analisada separadamente da sociedade?","Não completamente. É preciso observar distribuição de renda, emprego, serviços públicos e desigualdade."]
      ]
    },
    {
      id:"sociedade", title:"Sociedade",
      summary:"Autoritarismo afeta educação, imprensa, cultura, movimentos sociais e trajetórias individuais. Também surgem formas diversas de resistência, solidariedade e exílio.",
      concepts:["educação","imprensa","cultura","movimentos sociais","resistência","exílio"],
      examples:["No Chile, organizações de direitos humanos ofereceram apoio jurídico e social a vítimas e familiares.","Exílio e retorno marcaram trajetórias de muitas pessoas em diferentes países."],
      sources:["chileMovement","chileRights"],
      questions:[
        ["Resistência significa apenas confronto armado?","Não. Pode envolver organização comunitária, defesa jurídica, produção cultural, imprensa alternativa, denúncias e preservação da memória."]
      ]
    },
    {
      id:"direitos", title:"Direitos humanos",
      summary:"A documentação histórica registra graves violações em diferentes ditaduras latino-americanas. Memória, verdade, justiça e reparação são dimensões posteriores de enfrentamento desse legado.",
      concepts:["violações","tortura","desaparecimentos forçados","memória","verdade","justiça","reparação"],
      examples:["Chile: fontes da Biblioteca Nacional documentam detenções, tortura, assassinatos, desaparecimentos e exílio.","Processos de verdade e reparação foram desenvolvidos após a redemocratização em diferentes países."],
      sources:["chileRights","brazilCNV","argentinaANM"],
      questions:[
        ["O que significa reparação?","São medidas destinadas a reconhecer e enfrentar danos causados por violações, podendo envolver indenizações, memória e garantias de não repetição."]
      ]
    },
    {
      id:"redemocratizacao", title:"Redemocratização",
      summary:"A saída de regimes militares ocorreu por processos diferentes, envolvendo abertura política, mobilização social, negociações, eleições e reconstrução institucional.",
      concepts:["abertura política","anistia","eleições","Constituição","instituições","transição"],
      examples:["Chile: Patricio Aylwin assumiu em 11 de março de 1990 após vencer a eleição presidencial de 1989.","Cada país teve ritmo e mecanismos próprios."],
      sources:["chileAylwin","chileAmnesty","brazilCNV"],
      questions:[
        ["Redemocratização acontece de uma vez?","Nem sempre. Pode ser um processo gradual, com reformas, eleições, novas constituições e disputas sobre justiça e memória."]
      ]
    },
    {
      id:"casos", title:"Estudos de caso",
      summary:"Comparar países ajuda a perceber padrões regionais sem apagar suas diferenças históricas.",
      concepts:["Brasil","Argentina","Chile","América Latina","comparação histórica"],
      examples:["Brasil — 1964–1985.","Argentina — 1976–1983.","Chile — 1973–1990."],
      sources:["brazilCNV","argentinaANM","chileAylwin"],
      questions:[
        ["Por que comparar regimes?","Para identificar semelhanças e diferenças em contexto, estrutura de poder, repressão, economia, sociedade e transição democrática."]
      ]
    }
  ],

  cases: [
    {
      id:"brasil", country:"Brasil", period:"1964–1985", title:"Brasil",
      summary:"O regime iniciado pela ruptura institucional de 1964 permaneceu no poder até 1985. A Comissão Nacional da Verdade documentou graves violações de direitos humanos relacionadas ao período.",
      events:["1964 — ruptura institucional e início do regime militar.","1979 — Lei da Anistia.","1985 — fim do ciclo de governos militares e transição para governo civil."],
      sources:["brazilCNV"]
    },
    {
      id:"argentina", country:"Argentina", period:"1976–1983", title:"Argentina",
      summary:"O golpe de 24 de março de 1976 iniciou uma ditadura militar que terminou em 1983. O processo posterior incluiu documentação e políticas de memória e direitos humanos.",
      events:["1976 — golpe de Estado em 24 de março.","1983 — retorno a um governo constitucional eleito.","Pós-ditadura — documentação e políticas de memória e direitos humanos."],
      sources:["argentinaANM"]
    },
    {
      id:"chile", country:"Chile", period:"1973–1990", title:"Chile",
      summary:"O golpe de 11 de setembro de 1973 derrubou o governo de Salvador Allende e abriu um regime dirigido inicialmente por uma Junta Militar. A ditadura terminou com a posse de Patricio Aylwin em 1990.",
      events:["11/09/1973 — golpe de Estado e formação da Junta Militar.","1978 — Decreto-Lei nº 2.191, conhecido como Lei de Anistia.","11/03/1990 — Patricio Aylwin assume a presidência."],
      sources:["chileJunta","chileAmnesty","chileAylwin"]
    }
  ],

  timeline: [
    {id:"br64",year:1964,date:"1964",title:"Brasil: ruptura institucional",description:"Início do regime militar após a ruptura institucional de 1964.",country:"Brasil",sources:["brazilCNV"]},
    {id:"cl73",year:1973,date:"11/09/1973",title:"Chile: golpe e Junta Militar",description:"Golpe de Estado e formação de uma Junta Militar de Governo.",country:"Chile",sources:["chileJunta","chile1973"]},
    {id:"ar76",year:1976,date:"24/03/1976",title:"Argentina: golpe de Estado",description:"Golpe de Estado em 24 de março de 1976.",country:"Argentina",sources:["argentinaANM"]},
    {id:"cl78",year:1978,date:"1978",title:"Chile: Lei de Anistia",description:"A Junta Militar promulgou o Decreto-Lei nº 2.191.",country:"Chile",sources:["chileAmnesty"]},
    {id:"br79",year:1979,date:"1979",title:"Brasil: Lei da Anistia",description:"A Lei nº 6.683 foi promulgada em 1979.",country:"Brasil",sources:["brazilCNV"]},
    {id:"ar83",year:1983,date:"1983",title:"Argentina: retorno constitucional",description:"Fim do ciclo da ditadura militar e retorno a um governo constitucional eleito.",country:"Argentina",sources:["argentinaANM"]},
    {id:"br85",year:1985,date:"1985",title:"Brasil: transição para governo civil",description:"Fim do ciclo de governos militares e início da transição para governo civil.",country:"Brasil",sources:["brazilCNV"]},
    {id:"cl90",year:1990,date:"11/03/1990",title:"Chile: posse de Aylwin",description:"Patricio Aylwin assumiu a presidência após vencer a eleição de 1989.",country:"Chile",sources:["chileAylwin"]}
  ],

  glossary: [
    ["Anistia","Medida jurídica que pode extinguir ou impedir a punição de determinados atos, conforme o texto e o contexto de cada lei."],
    ["Autoritarismo","Forma de exercício do poder marcada por concentração de autoridade e redução de mecanismos de controle e participação política."],
    ["Censura","Restrição ou controle da circulação de informações, ideias ou obras."],
    ["Desaparecimento forçado","Privação de liberdade seguida de recusa em reconhecer a detenção ou informar o paradeiro da pessoa."],
    ["Golpe de Estado","Tomada ou alteração abrupta do poder político por meios que rompem a ordem institucional vigente."],
    ["Junta militar","Órgão colegiado formado por integrantes das Forças Armadas que exerce o governo."],
    ["Redemocratização","Processo de transição de um regime autoritário para instituições democráticas."],
    ["Reparação","Conjunto de medidas para reconhecer e enfrentar danos causados por violações de direitos."],
    ["Vigilância","Monitoramento de pessoas, grupos ou informações por instituições ou agentes de poder."]
  ]
};