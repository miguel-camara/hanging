const words = [
  'AGUACATE', 'MANGA', 'DISFRAZ', 'PALABRA', 'INDICIO', 'CABALLERO', 'BASE', 'ENOJADO', 'CUCHILLO', 'EMBUDO', 'AFLOJAR', 'VENADO', 'MUÉRDAGO'
];

export const getRandomWord = (): string => {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}


