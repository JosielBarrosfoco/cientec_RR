/** Conteúdo institucional publicado no site. Altere aqui, com aprovação do CIENTEC-RR. */

export const contact = {
  phoneLabel: '+55 (95) 99159-7963',
  phoneHref: 'tel:+5595991597963',
  whatsappHref: `https://wa.me/5595991597963?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre o CIENTEC-RR.')}`,
  email: 'cientecrr@gmail.com',
  instagramHref: 'https://www.instagram.com/cientecroraima/',
  mapQuery: 'Av. Brigadeiro Eduardo Gomes, 74, Bairro dos Estados, Boa Vista - RR, 69305-455',
};

export const navigation = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Áreas de atuação', href: '#areas' },
  { name: 'Resultados', href: '#resultados' },
  { name: 'Premiações', href: '#premiacoes' },
  { name: 'Diretoria', href: '#diretoria' },
  { name: 'Como participar', href: '#participar' },
];

export const categories = ['Todos', 'Eventos 2025', 'Eventos 2026', 'Assistência Rural', 'Capacitação', 'Ação Social'] as const;
export type Category = (typeof categories)[number];

export type PortfolioRecord = {
  image: string;
  width: number;
  height: number;
  title: string;
  category: Exclude<Category, 'Todos'>;
  description: string;
  alt: string;
};

export const photo = (name: string) => `/images/portfolio-2026/${name}.jpg`;

/** Os primeiros registros aparecem antes de "Ver todos". */
export const records: PortfolioRecord[] = [
  { image: 'ater-visita-tecnica', width: 512, height: 285, title: 'Visita técnica em campo', category: 'Assistência Rural', description: 'Atendimento e orientação a produtores rurais', alt: 'Dois técnicos conversam com um produtor rural diante de uma lavoura em Roraima' },
  { image: 'capacitacao-dinamica-grupo', width: 459, height: 719, title: 'Dinâmica de capacitação', category: 'Capacitação', description: 'Aprendizagem em grupo e troca de experiências', alt: 'Turma reunida em sala de aula mostra cartazes com notas adesivas coloridas' },
  { image: 'evento-nasa-space-apps-2025', width: 446, height: 557, title: 'NASA Space Apps Challenge — Boa Vista', category: 'Eventos 2025', description: 'Participação na maratona global de inovação', alt: 'Três participantes sentados diante do painel do NASA Space Apps em Boa Vista' },
  { image: 'evento-painel-cientec-2026', width: 640, height: 480, title: 'Painel institucional do CIENTEC-RR', category: 'Eventos 2026', description: 'Compartilhamento de experiências e propostas', alt: 'Cinco painelistas sentados em debate, com a marca do CIENTEC no telão' },
  { image: 'acao-social-comunidade', width: 640, height: 480, title: 'Mobilização comunitária', category: 'Ação Social', description: 'Registro de ação social com participantes', alt: 'Crianças e adultos posam juntos com presentes em uma ação social' },
  { image: 'evento-biotecnologia-2025', width: 692, height: 519, title: 'Painel temático e troca de conhecimento', category: 'Eventos 2025', description: 'Diálogo sobre bioeconomia e tecnologia', alt: 'Público acompanha o painel temático Bioeconomia em Ação em um auditório' },
  { image: 'evento-congresso-inovacao-2025', width: 408, height: 441, title: 'Congresso de Inovação e Tecnologia', category: 'Eventos 2025', description: 'Programação e mobilização do ecossistema de inovação', alt: 'Cartaz do I Congresso Internacional de Inovação, Empreendedorismo e Tecnologia, 5 e 6 de agosto de 2025' },
  { image: 'evento-minerarr-2026', width: 640, height: 480, title: 'Seminário MINERARR', category: 'Eventos 2026', description: 'Registro de participação em programação técnica', alt: 'Duas participantes ao lado do banner do Seminário MINERARR' },
  { image: 'evento-interacao-2026', width: 768, height: 576, title: 'Dinâmica de trabalho em 2026', category: 'Eventos 2026', description: 'Articulação e atividades com participantes', alt: 'Equipe sentada junto a uma mesa com amostras de minerais identificadas' },
  { image: 'ater-producao-rural', width: 494, height: 640, title: 'Produção e desenvolvimento territorial', category: 'Assistência Rural', description: 'Vivência em atividades agrícolas em Roraima', alt: 'Duas pessoas em um bananal, ao lado de um grande cacho de bananas verdes' },
  { image: 'ater-encontro-produtores', width: 512, height: 382, title: 'Acompanhamento da produção rural', category: 'Assistência Rural', description: 'Interação com produtores e comunidades', alt: 'Quatro homens conversam sob uma tenda montada ao lado da plantação' },
  { image: 'capacitacao-certificacao', width: 434, height: 512, title: 'Formação e certificação', category: 'Capacitação', description: 'Registro de atividade formativa', alt: 'Três pessoas exibem um documento diante de painel com as marcas CIENTEC e UNAMA' },
  { image: 'capacitacao-atividade-pratica', width: 469, height: 324, title: 'Aprendizado prático', category: 'Capacitação', description: 'Atividades aplicadas em tecnologia e gestão', alt: 'Estudantes trabalham juntos em um notebook, com notas adesivas na parede' },
  { image: 'acao-social-publico', width: 576, height: 432, title: 'Encontro com a comunidade', category: 'Ação Social', description: 'Participação e diálogo social', alt: 'Público sentado em auditório assiste a um grupo de jovens de quimono' },
];

export const directors = [
  { name: 'André Araújo', role: 'Presidente', image: 'diretoria-andre-araujo', width: 215, height: 269, bio: 'Presidência e coordenação institucional do CIENTEC-RR.', linkedin: 'https://www.linkedin.com/in/andr%C3%A9-mateus-ara%C3%BAjo-32294a192/' },
  { name: 'Glória Almeida', role: 'Diretora Jurídica', image: 'diretoria-gloria-almeida', width: 216, height: 241, bio: 'Direção jurídica e apoio à governança institucional.', linkedin: 'https://www.linkedin.com/in/gloria-dos-s-almeida-barbosa-67b10a1b0/?originalSubdomain=br' },
  { name: 'Luci Campelo', role: 'Diretora Administrativo-Financeira', image: 'diretoria-luci-campelo', width: 218, height: 243, bio: 'Gestão administrativa e financeira da instituição.', linkedin: 'https://www.linkedin.com/in/luci-campelo-38194269/' },
  { name: 'Tyara Level', role: 'Diretora de Inovação e Tecnologia', image: 'diretoria-tyara-level', width: 354, height: 482, bio: 'Coordenação das frentes de inovação e tecnologia.' },
  { name: 'Kátia Lopes', role: 'Diretora de Desenvolvimento, Projetos e Relações Institucionais', image: 'diretoria-katia-lopes', width: 269, height: 360, bio: 'Desenvolvimento de projetos e articulação institucional.' },
];

/**
 * Logotipos oficiais: não recolorir, cortar ou redesenhar; usar fundo branco.
 * Origem: manual da marca ABDI (2024), pacote de logomarcas do MDIC e portal do Sebrae.
 * A ABDI fica à esquerda da marca do Governo do Brasil, como pede o manual dela.
 */
export const partners = [
  { name: 'ABDI — Agência Brasileira de Desenvolvimento Industrial', image: '/images/parceiros/abdi.svg', width: 172, height: 88 },
  { name: 'Ministério do Desenvolvimento, Indústria, Comércio e Serviços — Governo do Brasil', image: '/images/parceiros/mdic-governo-do-brasil.png', width: 323, height: 64 },
  { name: 'Sebrae', image: '/images/parceiros/sebrae.svg', width: 156, height: 83 },
];

/** Notícias publicadas por terceiros. Use o título original e confira o link antes de incluir. */
export const news = [
  {
    source: 'Folha BV',
    image: { src: '/images/noticias/premio-comercial-360-folha-bv.jpg', width: 960, height: 851, alt: 'Luci Campelo e Josiel Barros com o troféu e a bandeira do CIENTEC no evento Indústria 5.0, em Brasília' },
    credit: 'Foto: arquivo pessoal',
    date: '2026-12-11',
    dateLabel: '11 de dezembro de 2026',
    title: 'Projeto de Roraima está entre oito iniciativas nacionais selecionadas para impulsionar pequenos negócios',
    href: 'https://www.folhabv.com.br/inovacao-e-tech/projeto-de-roraima-esta-entre-oito-iniciativas-nacionais-selecionadas-para-impulsionar-pequenos-negocios/',
  },
  {
    source: 'MDIC',
    image: { src: '/images/noticias/premiacao-ecommerce-br-mdic.jpg', width: 900, height: 600, alt: 'Duas participantes conversam com o público ao lado da mesa com os troféus do E-commerce.BR' },
    credit: 'Foto: ABDI, via MDIC',
    license: { label: 'CC BY-ND 3.0', href: 'https://creativecommons.org/licenses/by-nd/3.0/deed.pt-br' },
    date: '2026-12-09',
    dateLabel: '9 de dezembro de 2026',
    title: 'MDIC premia projetos para expansão regional do comércio eletrônico, com atendimento a 1,7 mil pequenos negócios',
    href: 'https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/dezembro/mdic-premia-projetos-para-expansao-regional-do-comercio-eletronico-com-atendimento-a-1-7-mil-pequenos-negocios',
  },
  {
    source: 'ABDI',
    image: { src: '/images/noticias/premiados-ecommerce-br-abdi.jpg', width: 900, height: 600, alt: 'Grupo de premiados do E-commerce.BR posa com os troféus diante do telão do evento Indústria 5.0' },
    credit: 'Foto: ABDI',
    date: '2026-12-08',
    dateLabel: '8 de dezembro de 2026',
    title: 'ABDI e MDIC premiam soluções que impulsionam o comércio eletrônico de pequenos negócios',
    href: 'https://www.abdi.com.br/abdi-e-mdic-premiam-solucoes-que-impulsionam-o-comercio-eletronico-de-pequenos-negocios/',
  },
];
