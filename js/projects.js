/* ═══════════════════════════════════════════════════════════
   PORTFÓLIO · DADOS DOS CLIENTES
   Edite só este arquivo para trocar clientes e materiais.
   A ordem aqui é a ordem no site.

   featured: true  → banner horizontal grande (cases principais)
   sem featured    → card 3:4 na grade "Outros clientes"

   Campos do cliente:
     slug      Identificador na URL: projeto.html?c=slug (sem espaços/acentos)
     name      Nome do cliente
     niche     Nicho / segmento
     category  O que foi feito ("Edição de vídeos & Motion")
     year      Ano ou período ("2025", "2024 a 2026")
     tagline   Frase curta abaixo do nome, na página do case
     about     Texto "Sobre o projeto"
     tools     Ferramentas usadas
     cover     Banner/foto do cliente. Ideal: 2400×1030 (21:9) para os
               destaques; 1200×1600 (3:4) para os demais. Sem imagem,
               aparece um degradê laranja com o nome.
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
     youtube   ID do YouTube (ex.: "dQw4w9WgXcQ"), abre no player
     video     Arquivo .mp4 (toca prévia no hover e abre no player)
     src       Imagem em alta (designs), abre ampliada
   ═══════════════════════════════════════════════════════════ */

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
    cover: '',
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
    cover: '',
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
    slug: 'cliente-01',
    name: 'Cliente 01',
    niche: 'Nicho do cliente',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Frase curta sobre o trabalho com este cliente.',
    about: 'Descreva aqui o que foi feito para este cliente: objetivo, formato e resultado.',
    tools: ['Premiere Pro'],
    cover: '',
    reels: [{ title: 'Reels 01' }, { title: 'Reels 02' }, { title: 'Reels 03' }, { title: 'Reels 04' }],
    videos: [],
    designs: [],
  },
  {
    slug: 'cliente-02',
    name: 'Cliente 02',
    niche: 'Nicho do cliente',
    category: 'Design gráfico',
    year: '2025',
    tagline: 'Frase curta sobre o trabalho com este cliente.',
    about: 'Descreva aqui o que foi feito para este cliente: objetivo, formato e resultado.',
    tools: ['Photoshop', 'Figma'],
    cover: '',
    reels: [],
    videos: [],
    designs: [{ title: 'Arte 01' }, { title: 'Arte 02' }, { title: 'Arte 03' }],
  },
  {
    slug: 'cliente-03',
    name: 'Cliente 03',
    niche: 'Nicho do cliente',
    category: 'Edição de vídeos & Design',
    year: '2024',
    tagline: 'Frase curta sobre o trabalho com este cliente.',
    about: 'Descreva aqui o que foi feito para este cliente: objetivo, formato e resultado.',
    tools: ['Premiere Pro', 'Photoshop'],
    cover: '',
    reels: [{ title: 'Reels 01' }, { title: 'Reels 02' }],
    videos: [{ title: 'Vídeo 01' }],
    designs: [{ title: 'Arte 01' }],
  },
];
