// Conteúdo do site. Fonte única para a página e para os dados estruturados (JSON-LD),
// assim o que o Google e as IAs leem é exatamente o que a pessoa vê.

export const SITE_URL = "https://lummalabs.com.br";
export const SITE_NAME = "Lumma";
export const ALT_NAME = "Lumma Labs";
export const TAGLINE = "Iluminar é tornar possível ver.";
export const EMAIL = "oi@lummalabs.com.br";
export const INSTAGRAM = "https://www.instagram.com/lummalabs/";
export const CTA_LABEL = "Pedir meu Raio-X";

// Data da última mudança real de conteúdo. Atualize junto com os textos: vai para o sitemap.
export const UPDATED = "2026-12-25";

export const TITLE = "Criação de sites, marca e SEO para pequenos negócios · Lumma";
export const DESCRIPTION =
  "A Lumma cria marca e site para pequenos negócios e cuida de como eles aparecem no Google, no Maps e nas respostas de IA. Atendimento remoto em todo o Brasil.";

export const NAV = [
  { href: "#o-que-resolvemos", label: "O que resolvemos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#por-que", label: "Por que a Lumma" },
  { href: "#faq", label: "Dúvidas" },
] as const;

// ratio = largura / altura do arquivo original. widths = versões que existem em public/fotos.
// As versões e as miniaturas desfocadas saem de scripts/fotos.py.
export const photos = {
  cozinha: { file: "chef-visto-de-cima", widths: [480, 640, 828, 1024], ratio: 2 / 3 },
  clinica: { file: "fisioterapeuta-vista-da-maca", widths: [480, 640, 828, 1024], ratio: 2 / 3 },
  arquiteta: { file: "arquiteta-pela-maquete", widths: [480, 640, 828, 1024, 1280, 1536], ratio: 3 / 2 },
  vitrine: { file: "cliente-olhando-pela-vitrine", widths: [480, 640, 828, 1024, 1280, 1536], ratio: 3 / 2 },
  provas: { file: "designer-entre-provas", widths: [480, 640, 828, 1024, 1280, 1536], ratio: 3 / 2 },
  portao: { file: "barbeiro-abrindo-a-loja", widths: [480, 640, 828, 1024, 1280, 1536], ratio: 3 / 2 },
  lampada: { file: "lojista-acendendo-a-lampada", widths: [480, 640, 828, 1024, 1280, 1536, 1913], ratio: 1913 / 822 },
  espelho: { file: "conversa-no-espelho", widths: [480, 640, 828, 1024], ratio: 2 / 3 },
  interface: { file: "trabalho-interface", widths: [480, 720, 1000], ratio: 1000 / 1129 },
  identidade: { file: "trabalho-identidade", widths: [480, 720, 922], ratio: 922 / 1152 },
  produto: { file: "trabalho-produto", widths: [480, 720, 922], ratio: 922 / 1152 },
} as const;

export type PhotoKey = keyof typeof photos;

// Carrossel do hero: donos de negócio cuidando do que é seu pelo celular ou pelo computador.
// Cada cena tem uma versão deitada (1024, 1366, 1672) e uma em pé para o celular (480, 640, 828, 1024).
export const heroSlides: { file: string; label: string; alt: string; focus: string }[] = [
  { file: "padaria-no-computador", label: "Padaria", focus: "72% 40%", alt: "Padeira de avental enfarinhado conferindo o site da padaria em um notebook sobre o balcão" },
  { file: "barbearia-no-celular", label: "Barbearia", focus: "72% 35%", alt: "Barbeiro sentado na própria cadeira, sorrindo enquanto responde uma mensagem no celular" },
  { file: "floricultura-no-computador", label: "Floricultura", focus: "78% 40%", alt: "Florista com um cravo na mão atualizando a galeria de fotos do site no notebook" },
  { file: "ceramica-no-celular", label: "Ateliê de cerâmica", focus: "70% 35%", alt: "Ceramista fotografando um vaso com o celular para a loja online" },
  { file: "cafe-no-computador", label: "Café", focus: "76% 40%", alt: "Dona de um café sentada na porta, rindo ao telefone com o notebook no colo" },
];

export const audiences: { photo: PhotoKey; label: string; alt: string }[] = [
  {
    photo: "cozinha",
    label: "Restaurantes, cafés e lojas",
    alt: "Chef visto de cima atravessando uma cozinha de piso branco com uma bandeja de ervas e tomates",
  },
  {
    photo: "clinica",
    label: "Clínicas e estúdios",
    alt: "Fisioterapeuta vista da maca, de cabeça para baixo, estendendo as mãos para o paciente",
  },
  {
    photo: "arquiteta",
    label: "Arquitetura, engenharia, advocacia e consultoria",
    alt: "Arquiteta observando por dentro de uma maquete enquanto posiciona uma parede com uma pinça",
  },
];

export const verbs = [
  {
    key: "encontrado",
    title: "Encontrado",
    question: "“Quem faz isso por aqui?”",
    desc: "É a pergunta que seu cliente faz no Google, no Maps e, cada vez mais, para uma IA. A gente cuida do SEO técnico e local e do Perfil da Empresa no Google para o seu nome estar entre as respostas possíveis.",
  },
  {
    key: "entendido",
    title: "Entendido",
    question: "“O que eles fazem, exatamente?”",
    desc: "Quem chega decide em poucos segundos se está no lugar certo. Mensagem clara, identidade visual e texto sem jargão explicam o que você faz, para quem e por que vale a pena.",
  },
  {
    key: "escolhido",
    title: "Escolhido",
    question: "“Dá para confiar?”",
    desc: "Entre dois negócios parecidos, ganha quem passa mais segurança. Um site bem feito, avaliações respondidas e um caminho simples até o contato ajudam o cliente a se decidir por você.",
  },
] as const;

export const stages: {
  id: string;
  title: string;
  lead: string;
  photo: PhotoKey;
  alt: string;
  start?: boolean;
  services: { name: string; desc: string; type: string }[];
  points: string[];
}[] = [
  {
    id: "diagnostico",
    title: "Diagnóstico",
    lead: "Antes de investir, entender. A gente olha o seu negócio de fora, como o seu cliente olha.",
    photo: "vitrine",
    alt: "Homem com as mãos em volta dos olhos olhando para dentro de uma loja pela vitrine",
    start: true,
    services: [
      {
        name: "Raio-X de Presença",
        type: "Diagnóstico de presença online",
        desc: "Uma análise de como seu negócio aparece no Google, no Maps, nas respostas de IA, no site e no Instagram. Você recebe 10 ações em ordem de prioridade.",
      },
    ],
    points: [
      "Documento curto e um vídeo explicando cada ponto",
      "Valor abatido se você fechar um projeto em até 30 dias",
    ],
  },
  {
    id: "projeto",
    title: "Projeto",
    lead: "Escopo, prazo e valor por escrito antes de começar. Um projeto por vez, com atenção total.",
    photo: "provas",
    alt: "Designer vista de cima, deitada no chão do estúdio entre grandes provas impressas com formas geométricas",
    services: [
      {
        name: "Marca Essencial",
        type: "Criação de identidade visual",
        desc: "Para quando a imagem não está à altura do trabalho. Posicionamento e mensagem, logo, cores, tipografia, guia de marca e kit para as redes sociais.",
      },
      {
        name: "Site Essencial",
        type: "Criação de sites",
        desc: "Para quando te procuram e não encontram nada que passe confiança. Site com texto escrito pela Lumma, SEO técnico e local, dados estruturados e Perfil da Empresa no Google configurado.",
      },
      {
        name: "Presença Completa",
        type: "Criação de identidade visual e site",
        desc: "Marca e site pensados juntos, com o primeiro mês de acompanhamento incluso.",
      },
    ],
    points: [
      "Etapas validadas com você, com rodadas de ajuste definidas",
      "Arquivos editáveis e acessos entregues: tudo fica com você",
    ],
  },
  {
    id: "acompanhamento",
    title: "Acompanhamento",
    lead: "Loja boa abre todo dia. Presença online também precisa de quem cuide dela.",
    photo: "portao",
    alt: "Barbeiro de jaleco branco erguendo a porta de aço da barbearia no começo da manhã, visto do chão",
    services: [
      {
        name: "Plano Visível",
        type: "Manutenção de site e SEO local",
        desc: "Todo mês: manutenção do site, Perfil da Empresa no Google ativo, resposta a avaliações e um teste de como você aparece no Google e nas IAs.",
      },
      {
        name: "Plano Presença",
        type: "Gestão de presença online e conteúdo",
        desc: "Tudo do Plano Visível, mais conteúdo para o Instagram, calendário editorial e uma reunião mensal de direção.",
      },
      {
        name: "Bloco de consultoria",
        type: "Consultoria de comunicação",
        desc: "Horas mensais de direção para quem já tem equipe. Você decide o que entra na fila.",
      },
    ],
    points: ["Relatório curto, em português claro"],
  },
];

export const works = [
  {
    photo: "interface",
    label: "Site institucional",
    detail: "Engenharia elétrica",
    alt: "Site institucional criado para uma empresa de engenharia elétrica, exibido em um notebook",
  },
  {
    photo: "identidade",
    label: "Identidade visual",
    detail: "Aplicação em frota",
    alt: "Identidade visual de uma empresa de engenharia aplicada na traseira de uma caminhonete",
  },
  {
    photo: "produto",
    label: "Produto digital",
    detail: "Aplicativo de banco",
    alt: "Tela de abertura de um aplicativo de banco digital, exibida em um celular",
  },
] as const;

export const differentials = [
  {
    label: "Quem conversa é quem faz",
    text: "Seu projeto fica com alguém com mais de 17 anos em design de interfaces, 8 em UX e certificação Nielsen Norman Group.",
  },
  {
    label: "Tudo conectado",
    text: "Marca, site, Google e conteúdo saem da mesma cabeça. Você não precisa coordenar três fornecedores que não conversam entre si.",
  },
  {
    label: "Pronto para as IAs desde o começo",
    text: "Seu site nasce rastreável, com dados estruturados e respostas diretas, fácil de ler para o Google, para as IAs e para as pessoas.",
  },
  {
    label: "Combinado é combinado",
    text: "Escopo, prazo e valor definidos antes de começar. Suas mensagens têm resposta em até 1 dia útil.",
  },
] as const;

type Faq = { q: string; a: string; source?: { label: string; href: string } };

export const faqs: Faq[] = [
  {
    q: "O que a Lumma faz?",
    a: "A Lumma é uma consultoria de presença online para pequenos negócios e profissionais no Brasil. Cria marca e site, configura o Perfil da Empresa no Google, cuida do SEO e, para quem quer continuidade, mantém tudo ativo com planos mensais.",
  },
  {
    q: "Para que tipo de negócio a Lumma trabalha?",
    a: "Para negócios locais, como clínicas, estúdios, restaurantes, lojas e escritórios, e para profissionais e empresas de serviço, como advocacia, engenharia, arquitetura e consultoria. O ponto em comum: já têm clientes e querem parecer, online, tão bons quanto são.",
  },
  {
    q: "O que é o Raio-X de Presença?",
    a: "É o diagnóstico da Lumma. Analisamos como seu negócio aparece no Google, no Maps, nas respostas de IA como ChatGPT e Gemini, no seu site e no Instagram. Você recebe um documento com 10 ações em ordem de prioridade e um vídeo explicando tudo. Se fechar um projeto em até 30 dias, o valor do Raio-X é abatido.",
  },
  {
    q: "Já tenho Instagram. Ainda preciso de um site?",
    a: "Na maioria dos casos, sim. O Instagram ajuda quem já te segue a lembrar de você. O site responde a quem está procurando agora o que você vende, no Google ou em uma IA, e é um espaço seu, que não depende das regras de uma rede social. Os dois funcionam melhor juntos.",
  },
  {
    q: "Qual é a diferença entre SEO, SEO local e AEO?",
    a: "SEO é o trabalho para seu site ser encontrado e entendido pelos buscadores. SEO local é a parte que cuida das buscas por região, com o Perfil da Empresa no Google e o Maps. AEO, também chamado de GEO ou SEO para IA, é o trabalho para aparecer nas respostas de ferramentas como ChatGPT, Gemini e os resumos de IA do Google. Para a busca do Google, a própria empresa diz que otimizar para IA continua sendo SEO.",
    source: {
      label: "Guia do Google sobre IA na busca, em inglês",
      href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
    },
  },
  {
    q: "Meu negócio vai aparecer no ChatGPT?",
    a: "Ninguém pode garantir isso, e a gente não garante. O que dá para fazer é aumentar as chances: site rastreável, perguntas respondidas de forma direta, dados estruturados, Perfil da Empresa no Google completo e informações iguais em todo lugar.",
  },
  {
    q: "Como funciona o valor?",
    a: "Cada projeto tem escopo e valor fechados antes de começar, sem cobrança por hora. Depois da primeira conversa, você recebe uma proposta por escrito e decide com calma.",
  },
  {
    q: "Quanto tempo leva?",
    a: "Depende do projeto. O prazo vem por escrito na proposta, antes de começar, e a gente trabalha um projeto por vez para cumprir o que combinou.",
  },
  {
    q: "Depois do projeto, o que foi criado é meu?",
    a: "Sim. Marca, arquivos editáveis e acessos ficam com você. Você não fica preso à Lumma para continuar.",
  },
  {
    q: "Vocês atendem a minha cidade?",
    a: "Sim. O trabalho é remoto e atende negócios em todo o Brasil, com reuniões por vídeo e o resto por mensagem e vídeo gravado.",
  },
  {
    q: "O que a Lumma não faz?",
    a: "Tráfego pago e gestão de anúncios, resposta diária a comentários e mensagens, fotografia e vídeo presencial, lojas virtuais complexas e sistemas sob medida. Quando for o caso, indicamos parceiros.",
  },
];

export const manifesto = {
  title: "Pequeno não é sinônimo de amador.",
  paragraphs: [
    "Tem muito negócio bom que ninguém vê. A clínica que atende como poucas e não aparece no Google. O escritório que entrega como empresa grande e se apresenta como improviso. O café que todo mundo indica e ninguém encontra no mapa.",
    "A gente acredita que cuidado não depende de tamanho. Marca clara, site honesto e presença bem feita não deveriam ser privilégio de quem tem orçamento de multinacional.",
  ],
  closing: "Seu trabalho já fala por você. A gente só acende a luz.",
} as const;
