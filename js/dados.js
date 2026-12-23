/* =====================================================================
   DADOS DO PORTFÓLIO
   Este é o único arquivo que você precisa editar no dia a dia:
   e-mail, projetos, certificados, habilidades e trajetória.
   ===================================================================== */

const CONFIG = {
  // Seu e-mail. Enquanto estiver vazio, o site mostra um espaço reservado.
  email: "paiva.info10@gmail.com",

  // true  = mostra os campos "a preencher" (use enquanto monta o site)
  // false = esconde todos eles (use antes de publicar)
  mostrarPendencias: true
};

/* ---------------------------------------------------------------------
   TRAJETÓRIA (aparece em "Sobre mim", na ordem em que está aqui)
   quando: "2026", "2025 – 2027"... Deixe "" se ainda não souber.
   --------------------------------------------------------------------- */
const TRAJETORIA = [
  {
    titulo: "Curso Técnico em Desenvolvimento de Sistemas",
    texto: "Formação em andamento, em uma escola profissionalizante.",
    quando: "2025-2027"
  },
  {
    titulo: "Monitor do Laboratório de Informática",
    texto: "Monitoria na EEEP Comendador Miguel Gurgel.",
    quando: "Fevereiro a agosto de 2026"
  },
  {
    titulo: "EcoTech",
    texto: "Participação no desenvolvimento do projeto, apresentado no Siará Tech Summit.",
    quando: "2026"
  },
  {
    titulo: "CorrigeAI",
    texto: "Desenvolvimento de um sistema que corrige gabaritos por foto.",
    quando: "Setembro e outubro de 2026"
  },
  {
    titulo: "Revigorar",
    texto: "Desenvolvimento de um sistema para o cuidado de feridas e estomias.",
    quando: "Setembro e outubro de 2026"
  },
  {
    titulo: "Hackathon no Siará Tech Summit 2026",
    texto: "Participação no hackathon promovido pelo Sebrae/CE, em Fortaleza.",
    quando: "Outubro de 2026"
  }
];

/* ---------------------------------------------------------------------
   PROJETOS

   destaque: true  -> card grande      destaque: false -> lista "Outros projetos"

   Cada projeto ganha uma página própria com as "secoes". Uma seção pode ter:
     titulo     obrigatório
     texto      ["parágrafo 1", "parágrafo 2"]
     lista      ["item 1", "item 2"]
     ilustracao "ecotech"                     desenho que está no fim do index.html
     fluxo      [{ nome, texto }]             etapas clicáveis
     colunas    [{ titulo, texto, lista, pendente }]
     imagens    [{ arquivo, legenda }]        arquivo em assets/projetos/...
     links      [{ nome, url }]
     pendente   "o que falta escrever"        some quando mostrarPendencias = false
   --------------------------------------------------------------------- */
const PROJETOS = [
  {
    id: "ecotech",
    nome: "EcoTech",
    destaque: true,
    resumo: "Irrigação inteligente para hortas: sensores medem a umidade do solo, o sistema compara com o que cada planta precisa e avisa ou irriga na hora certa.",
    participacao: "Desenvolvi a primeira versão do sistema, incluindo API em Flask, banco PostgreSQL, catálogo de plantas e interface web. Posteriormente, participei da evolução do projeto junto ao grupo e de sua apresentação no Siará Tech Summit",
    tecnologias: ["Python", "Flask", "PostgreSQL", "React", "TypeScript", "NestJS", "ESP32"],
    status: "Em desenvolvimento",
    github: "https://github.com/msouzadevbr/ecotech-sistema-front",
    capa: "assets/projetos/ecotech/visao-geral.jpg",
    capaAlt: "Tela Visão Geral do painel EcoTech, com umidade do solo, alertas e gráfico, usando dados simulados",
    secoes: [
      {
        titulo: "A ideia",
        texto: [
          "Cada planta precisa de uma quantidade diferente de água, mas em uma horta é comum regar tudo do mesmo jeito e no mesmo horário. Sem medir o solo, falta água para umas e sobra para outras.",
          "O EcoTech parte de uma pergunta simples: e se a própria terra avisasse quando precisa de água? Um sensor mede a umidade do solo, o sistema compara essa leitura com a faixa ideal daquela planta e, a partir disso, avisa a pessoa ou aciona a irrigação."
        ]
      },
      {
        titulo: "Como funciona",
        ilustracao: "ecotech",
        texto: ["Selecione uma etapa para acompanhar o caminho do dado, da planta até a tela."],
        fluxo: [
          { nome: "Sensor", texto: "Uma placa ESP32 ou Arduino lê a umidade do solo e envia o valor bruto para a API, identificada por um token próprio." },
          { nome: "API", texto: "Converte o valor bruto em porcentagem, usando a calibração do sensor, e classifica a planta em normal, atenção ou crítico." },
          { nome: "Banco", texto: "O PostgreSQL guarda plantas, placas, leituras e cada irrigação feita, para que o histórico possa ser consultado depois." },
          { nome: "Decisão", texto: "No modo automático, a irrigação liga quando a umidade chega ao nível crítico e para quando volta à faixa ideal. O comando vai para a placa na resposta da leitura." },
          { nome: "Painel", texto: "Mostra a situação da horta, os alertas e o que fazer, e permite ligar e desligar a irrigação de cada planta." }
        ]
      },
      {
        titulo: "O desenvolvimento",
        texto: ["O EcoTech teve duas fases. A primeira mostrou que a ideia funcionava como sistema. A segunda reconstruiu tudo com outra base, aproveitando o que se aprendeu sobre cada funcionalidade."],
        colunas: [
          {
            titulo: "Primeira versão, julho de 2026",
            lista: [
              "API em Python com Flask e banco PostgreSQL.",
              "Interface em HTML, CSS e JavaScript puro.",
              "Cadastro, login e plantas por usuário.",
              "Catálogo com cerca de 300 plantas do Nordeste e suas faixas de umidade.",
              "Gráficos, estatísticas e relatório em PDF."
            ]
          },
          {
            titulo: "Sistema novo, desde outubro de 2026",
            lista: [
              "Painel em React, TypeScript e Vite.",
              "API em NestJS e Prisma, com um banco modelado do zero.",
              "Login com JWT e identificação própria para cada placa.",
              "Controle de irrigação manual e automático.",
              "Alertas, relatórios e testes automatizados das regras."
            ]
          }
        ]
      },
      {
        titulo: "Um painel para cada pessoa",
        texto: ["Nem todo mundo que cuida de uma horta quer ver gráficos. Por isso o painel tem três níveis, escolhidos no cadastro."],
        lista: [
          "Básico: uma frase sobre a horta, o que fazer agora e um botão de regar em cada planta.",
          "Intermediário: situação das plantas, recomendações, gráfico principal e controle da irrigação.",
          "Avançado: sensores e calibração, consumo de água, relatórios e exportação em CSV."
        ]
      },
      {
        titulo: "Telas",
        texto: ["Capturas do painel avançado rodando com dados simulados. Selecione uma para ampliar."],
        imagens: [
          { arquivo: "assets/projetos/ecotech/monitor.jpg", legenda: "Monitor: umidade e irrigação de uma planta" },
          { arquivo: "assets/projetos/ecotech/sensores.jpg", legenda: "Sensores: estado, leitura e calibração" },
          { arquivo: "assets/projetos/ecotech/relatorios.jpg", legenda: "Relatórios: consumo e economia de água" },
          { arquivo: "assets/projetos/ecotech/login.jpg", legenda: "Entrada do sistema" }
        ]
      },
      {
        titulo: "Decisões que fizeram diferença",
        lista: [
          "Leitura antiga, travada ou de sensor desligado nunca conta como planta saudável, e o modo automático não decide com base nela.",
          "O painel separa comando enviado de irrigação confirmada, para não dizer que a planta está sendo regada sem ter certeza.",
          "Sem a API, o painel roda com dados simulados e avisa isso na tela. Assim dá para desenvolver e demonstrar sem o equipamento."
        ]
      },
      {
        titulo: "Próximos passos",
        texto: ["O projeto continua em desenvolvimento. O que ainda falta:"],
        lista: [
          "Programa da placa acionando a bomba de água.",
          "Previsão do tempo real, hoje simulada.",
          "Ligar a tela de cadastro à API.",
          "Testes em campo, com sensores e cultura reais."
        ]
      },
      {
        titulo: "Quem fez o quê",
        colunas: [
          {
            titulo: "Minha parte",
            texto: ["Fui responsável pelo desenvolvimento da primeira versão do EcoTech, que publiquei no meu GitHub. Nessa etapa, trabalhei na construção da API utilizando Python e Flask, na estruturação do banco de dados PostgreSQL e no desenvolvimento do catálogo e gerenciamento de plantas, além da interface web e da integração entre os componentes do sistema.Também participei da implementação das funcionalidades relacionadas ao cadastro de usuários, gerenciamento de plantas e integração com os sensores, contribuindo para transformar a proposta do projeto em uma aplicação funcional. Posteriormente, participei da evolução do EcoTech junto ao grupo, contribuindo para a continuidade do projeto e acompanhando sua reconstrução com uma arquitetura diferente, utilizando React no Front-End e NestJS no Back-End. A primeira versão serviu como referência para a continuidade das funcionalidades e da proposta original."],
            
          },
          {
            titulo: "O grupo",
            texto: ["Reconstruiu o sistema a partir de outubro de 2026, com o painel em React e a API em NestJS, usando a primeira versão como referência das funcionalidades."]
          }
        ]
      },
      {
        titulo: "O que aprendi",
        texto: ["O EcoTech foi uma experiência importante para minha evolução como desenvolvedor, principalmente por me permitir acompanhar diferentes etapas do desenvolvimento de um sistema, desde sua primeira implementação até sua reconstrução com novas tecnologias. Durante o projeto, desenvolvi conhecimentos práticos em criação de APIs, integração com PostgreSQL, desenvolvimento de interfaces web, gerenciamento de dados e comunicação entre diferentes componentes de uma aplicação. Um dos principais aprendizados foi perceber a importância de uma boa estruturação inicial do sistema, especialmente quando existe a possibilidade de expansão e evolução futura. A experiência de trabalhar com uma primeira versão em Flask e posteriormente acompanhar a reconstrução utilizando NestJS e React também ampliou minha visão sobre arquitetura de software e organização de projetos. Além da parte técnica, o trabalho em grupo me proporcionou experiência com colaboração, divisão de responsabilidades e continuidade de um projeto desenvolvido em diferentes etapas."]
      },
      {
        titulo: "Siará Tech Summit",
        texto: ["O EcoTech também teve a oportunidade de ser apresentado no Siará Tech Summit, permitindo levar o projeto para um ambiente de inovação e tecnologia. Participar dessa experiência foi importante para apresentar a proposta desenvolvida, compartilhar o trabalho realizado e ter contato com um ambiente voltado ao empreendedorismo, inovação e desenvolvimento tecnológico. A participação no evento também representou uma oportunidade de ampliar minha experiência para além da programação, desenvolvendo minha capacidade de apresentar projetos e comunicar soluções tecnológicas."],
      },
      {
        titulo: "Código",
        links: [
          { nome: "Painel web (React e TypeScript)", url: "https://github.com/msouzadevbr/ecotech-sistema-front" },
          { nome: "Sistema completo (painel e API)", url: "https://github.com/devjoaopedr0/ecotech" }
          // Primeira versão: publique este link só depois de tirar as senhas do código.
          // ,{ nome: "Primeira versão (Flask)", url: "https://github.com/paivagpg77/ecotech-projeto" }
        ]
      }
    ]
  },

  {
    id: "revigorar",
    nome: "Revigorar",
    destaque: true,
    resumo: "Sistema para profissionais de saúde que cuidam de feridas e estomias: reúne pacientes, avaliações, fotos e condutas em um só lugar.",
    tecnologias: ["React", "JavaScript", "Node.js", "Express", "TypeScript", "TypeORM", "PostgreSQL"],
    status: "Versão final publicada em outubro de 2026",
    // Ative depois de tirar do repositório as fotos da pasta backend/uploads:
    // "https://github.com/paivagpg77/revigorar-projj"
    github: "",
    capa: "assets/projetos/revigorar/inicio.jpg",
    capaAlt: "Tela inicial do Revigorar, com indicadores e próximos atendimentos, usando dados de demonstração",
    secoes: [
      {
        titulo: "A ideia",
        texto: [
          "Tratar uma ferida leva tempo. A cada atendimento é preciso medir, observar, registrar, decidir a conduta e comparar com o que se viu antes. Quando isso fica espalhado em papéis, fotos no celular e memória, é difícil enxergar se o paciente está melhorando.",
          "O Revigorar organiza esse acompanhamento. O profissional registra cada avaliação no sistema e passa a ter o histórico do paciente em ordem, do primeiro atendimento ao mais recente."
        ]
      },
      {
        titulo: "Como funciona",
        texto: ["Selecione uma etapa para acompanhar o atendimento dentro do sistema."],
        fluxo: [
          { nome: "Cadastro", texto: "O profissional cadastra o paciente, com dados pessoais, responsável e tipo de atendimento: ferida ou estomia." },
          { nome: "Avaliação", texto: "Um formulário em cinco partes registra dados gerais, medidas da ferida, características, escalas clínicas e condutas." },
          { nome: "Fotos", texto: "As imagens ficam ligadas ao paciente e podem ser comparadas entre datas." },
          { nome: "Conduta", texto: "As prescrições aparecem em um quadro, separadas entre ativas e concluídas." },
          { nome: "Evolução", texto: "Uma linha do tempo reúne os registros e mostra o caminho do tratamento." }
        ]
      },
      {
        titulo: "O que o sistema faz",
        lista: [
          "Painel inicial com atendimentos, avaliações do dia e pendências.",
          "Agenda da semana, com situação de cada atendimento.",
          "Avaliação completa pronta para imprimir ou salvar em PDF.",
          "Controle de estoque, com aviso de quantidade baixa.",
          "Orientações e pedidos de foto registrados por paciente.",
          "Relatórios e indicadores."
        ]
      },
      {
        titulo: "Telas",
        texto: ["Capturas do sistema rodando com pacientes fictícios. Selecione uma para ampliar."],
        imagens: [
          { arquivo: "assets/projetos/revigorar/pacientes.jpg", legenda: "Pacientes: busca, filtros e cadastro" },
          { arquivo: "assets/projetos/revigorar/avaliacao.jpg", legenda: "Avaliação: formulário em cinco partes" },
          { arquivo: "assets/projetos/revigorar/prescricoes.jpg", legenda: "Prescrições: ativas e concluídas" },
          { arquivo: "assets/projetos/revigorar/estoque.jpg", legenda: "Estoque: aviso de quantidade baixa" }
        ]
      },
      {
        titulo: "O desenvolvimento",
        texto: ["O sistema foi construído entre setembro e outubro de 2026, em etapas: primeiro a estrutura e o banco, depois a API e as telas, e por fim a ligação entre as duas partes."],
        colunas: [
          {
            titulo: "Back-End",
            lista: [
              "API em Node.js, Express e TypeScript.",
              "PostgreSQL com TypeORM.",
              "Rotas para pacientes, avaliações, agenda, prescrições, estoque e relatórios.",
              "Envio de fotos para o servidor."
            ]
          },
          {
            titulo: "Front-End",
            lista: [
              "Telas em React com Vite.",
              "Componentes e gráficos próprios, sem biblioteca de interface.",
              "Um arquivo de serviço para cada área da API.",
              "Avisos na tela quando algo falha."
            ]
          }
        ]
      },
      {
        titulo: "Cuidado com os dados",
        texto: ["Informação de saúde é sensível. No sistema, isso aparece assim:"],
        lista: [
          "As senhas são guardadas com hash, nunca em texto puro.",
          "O acesso exige login, com token JWT.",
          "Cada profissional vê somente os próprios pacientes.",
          "O sistema começa vazio e não mistura dados de exemplo com dados reais."
        ]
      },
      {
        titulo: "Minha participação",
        texto: ["O Revigorar foi desenvolvido como um projeto pessoal, no qual fui responsável por todo o processo de desenvolvimento da aplicação. Trabalhei na estruturação do projeto, modelagem e integração do banco de dados, implementação da autenticação, desenvolvimento da API e construção das interfaces"]
        
      },
      {
        titulo: "O que aprendi",
        texto: ["O desenvolvimento do Revigorar me proporcionou uma experiência prática no desenvolvimento de aplicações Full Stack. Durante o projeto, aprofundei meus conhecimentos em estruturação de sistemas, integração entre Front-End e Back-End, comunicação com APIs, autenticação de usuários e gerenciamento de dados."]
      },
      {
        titulo: "Resultados",
        texto: ["O principal resultado foi a construção de uma aplicação própria, que além de colocar em prática os conhecimentos adquiridos durante minha formação em Desenvolvimento de Sistemas, também passou por testes e validação realizados por uma profissional da área de Estomaterapia, esposa do coordenador do meu curso técnico"]
        
      }
    ]
  },

  {
    id: "corrigeai",
    nome: "CorrigeAI",
    destaque: true,
    resumo: "Sistema escolar que corrige provas de múltipla escolha a partir da foto do gabarito e devolve a nota na hora.",
    tecnologias: ["Python", "OpenCV", "FastAPI", "Node.js", "TypeScript", "React", "Prisma", "PostgreSQL"],
    status: "Funcional, com testes de leitura",
    github: "https://github.com/paivagpg77/corrigeAI",
    capa: "assets/projetos/corrigeai/correcao.jpg",
    capaAlt: "Tela de correção do CorrigeAI: foto do cartão-resposta ao lado da nota 8,3, com 75 acertos e 15 erros",
    secoes: [
      {
        titulo: "A ideia",
        texto: [
          "Corrigir gabarito é um trabalho repetitivo: conferir questão por questão, turma por turma, e depois passar as notas a limpo. É tempo que o professor poderia usar para ensinar.",
          "No CorrigeAI, basta fotografar a folha de respostas. O sistema encontra as marcações, compara com o gabarito da prova, calcula a nota e guarda o resultado do aluno."
        ]
      },
      {
        titulo: "Como funciona",
        texto: ["Selecione uma etapa para ver o que acontece entre a foto e a nota."],
        fluxo: [
          { nome: "Foto", texto: "O professor escolhe a prova e o aluno e envia a foto da folha, pelo arquivo ou pela câmera." },
          { nome: "Alinhamento", texto: "O serviço em Python localiza os quatro quadrados pretos dos cantos e corrige a inclinação da folha." },
          { nome: "Leitura", texto: "Para cada questão, mede quanto de cada círculo está preenchido e decide qual alternativa foi marcada." },
          { nome: "Correção", texto: "A API compara as respostas com o gabarito, soma os valores e calcula a nota." },
          { nome: "Resultado", texto: "Acertos, erros e nota ficam salvos e entram nos relatórios da turma." }
        ]
      },
      {
        titulo: "O teste da leitura",
        texto: ["O repositório tem folhas de teste com respostas conhecidas. No cartão de 90 questões, a leitura chegou ao resultado esperado nas três situações:"],
        lista: [
          "Cartão digital, sem defeitos: 75 acertos de 75 esperados.",
          "Foto simulada, inclinada e com sombra: 75 de 75.",
          "Cartão com uma questão em branco e outra com duas marcações: 73 de 73, e as duas falhas foram identificadas."
        ],
        imagens: [
          { arquivo: "assets/projetos/corrigeai/cartao-de-teste.jpg", legenda: "Cartão de teste, com inclinação e sombra simuladas" }
        ]
      },
      {
        titulo: "Telas",
        texto: ["Capturas do sistema rodando com escola e alunos fictícios. Selecione uma para ampliar."],
        imagens: [
          { arquivo: "assets/projetos/corrigeai/resultados.jpg", legenda: "Resultados: nota, acertos e erros por aluno" },
          { arquivo: "assets/projetos/corrigeai/inicio.jpg", legenda: "Início: resumo da escola" },
          { arquivo: "assets/projetos/corrigeai/turmas.jpg", legenda: "Turmas: cadastro e professores" }
        ]
      },
      {
        titulo: "O desenvolvimento",
        texto: ["O sistema foi construído entre setembro e outubro de 2026 e é dividido em três partes que conversam entre si."],
        lista: [
          "Telas em React e TypeScript.",
          "API em Node.js, Express e Prisma, com banco PostgreSQL.",
          "Serviço de leitura em Python, com FastAPI e OpenCV, separado da API para poder evoluir sozinho."
        ]
      },
      {
        titulo: "Decisões que fizeram diferença",
        lista: [
          "Questão em branco ou com duas marcações não vira palpite: o sistema informa o que aconteceu.",
          "Se a folha não aparece inteira na foto, ele recusa a leitura e explica como fotografar melhor.",
          "Professor, coordenador e diretor têm permissões diferentes, e cada escola vê somente os próprios dados.",
          "Há três modelos de folha, para provas de até 30, 45 e 90 questões."
        ]
      },
      {
        titulo: "Próximos passos",
        lista: [
          "Revisão manual das questões que não puderam ser lidas.",
          "Testes com fotos reais, tiradas em sala de aula."
        ]
      },
      {
        titulo: "Minha participação",
        texto: ["Fui responsável pelo desenvolvimento técnico da aplicação, trabalhando na construção das interfaces, implementação da API, estruturação do banco de dados e desenvolvimento do serviço responsável pelo processamento e leitura das respostas enviadas por imagem. Também trabalhei na integração entre os diferentes componentes do sistema, buscando construir uma solução capaz de automatizar etapas do processo de correção de avaliações e facilitar o acompanhamento dos resultados."],
      
      },
      {
        titulo: "O que aprendi",
        texto: ["O desenvolvimento do CorrigeAI ampliou minha experiência na construção de sistemas que integram diferentes tecnologias e funcionalidades.Durante o projeto, tive contato com desafios relacionados à comunicação entre Front-End e Back-End, processamento de imagens, organização de dados e estruturação de funcionalidades para diferentes tipos de usuários. Um dos principais aprendizados foi compreender a complexidade de transformar uma necessidade real em uma solução automatizada, considerando não apenas o funcionamento do código, mas também a organização e a experiência de quem utilizará o sistema. O projeto também fortaleceu minha capacidade de pesquisar soluções, resolver problemas técnicos e desenvolver aplicações com uma estrutura mais organizada."]
        
      }
    ]
  }

  /* MODELO PARA UM NOVO PROJETO: copie, cole acima (com vírgula) e preencha.
  ,{
    id: "nome-sem-espacos",
    nome: "Nome do projeto",
    destaque: false,
    resumo: "O que ele faz, em uma frase.",
    participacao: "O que você fez.",
    tecnologias: ["Python", "SQLite"],
    status: "Em desenvolvimento",
    github: "https://github.com/paivagpg77/...",
    capa: "",
    capaAlt: "",
    secoes: [
      { titulo: "Objetivo", texto: ["..."] },
      { titulo: "Funcionalidades", lista: ["...", "..."] },
      { titulo: "Minha contribuição", texto: ["..."] },
      { titulo: "Imagens", imagens: [{ arquivo: "assets/projetos/...", legenda: "..." }] }
    ]
  }
  */
];

/* ---------------------------------------------------------------------
   CERTIFICADOS
   1. Coloque o PDF e/ou a imagem em assets/certificados/
   2. Copie o modelo abaixo para dentro da lista e preencha.
   Filtros e pesquisa se atualizam sozinhos.
   --------------------------------------------------------------------- */
const CATEGORIAS = [
  "Desenvolvimento de Software",
  "Programação",
  "Banco de Dados",
  "Tecnologia e Inovação",
  "Eventos e Competições",
  "Formação Acadêmica",
  "Outros"
];

const CERTIFICADOS = [
  /* MODELO
  {
    nome: "Nome do curso",
    instituicao: "Instituição emissora",
    data: "2026-11",                 // ano-mês (ou só "2026")
    periodo: "",                     // opcional: aparece no lugar da data
    cargaHoraria: "40 horas",        // "" se não houver
    categoria: "Programação",        // uma das CATEGORIAS acima
    imagem: "assets/certificados/nome-do-curso.jpg",  // "" se só tiver PDF
    pdf: "assets/certificados/nome-do-curso.pdf"      // "" se só tiver imagem
  },
  */

  {
    nome: "Hackathon no Siará Tech Summit 2026",
    instituicao: "Sebrae/CE",
    data: "2026-10",
    periodo: "7 a 9 de outubro de 2026",
    cargaHoraria: "",                // o certificado não informa
    categoria: "Eventos e Competições",
    imagem: "assets/certificados/hackathon-siara-tech-summit-2026.jpg",
    pdf: "assets/certificados/hackathon-siara-tech-summit-2026.pdf"
  },

  {
    nome: "Monitor do Laboratório de Informática",
    instituicao: "EEEP Comendador Miguel Gurgel",
    data: "2026-08",
    periodo: "4 de fevereiro a 28 de agosto de 2026",
    cargaHoraria: "",                // o certificado não informa
    categoria: "Formação Acadêmica",
    imagem: "assets/certificados/monitoria-laboratorio-informatica-2026.jpg",
    pdf: "assets/certificados/monitoria-laboratorio-informatica-2026.pdf"
  },

  // Espaços reservados. Apague cada um conforme adicionar os reais.
  { reservado: true, categoria: "Programação" }
];

/* ---------------------------------------------------------------------
   HABILIDADES
   icone: arquivo em assets/images/tecnologias/   ("" mostra só o nome)
   uso:   onde você usou, só se for verdade        ("" não mostra nada)
   --------------------------------------------------------------------- */
const HABILIDADES = [
  {
    categoria: "Linguagens",
    itens: [
      { nome: "Python", icone: "python.svg", uso: "no EcoTech e no CorrigeAI" },
      { nome: "Java", icone: "java.svg", uso: "" },
      { nome: "JavaScript", icone: "javascript.svg", uso: "no EcoTech, no Revigorar e neste site" },
      { nome: "TypeScript", icone: "typescript.svg", uso: "no Revigorar e no CorrigeAI" }
    ]
  },
  {
    categoria: "Back-End",
    itens: [
      { nome: "Flask", icone: "flask.svg", uso: "no EcoTech" },
      { nome: "Django", icone: "django.svg", uso: "" },
      { nome: "Node.js", icone: "nodejs.svg", uso: "no Revigorar e no CorrigeAI" },
      { nome: "NestJS", icone: "nestjs.svg", uso: "" }
    ]
  },
  {
    categoria: "Front-End",
    itens: [
      { nome: "HTML", icone: "html5.svg", uso: "no EcoTech e neste site" },
      { nome: "CSS", icone: "css3.svg", uso: "no EcoTech e neste site" },
      { nome: "React", icone: "react.svg", uso: "no Revigorar e no CorrigeAI" }
    ]
  },
  {
    categoria: "Banco de dados",
    itens: [
      { nome: "PostgreSQL", icone: "postgresql.svg", uso: "nos três projetos" },
      { nome: "SQLite", icone: "sqlite.svg", uso: "" }
    ]
  },
  {
    categoria: "Ferramentas",
    itens: [
      { nome: "Git", icone: "git.svg", uso: "" },
      { nome: "GitHub", icone: "github.svg", uso: "" },
      { nome: "Docker", icone: "docker.svg", uso: "" },
      { nome: "VS Code", icone: "vscode.svg", uso: "" }
    ]
  }
];
