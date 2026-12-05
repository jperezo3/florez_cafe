// ============================================================
//  AQUÍ SE EDITA LA CARTA: nombres, precios, descripciones.
//  No hace falta tocar nada más.
// ============================================================

// Colores disponibles para los cócteles (definidos en app/globals.css):
// zafiro, esmeralda, vodka, sunset, sunrise, cafe

export const cocteles = [
  { name: "Zafira", color: "zafiro", price: "15k", tag: "Ron o gin", description: "Tequila, Curaçao azul, lychee y limón, con burbuja de Sprite. Fresco y floral." },
  { name: "Esmeralda", color: "esmeralda", price: "15k", tag: "Ron", description: "Ron con licor de menta, curaçao azul y limón. Turquesa, dulce y fresco." },
  { name: "Vodka Lagoon", color: "vodka", price: "15k", tag: "Vodka", description: "Vodka, curaçao azul y limón con Sprite. Azul intenso y muy refrescante." },
  { name: "Sunset", color: "sunset", price: "15k", tag: "Ron", description: "Ron, triple sec y jugo de naranja con un fondo de granadina." },
  { name: "Tequila Sunrise", color: "sunrise", price: "15k", tag: "Tequila", description: "Tequila, jugo de naranja y granadina que se hunde en degradé." },
  { name: "Cocktail de café", color: "cafe", price: "15k", tag: "Café", description: "Cóctel a base de café." },
];

// Las fotos van en la carpeta public/img. Si un producto no tiene foto, omite "image".
export const pasteleria = [
  { name: "Tinto", price: "2k", description: "Café negro, recién hecho." },
  { name: "Financiere", price: "5k", image: "/img/financiere.jpg", description: "Pastelito dorado de almendra, suave por dentro." },
  { name: "Galleta", price: "5k", image: "/img/galleta.jpg", description: "Galleta con chips de chocolate." },
  { name: "Muffin", price: "4k", image: "/img/muffin.jpg", description: "Muffin esponjoso con chips de chocolate." },
];

// Título y subtítulo que cambian según la pestaña.
export const secciones = {
  cocteles: { label: "Cócteles", title: ["Carta de", "Cócteles"], subtitle: "Seis tragos de la casa" },
  pasteleria: { label: "Pastelería", title: ["Pastelería", "y café"], subtitle: "Para acompañar" },
};

export const footerText = "Bebe con moderación";
