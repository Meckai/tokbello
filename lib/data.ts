export const WHATSAPP_URL = "https://wa.me/5591991471818";
export const INSTAGRAM_URL = "https://instagram.com/salao_tokbello";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Travessa+14+de+Março,+1783+-+Nazaré,+Belém+-+PA&output=embed";
export const ADDRESS = "Travessa 14 de Março, 1783 - Nazaré, Belém/PA";

export const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Galeria" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#localizacao", label: "Localização" },
];

export const SOBRE_PARAGRAPHS = [
  "Há mais de 28 anos, o Tok Bello cuida da beleza de Belém. Tudo começou na Travessa 14 de Março, no coração de Nazaré, pelas mãos da Dilene — e até hoje é ela quem dá o tom de carinho e profissionalismo que vira tradição: muita gente que entra como cliente, sai como amigo da casa.",
  "Aqui você encontra um salão completo: Mega Hair, cortes, coloração, progressiva, hidratação capilar, manicure, pedicure, design de sobrancelhas, maquiagem profissional, estética facial, massagem modeladora e muito mais — sempre com instrumentos esterilizados em autoclave antes de cada atendimento. Segurança, higiene e acolhimento fazem parte do cuidado que oferecemos a você.",
  "Agende pelo WhatsApp ou venha nos visitar. Tok Bello — onde cada detalhe faz a diferença.",
];

export const SELOS = [
  { icon: "🔬", label: "Autoclave" },
  { icon: "🏳️‍🌈", label: "Espaço seguro" },
  { icon: "♿", label: "Acessível" },
  { icon: "💳", label: "Cartão aceito" },
];

export type ServiceCard = {
  title: string;
  items: string[];
  image: string;
};

export const SERVICES: ServiceCard[] = [
  {
    title: "Cortes",
    items: ["Cortes femininos", "Cortes masculinos"],
    image: "/images/cabelos/IMG_20231025_154825849.webp",
  },
  {
    title: "Tratamentos",
    items: [
      "Hidratação",
      "Selagem",
      "Botox",
      "Tratamento p/ cabelo cacheado",
    ],
    image: "/images/tratamentos.png",
  },
  {
    title: "Coloração",
    items: ["Colorações", "Mechas", "Cores fantasia", "Escova"],
    image: "/images/cabelos/IMG-20200722-WA0059.webp",
  },
  {
    title: "Mãos & Pés",
    items: ["Pé e mão", "Spa dos pés", "Ofurô dos pés"],
    image: "/images/unhas/IMG_20231222_123808718.webp",
  },
  {
    title: "Estética & Bem-estar",
    items: [
      "Massagem relaxante",
      "Massagem redutora",
      "Drenagem linfática",
      "Limpeza de pele",
      "Depilação",
    ],
    image: "/images/massagem.png",
  },
  {
    title: "Finalização",
    items: ["Mega hair", "Penteados", "Maquiagem"],
    image: "/images/make.jpg",
  },
];

export const CABELOS_PHOTOS = [
  "/images/cabelos/IMG-20200722-WA0059.webp",
  "/images/cabelos/IMG-20201208-WA0059.webp",
  "/images/cabelos/IMG-20201210-WA0038.webp",
  "/images/cabelos/IMG-20210301-WA0048.webp",
  "/images/cabelos/IMG-20210816-WA0123.webp",
  "/images/cabelos/IMG-20220302-WA0046.webp",
  "/images/cabelos/IMG-20220609-WA0052.webp",
  "/images/cabelos/IMG-20220708-WA0021.webp",
  "/images/cabelos/IMG_20220713_124245916.webp",
  "/images/cabelos/IMG_20220722_122536201.webp",
  "/images/cabelos/IMG_20231025_154825849.webp",
];

export const UNHAS_PHOTOS = [
  "/images/unhas/FB_IMG_2401342128789816377.webp",
  "/images/unhas/IMG_20220623_183621561.webp",
  "/images/unhas/IMG_20230225_180643313.webp",
  "/images/unhas/IMG_20230225_180653413.webp",
  "/images/unhas/IMG_20231222_123808718.webp",
];

export type Testimonial = {
  name: string;
  text: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Maria Helena Fonseca Silva",
    text: "Sou cliente da Dilene a mais de 30 anos. Super indico.",
  },
  {
    name: "Valeria Nabor",
    text: "Frequento o Salão Tok Belo há mais de 20 anos, onde sou sempre bem atendida.",
  },
  {
    name: "Celine Santos",
    text: "O Tok Bello entrega muito mais do que um serviço de beleza: entrega autoestima e cuidado. Equipe extremamente profissional, atendimento excelente e resultado impecável.",
  },
  {
    name: "Maria Aparecida Reis",
    text: "Excelente atendimento, equipe eficiente e profissional, bem localizado, preço acessível e tem um capuccino maravilhoso.",
  },
  {
    name: "Max Taine Teixeira Cardoso",
    text: "Relato detalhado citando cabelo, mãos, massagens — O lugar da beleza em Belém.",
  },
  {
    name: "Thabata Rocha",
    text: "O ambiente é limpo, organizado e com uma energia super leve... Recomendo para quem busca qualidade, bom atendimento e um momento de autocuidado de verdade.",
  },
  {
    name: "Laura Carolina Mendes",
    text: "Melhor salão de beleza de Belém. Localização fantástica, preços muito bons e profissionais maravilhosas!!!",
  },
  {
    name: "Fernanda Coelho",
    text: "Preços justos com uma equipe muito bem treinada. Super indico.",
  },
  {
    name: "Guibik Souza",
    text: "Amei fazer as unhas, a manicure superou minhas expectativas, voltarei sempre 👏💅🥰",
  },
  {
    name: "Nicholas Costa",
    text: "Salão nota 1000, profissionais excelentes, atendimento impecável.",
  },
  {
    name: "Izilda Aguiar",
    text: "Todas as vezes que vou lá, fico satisfeita com o resultado. Atendimento de primeira classe.",
  },
];

export const HORARIOS = [
  { dia: "Segunda a Sábado", horario: "08:30 – 19:00" },
  { dia: "Domingo", horario: "Fechado" },
];
