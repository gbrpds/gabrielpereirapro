/* ═══════════════════════════════════════════════════════════
   PORTFÓLIO · DADOS DOS CLIENTES
   Edite só este arquivo para trocar clientes e materiais.
   A ordem aqui é a ordem no site.

   featured: true  → banner horizontal grande (cases principais)
   sem featured    → card 3:4 na grade abaixo dos destaques

   Campos do cliente:
     slug      Identificador na URL: projeto.html?c=slug (sem espaços/acentos)
     name      Nome do cliente
     niche     Nicho / segmento
     category  O que foi feito ("Edição de vídeos & Motion")
     year      Ano ou período ("2025", "2024 a 2026")
     tagline   Frase curta abaixo do nome, na página do case
     about     Texto "Sobre o projeto"
     tools     Ferramentas usadas
     cover     Banner/foto do cliente. Ideal: 2520×1080 (21:9) para os
               destaques; 1200×1600 (3:4) para os demais. Sem imagem,
               aparece um degradê laranja com o nome.
               Dica: salve também uma versão menor com "-sm" no nome
               (ex.: byd-sm.webp) para o site carregar rápido no celular.
     coverCard (opcional) Imagem 3:4 só para o card, se for diferente
     logo      (opcional) Logo em PNG/SVG claro, aparece sobre o banner
     hero      (opcional) Imagem do topo da página do case (senão usa cover)

   Materiais (cada lista vira uma seção na página do case; lista vazia some):
     reels     Vídeos verticais 9:16
     videos    Vídeos horizontais 16:9
     designs   Artes / imagens (4:5)

   Cada material:
     title     Título
     thumb     Capa (imagem)
     youtube   Link do YouTube (cole o link inteiro, ex.: "https://youtu.be/abc123"),
               abre no player do site. A capa vem do próprio YouTube.
     video     Arquivo .mp4 (abre no player)
     preview   (opcional) Trecho curto e mudo que toca no hover
     src       Imagem em alta (designs), abre ampliada
   ═══════════════════════════════════════════════════════════ */

/* Pasta de materiais no Vercel Blob (termina com /). Use blobUrl('arquivo')
   para vídeos e imagens que estiverem lá.
   Os banners dos clientes ficam em assets/img/clientes (WebP leve). */
const BLOB_BASE = 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/';
function blobUrl(path) { return BLOB_BASE ? BLOB_BASE + path.split('/').map(encodeURIComponent).join('/') : ''; }

window.CLIENTS = [
  {
    slug: 'byd',
    name: 'BYD',
    niche: 'Automotivo · Marca de Carros',
    category: 'Edição de vídeos & Motion',
    year: '2025',
    featured: true,
    tagline: 'Conteúdo em vídeo para lançamentos, eventos e redes sociais da marca.',
    about: 'Edição de vídeos para as redes sociais e ações da marca, com foco em ritmo, clareza de produto e uma identidade visual consistente em cada entrega.',
    tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    cover: 'assets/img/clientes/byd.webp',
    logo: '',
    reels: [
      { title: 'Lançamento' },
      { title: 'Test drive' },
      { title: 'Bastidores do evento' },
      { title: 'Detalhes do modelo' },
    ],
    videos: [
      { title: 'Filme do evento' },
      { title: 'Apresentação do modelo' },
    ],
    designs: [
      { title: 'Peça para redes' },
      { title: 'Carrossel' },
      { title: 'Thumbnail' },
    ],
  },
  {
    slug: 'denza',
    name: 'Denza',
    niche: 'Automotivo · Marca de Carros',
    category: 'Edição de vídeos & Design gráfico',
    year: '2025',
    featured: true,
    tagline: 'Vídeos e peças com acabamento premium para uma marca de luxo.',
    about: 'Produção de vídeos e materiais gráficos para as redes da marca, traduzindo o posicionamento premium em cortes elegantes, tipografia e cor.',
    tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    cover: 'assets/img/clientes/denza.webp',
    logo: '',
    reels: [
      { title: 'Apresentação' },
      { title: 'Interior' },
      { title: 'Experiência' },
      { title: 'Detalhes' },
    ],
    videos: [
      { title: 'Filme da marca' },
    ],
    designs: [
      { title: 'Peça para redes' },
      { title: 'Campanha' },
      { title: 'Story' },
    ],
  },
  {
    slug: 'celo-brokers',
    name: 'Celo Brokers',
    niche: 'Mercado Imobiliário de Luxo & Alto Padrão',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Vídeos que apresentam imóveis de alto padrão com a sofisticação que o público exige.',
    about: 'Edição de vídeos para apresentar empreendimentos e imóveis de luxo, com ritmo elegante, tratamento de cor e foco em gerar desejo e contato.',
    tools: ['Premiere Pro', 'After Effects'],
    cover: 'assets/img/clientes/celo-brokers.webp',
    reels: [{ title: 'Reels 01' }, { title: 'Reels 02' }, { title: 'Reels 03' }, { title: 'Reels 04' }],
    videos: [],
    designs: [],
  },
  {
    slug: 'vida-italiana',
    name: 'Vida Italiana na Prática',
    niche: 'Mentoria de Imigração para Itália',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Conteúdo que aproxima quem sonha em morar na Itália de uma mentoria de confiança.',
    about: 'Edição de vídeos para as redes da mentoria, transformando informação sobre imigração em conteúdo claro, dinâmico e que gera autoridade.',
    tools: ['Premiere Pro'],
    cover: 'assets/img/clientes/vida-italiana.webp',
    reels: [{ title: 'Reels 01' }, { title: 'Reels 02' }, { title: 'Reels 03' }],
    videos: [],
    designs: [],
  },
  {
    slug: 'dr-felipe-massignant',
    name: 'Dr. Felipe Massignant',
    niche: 'Médico Cirurgião Plástico',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Vídeos que transmitem segurança, técnica e proximidade com o paciente.',
    about: 'Edição de vídeos para as redes do Dr. Felipe, com linguagem clara e acolhedora para apresentar procedimentos e fortalecer a autoridade médica.',
    tools: ['Premiere Pro'],
    cover: 'assets/img/clientes/dr-felipe-massignant.webp',
    reels: [{ title: 'Reels 01' }, { title: 'Reels 02' }, { title: 'Reels 03' }],
    videos: [],
    designs: [],
  },
  {
    slug: 'dr-mauro-deus',
    name: 'Dr. Mauro Deus',
    niche: 'Cirurgião Plástico · Abdominoplastia',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Vídeos que explicam a abdominoplastia com clareza e transmitem confiança.',
    about: 'Edição de vídeos para as redes do Dr. Mauro, apresentando a especialidade em abdominoplastia com linguagem acessível, resultados e autoridade médica.',
    tools: ['Premiere Pro'],
    cover: 'assets/img/clientes/dr-mauro-deus.webp',
    reels: [],
    videos: [],
    designs: [],
  },
  {
    slug: 'saberes-a-mesa',
    name: 'Saberes à Mesa',
    niche: 'Ação social · Cursos de quitandas, charcutaria e doces',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Um projeto social que ensina ofícios da cozinha e gera renda para a comunidade.',
    about: 'Edição de vídeos para o projeto social Saberes à Mesa, que oferece cursos de quitandas, charcutaria e doces, registrando as aulas, as histórias e o impacto na comunidade.',
    tools: ['Premiere Pro'],
    cover: 'assets/img/clientes/saberes-a-mesa.webp',
    reels: [],
    videos: [],
    designs: [],
  },
];
