// api/palettes.js

// 1. La base de données JSON (Source Stable)
const PALETTE_DATA = {
  EUR: {
    name: "Palette Européenne (EPAL)",
    length_cm: 120,
    width_cm: 80,
    height_cm: 14.4,
    max_load_static_kg: 4000,
  },
  US: {
    name: "Palette Nord-Américaine (GMA)",
    length_cm: 121.9,
    width_cm: 101.6,
    height_cm: 12.1,
    max_load_static_kg: 2087,
  },
  AUS: {
    name: "Palette Australienne",
    length_cm: 116.5,
    width_cm: 116.5,
    height_cm: 15,
    max_load_static_kg: 2000,
  },
  // On pourrait en ajouter d'autres ici (FIN, JPN...)
};

module.exports = (req, res) => {
  // 2. Extraire le type de palette demandé (e.g., EUR)
  const { type } = req.query;

  // Configuration des entêtes (CORS et JSON)
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*'); 

  if (!type) {
    // Si aucun type n'est fourni, on renvoie l'index de toutes les palettes disponibles
    const availableTypes = Object.keys(PALETTE_DATA).join(', ');
    res.status(200).json({
      success: true,
      message: "Spécifiez le type de palette (e.g., ?type=EUR).",
      available_types: availableTypes,
      data: PALETTE_DATA,
    });
    return;
  }

  // Convertir le type en majuscule pour la recherche
  const key = type.toUpperCase();
  const data = PALETTE_DATA[key];

  if (data) {
    // 3. Succès : Renvoie les données du type demandé
    res.status(200).json({
      success: true,
      query: key,
      unit: "cm/kg",
      data: data,
    });
  } else {
    // 4. Échec : Type de palette non trouvé
    const availableTypes = Object.keys(PALETTE_DATA).join(', ');
    res.status(404).json({
      success: false,
      error: `Type de palette '${key}' non trouvé.`,
      available_types: availableTypes,
    });
  }
};
