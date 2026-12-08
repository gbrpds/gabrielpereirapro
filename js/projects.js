/* ═══════════════════════════════════════════════════════════
   PORTFÓLIO · DADOS
   Edite só este arquivo para trocar clientes e projetos.
   A ordem dos clientes aqui é a ordem no site (maior → menor).

   Campos do cliente:
     name      Nome do cliente (obrigatório)
     segment   Segmento / descrição curta
     since     Ano ou período ("2024", "2023 — 2026")
     projects  Lista de projetos

   Campos do projeto:
     title     Título do projeto (obrigatório)
     type      Tipo: "Reels", "YouTube", "Motion", "Design", "Landing page"…
     year      Ano
     thumb     Caminho da capa (ex.: "assets/projects/cliente/capa.webp").
               Proporção ideal 3:4 (ex.: 1200×1600). Sem capa, o card
               usa um degradê laranja.
     video     (opcional) Vídeo que toca no hover: "assets/…/preview.mp4"
     youtube   (opcional) ID do YouTube: abre em um player ao clicar
     link      (opcional) URL externa: abre em nova aba ao clicar
   ═══════════════════════════════════════════════════════════ */

window.PORTFOLIO = [
  {
    name: 'Cliente 01',
    segment: 'Segmento do cliente',
    since: '2025 — 2026',
    projects: [
      { title: 'Projeto em destaque', type: 'Reels', year: '2026' },
      { title: 'Campanha de lançamento', type: 'Motion', year: '2026' },
      { title: 'Série para YouTube', type: 'YouTube', year: '2025' },
      { title: 'Identidade de conteúdo', type: 'Design', year: '2025' },
    ],
  },
  {
    name: 'Cliente 02',
    segment: 'Segmento do cliente',
    since: '2025',
    projects: [
      { title: 'Landing page de vendas', type: 'Landing page', year: '2025' },
      { title: 'Reels de produto', type: 'Reels', year: '2025' },
      { title: 'Thumbnails', type: 'Design', year: '2025' },
    ],
  },
  {
    name: 'Cliente 03',
    segment: 'Segmento do cliente',
    since: '2024',
    projects: [
      { title: 'Vinheta animada', type: 'Motion', year: '2024' },
      { title: 'Cortes para Shorts', type: 'Reels', year: '2024' },
    ],
  },
];
