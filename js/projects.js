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
      { title: "Agencia We - Baldy", thumb: 'assets/media/byd/agencia-we-baldy.webp', preview: 'assets/media/byd/agencia-we-baldy-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/agencia-we-baldy.mp4' },
      { title: "Ação Sawari", thumb: 'assets/media/byd/byd-acao-sawari.webp', preview: 'assets/media/byd/byd-acao-sawari-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/byd-acao-sawari.mp4' },
      { title: "Estoque - Habib", thumb: 'assets/media/byd/byd-estoque-habib-ajustado.webp', preview: 'assets/media/byd/byd-estoque-habib-ajustado-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/byd-estoque-habib-ajustado.mp4' },
      { title: "King Habib", thumb: 'assets/media/byd/byd-king-habib-ajustado-1.webp', preview: 'assets/media/byd/byd-king-habib-ajustado-1-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/byd-king-habib-ajustado-1.mp4' },
      { title: "Corte 1 - Canal Foco", thumb: 'assets/media/byd/corte-1-canal-foco-ajustado.webp', preview: 'assets/media/byd/corte-1-canal-foco-ajustado-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/corte-1-canal-foco-ajustado.mp4' },
      { title: "Corte 2 - Canal Foco", thumb: 'assets/media/byd/corte-2-canal-foco-ajustado.webp', preview: 'assets/media/byd/corte-2-canal-foco-ajustado-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/corte-2-canal-foco-ajustado.mp4' },
      { title: "Corte 2 - Esferacast", thumb: 'assets/media/byd/corte-2-esferacast-ajustado-2.webp', preview: 'assets/media/byd/corte-2-esferacast-ajustado-2-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/corte-2-esferacast-ajustado-2.mp4' },
      { title: "Corte 4 - Canal Foco", thumb: 'assets/media/byd/corte-4-canal-foco-ajustado.webp', preview: 'assets/media/byd/corte-4-canal-foco-ajustado-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/corte-4-canal-foco-ajustado.mp4' },
      { title: "Corte 7 - Canal Foco", thumb: 'assets/media/byd/corte-7-canal-foco.webp', preview: 'assets/media/byd/corte-7-canal-foco-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/corte-7-canal-foco.mp4' },
      { title: "Prêmio Caboré", thumb: 'assets/media/byd/premio-cabore.webp', preview: 'assets/media/byd/premio-cabore-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/premio-cabore.mp4' },
      { title: "Sergio Habib - Flash Charging", thumb: 'assets/media/byd/sergio-habib-flash-charging-ajustado-2.webp', preview: 'assets/media/byd/sergio-habib-flash-charging-ajustado-2-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/sergio-habib-flash-charging-ajustado-2.mp4' },
      { title: "Trend 1 ia", thumb: 'assets/media/byd/trend-1-ia.webp', preview: 'assets/media/byd/trend-1-ia-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/trend-1-ia.mp4' },
      { title: "Trend 2 ia", thumb: 'assets/media/byd/trend-2-ia.webp', preview: 'assets/media/byd/trend-2-ia-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/trend-2-ia.mp4' },
      { title: "Vídeo BYD PSG", thumb: 'assets/media/byd/video-byd-psg-legendado.webp', preview: 'assets/media/byd/video-byd-psg-legendado-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/video-byd-psg-legendado.mp4' },
    ],
    videos: [
      { title: "De Volta Para o Futuro", thumb: 'assets/media/byd/byd-de-volta-para-o-futuro-versao-final.webp', preview: 'assets/media/byd/byd-de-volta-para-o-futuro-versao-final-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/byd/byd-de-volta-para-o-futuro-versao-final.mp4' },
    ],
    designs: [],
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
      { title: "Curitiba", thumb: 'assets/media/denza/denza-curitiba.webp', preview: 'assets/media/denza/denza-curitiba-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/denza/denza-curitiba.mp4' },
      { title: "Forbes", thumb: 'assets/media/denza/forbes.webp', preview: 'assets/media/denza/forbes-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/denza/forbes.mp4' },
      { title: "Inauguração Denza", thumb: 'assets/media/denza/inauguracao-denza.webp', preview: 'assets/media/denza/inauguracao-denza-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/denza/inauguracao-denza.mp4' },
      { title: "Sasha", thumb: 'assets/media/denza/sasha-denza.webp', preview: 'assets/media/denza/sasha-denza-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/denza/sasha-denza.mp4' },
      { title: "Vídeo Legendado", thumb: 'assets/media/denza/video-legendado-denza.webp', preview: 'assets/media/denza/video-legendado-denza-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/denza/video-legendado-denza.mp4' },
    ],
    videos: [],
    designs: [],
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
    reels: [
      { title: "Imóvel 2 (Reels Imóvel)", thumb: 'assets/media/celo-brokers/imovel-2-reels-imovel.webp', preview: 'assets/media/celo-brokers/imovel-2-reels-imovel-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/imovel-2-reels-imovel.mp4' },
      { title: "Imóvel 3 (Reels Institucional)", thumb: 'assets/media/celo-brokers/imovel-3-reels-institucional-ajustado-2.webp', preview: 'assets/media/celo-brokers/imovel-3-reels-institucional-ajustado-2-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/imovel-3-reels-institucional-ajustado-2.mp4' },
      { title: "Reels Imobiliária", thumb: 'assets/media/celo-brokers/reels-imobiliaria.webp', preview: 'assets/media/celo-brokers/reels-imobiliaria-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/reels-imobiliaria.mp4' },
      { title: "Vídeo 1 (Dinâmico Reels)", thumb: 'assets/media/celo-brokers/video-1-dinamico-reels.webp', preview: 'assets/media/celo-brokers/video-1-dinamico-reels-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/video-1-dinamico-reels.mp4' },
      { title: "Vídeo Velocidades", thumb: 'assets/media/celo-brokers/video-velocidades.webp', preview: 'assets/media/celo-brokers/video-velocidades-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/video-velocidades.mp4' },
    ],
    videos: [
      { title: "Imóvel 2 (Apresentação PDF)", thumb: 'assets/media/celo-brokers/imovel-2-apresentacao-pdf.webp', preview: 'assets/media/celo-brokers/imovel-2-apresentacao-pdf-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/imovel-2-apresentacao-pdf.mp4' },
      { title: "Imóvel 3 (Apresentação)", thumb: 'assets/media/celo-brokers/imovel-3-apresentacao-ajustado-2.webp', preview: 'assets/media/celo-brokers/imovel-3-apresentacao-ajustado-2-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/celo-brokers/imovel-3-apresentacao-ajustado-2.mp4' },
    ],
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
    reels: [
      { title: "Bilocale", thumb: 'assets/media/vida-italiana/bilocale.webp', preview: 'assets/media/vida-italiana/bilocale-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/bilocale.mp4' },
      { title: "Casa Nova", thumb: 'assets/media/vida-italiana/casa-nova.webp', preview: 'assets/media/vida-italiana/casa-nova-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/casa-nova.mp4' },
      { title: "Cidade Certa", thumb: 'assets/media/vida-italiana/cidade-certa.webp', preview: 'assets/media/vida-italiana/cidade-certa-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/cidade-certa.mp4' },
      { title: "Concurso Público", thumb: 'assets/media/vida-italiana/concurso-publico.webp', preview: 'assets/media/vida-italiana/concurso-publico-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/concurso-publico.mp4' },
      { title: "Contraste", thumb: 'assets/media/vida-italiana/contraste-v3.webp', preview: 'assets/media/vida-italiana/contraste-v3-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/contraste-v3.mp4' },
      { title: "Custo de Vida Real", thumb: 'assets/media/vida-italiana/custo-de-vida-real.webp', preview: 'assets/media/vida-italiana/custo-de-vida-real-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/custo-de-vida-real.mp4' },
      { title: "Emprego", thumb: 'assets/media/vida-italiana/emprego.webp', preview: 'assets/media/vida-italiana/emprego-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/emprego.mp4' },
      { title: "Hora Certa de Imigrar", thumb: 'assets/media/vida-italiana/hora-certa-de-imigrar.webp', preview: 'assets/media/vida-italiana/hora-certa-de-imigrar-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/hora-certa-de-imigrar.mp4' },
      { title: "Imobiliária", thumb: 'assets/media/vida-italiana/imobiliaria-ajustado.webp', preview: 'assets/media/vida-italiana/imobiliaria-ajustado-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/imobiliaria-ajustado.mp4' },
      { title: "Inverno", thumb: 'assets/media/vida-italiana/inverno.webp', preview: 'assets/media/vida-italiana/inverno-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/inverno.mp4' },
      { title: "Investimento em Euro", thumb: 'assets/media/vida-italiana/investimento-em-euro.webp', preview: 'assets/media/vida-italiana/investimento-em-euro-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/investimento-em-euro.mp4' },
      { title: "Mentoria", thumb: 'assets/media/vida-italiana/mentoria.webp', preview: 'assets/media/vida-italiana/mentoria-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/mentoria.mp4' },
      { title: "Mutuo", thumb: 'assets/media/vida-italiana/mutuo-instagram.webp', preview: 'assets/media/vida-italiana/mutuo-instagram-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/mutuo-instagram.mp4' },
      { title: "Médicos", thumb: 'assets/media/vida-italiana/medicos.webp', preview: 'assets/media/vida-italiana/medicos-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/medicos.mp4' },
      { title: "O Segredo de Monza", thumb: 'assets/media/vida-italiana/o-segredo-de-monza.webp', preview: 'assets/media/vida-italiana/o-segredo-de-monza-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/vida-italiana/o-segredo-de-monza.mp4' },
    ],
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
    reels: [
      { title: "Vídeo 01", thumb: 'assets/media/dr-felipe-massignant/1.webp', preview: 'assets/media/dr-felipe-massignant/1-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-felipe-massignant/1.mp4' },
      { title: "Vídeo 02", thumb: 'assets/media/dr-felipe-massignant/2.webp', preview: 'assets/media/dr-felipe-massignant/2-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-felipe-massignant/2.mp4' },
      { title: "Vídeo 03", thumb: 'assets/media/dr-felipe-massignant/3.webp', preview: 'assets/media/dr-felipe-massignant/3-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-felipe-massignant/3.mp4' },
      { title: "Vídeo 04", thumb: 'assets/media/dr-felipe-massignant/4.webp', preview: 'assets/media/dr-felipe-massignant/4-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-felipe-massignant/4.mp4' },
      { title: "Vídeo 05", thumb: 'assets/media/dr-felipe-massignant/5.webp', preview: 'assets/media/dr-felipe-massignant/5-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-felipe-massignant/5.mp4' },
      { title: "Vídeo 06", thumb: 'assets/media/dr-felipe-massignant/6.webp', preview: 'assets/media/dr-felipe-massignant/6-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-felipe-massignant/6.mp4' },
    ],
    videos: [],
    designs: [],
  },
  {
    slug: 'dr-mauro-deos',
    name: 'Dr. Mauro Deos',
    niche: 'Cirurgião Plástico · Abdominoplastia',
    category: 'Edição de vídeos',
    year: '2025',
    tagline: 'Vídeos que explicam a abdominoplastia com clareza e transmitem confiança.',
    about: 'Edição de vídeos para as redes do Dr. Mauro, apresentando a especialidade em abdominoplastia com linguagem acessível, resultados e autoridade médica.',
    tools: ['Premiere Pro'],
    cover: 'assets/img/clientes/dr-mauro-deos.webp',
    reels: [
      { title: "Vídeo 12", thumb: 'assets/media/dr-mauro-deos/video-12.webp', preview: 'assets/media/dr-mauro-deos/video-12-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-mauro-deus/video-12.mp4' },
      { title: "Vídeo 3", thumb: 'assets/media/dr-mauro-deos/video-3.webp', preview: 'assets/media/dr-mauro-deos/video-3-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-mauro-deus/video-3.mp4' },
      { title: "Vídeo 6", thumb: 'assets/media/dr-mauro-deos/video-6.webp', preview: 'assets/media/dr-mauro-deos/video-6-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-mauro-deus/video-6.mp4' },
      { title: "Vídeo 9", thumb: 'assets/media/dr-mauro-deos/video-9.webp', preview: 'assets/media/dr-mauro-deos/video-9-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/dr-mauro-deus/video-9.mp4' },
    ],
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
    reels: [
      { title: "Vídeo 01", thumb: 'assets/media/saberes-a-mesa/1.webp', preview: 'assets/media/saberes-a-mesa/1-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/saberes-a-mesa/1.mp4' },
      { title: "Vídeo 02", thumb: 'assets/media/saberes-a-mesa/2.webp', preview: 'assets/media/saberes-a-mesa/2-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/saberes-a-mesa/2.mp4' },
      { title: "Vídeo 03", thumb: 'assets/media/saberes-a-mesa/3.webp', preview: 'assets/media/saberes-a-mesa/3-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/saberes-a-mesa/3.mp4' },
      { title: "Vídeo 04", thumb: 'assets/media/saberes-a-mesa/4.webp', preview: 'assets/media/saberes-a-mesa/4-preview.mp4', video: 'https://f3gzxpxkha1lzepc.public.blob.vercel-storage.com/videos-web/saberes-a-mesa/4.mp4' },
    ],
    videos: [],
    designs: [],
  },
];
