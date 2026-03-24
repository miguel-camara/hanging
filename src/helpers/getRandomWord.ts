const words = [
  'AGUACATE', 'MANGA', 'DISFRAZ', 'PALABRA', 'INDICIO', 'CABALLERO', 'BASE', 'ENOJADO', 'CUCHILLO', 'EMBUDO', 'AFLOJAR', 'VENADO', 'MUERDAGO'
];

export const getRandomWord = (): string => {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}


