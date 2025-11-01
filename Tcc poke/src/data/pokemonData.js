export const pokemonList = [
  {
    id: 1,
    name: "Charizard",
    number: 6,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/6.png"
  },
  {
    id: 2,
    name: "Pikachu",
    number: 25,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/25.png"
  },
  {
    id: 3,
    name: "Mewtwo",
    number: 150,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/150.png"
  },
  {
    id: 4,
    name: "Dragonite",
    number: 149,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/149.png"
  },
  {
    id: 5,
    name: "Gyarados",
    number: 130,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/130.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/130.png"
  },
  {
    id: 6,
    name: "Umbreon",
    number: 197,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/197.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/197.png"
  },
  {
    id: 7,
    name: "Rayquaza",
    number: 384,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/384.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/384.png"
  },
  {
    id: 8,
    name: "Lucario",
    number: 448,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/448.png"
  },
  {
    id: 9,
    name: "Greninja",
    number: 658,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/658.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/658.png"
  },
  {
    id: 10,
    name: "Gengar",
    number: 94,
    normal: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png",
    shiny: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/94.png"
  }
];

// Gera um colorShift aleatório e bem diferente
const generateRandomColorShift = () => {
  const variations = [
    // Vermelhos
    { r: 120, g: -60, b: -60 },
    { r: 100, g: -50, b: -50 },
    // Azuis
    { r: -60, g: -40, b: 120 },
    { r: -50, g: -30, b: 100 },
    // Verdes
    { r: -60, g: 120, b: -40 },
    { r: -50, g: 100, b: -30 },
    // Roxos/Magentas
    { r: 80, g: -40, b: 100 },
    { r: 100, g: -50, b: 80 },
    // Amarelos
    { r: 100, g: 100, b: -60 },
    { r: 80, g: 80, b: -50 },
    // Laranjas
    { r: 120, g: 40, b: -60 },
    { r: 100, g: 30, b: -50 },
    // Cyans
    { r: -60, g: 100, b: 100 },
    { r: -50, g: 80, b: 80 },
    // Rosas
    { r: 120, g: -20, b: 60 },
    { r: 100, g: -10, b: 50 },
    // Marrons
    { r: 60, g: 20, b: -40 },
    { r: 50, g: 10, b: -30 },
    // Lime
    { r: -30, g: 120, b: -60 },
    { r: -20, g: 100, b: -50 }
  ];
  
  return variations[Math.floor(Math.random() * variations.length)];
};

export const generateQuizOptions = (pokemon) => {
  // Gera 3 colorShifts completamente diferentes
  const usedShifts = [];
  const selectedShifts = [];
  
  while (selectedShifts.length < 3) {
    const shift = generateRandomColorShift();
    const shiftKey = `${shift.r},${shift.g},${shift.b}`;
    
    // Garante que não use o mesmo shift duas vezes
    if (!usedShifts.includes(shiftKey)) {
      usedShifts.push(shiftKey);
      selectedShifts.push(shift);
    }
  }
  
  const options = [
    { id: 0, image: pokemon.normal, colorShift: selectedShifts[0], isShiny: false },
    { id: 1, image: pokemon.normal, colorShift: selectedShifts[1], isShiny: false },
    { id: 2, image: pokemon.normal, colorShift: selectedShifts[2], isShiny: false },
    { id: 3, image: pokemon.shiny, colorShift: null, isShiny: true }
  ];
  
  // Embaralha as opções para o shiny aparecer em posição aleatória
  return options.sort(() => Math.random() - 0.5);
};