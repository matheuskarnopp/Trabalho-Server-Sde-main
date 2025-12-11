module.exports = (req, res) => {
  // Exemplo de dados que você pode passar para a página
  res.render('"index_max"', {
    palmeirense: 'Fulano',
    home: 'Palmeiras',
    away: 'Flamengo',
    homeShort: 'PAL',
    awayShort: 'FLA',
    homeScore: 0,
    awayScore: 3
  })
}

