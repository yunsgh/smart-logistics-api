// api/conteneurs.js

// 1. La base de données JSON (Source Stable)
const CONTAINER_DATA = {
  "20FT": {
    name: "Conteneur Dry Van 20 pieds",
    length_internal_m: 5.898,
    width_internal_m: 2.352,
    height_internal_m: 2.393,
    volume_m3: 33.2,
    max_gross_weight_kg: 30480, // Poids max total autorisé (contenu + tare)
  },
  "40FT": {
    name: "Conteneur Dry Van 40 pieds",
    length_internal_m: 12.032,
    width_internal_m: 2.352,
    height_internal_m: 2.393,
    volume_m3: 67.7,
    max_gross_weight_kg: 30480,
  },
  "40FT-HQ": {
    name: "Conteneur High Cube 40 pieds",
    length_internal_m: 12.032,
    width_internal_m: 2.352,
    height_internal_m: 2.698,
    volume_m3: 76.3,
    max_gross_weight_kg: 30480,
  },
};

module.exports = (req, res) => {
  const { size } = req.query;

  // Configuration des entêtes (CORS et JSON)
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*'); 

  if (!size) {
    const availableSizes = Object.keys(CONTAINER_DATA).join(', ');
    res.status(200).json({
      success: true,
      message: "Spécifiez la taille du conteneur (e.g., ?size=20FT).",
      available_sizes: availableSizes,
      data: CONTAINER_DATA,
    });
    return;
  }

  // Convertir la taille en majuscule pour la recherche
  const key = size.toUpperCase();
  const data = CONTAINER_DATA[key];

  if (data) {
    // Succès : Renvoie les données du conteneur demandé
    res.status(200).json({
      success: true,
      query: key,
      unit: "m/kg/m3",
      data: data,
    });
  } else {
    // Échec : Taille de conteneur non trouvée
    const availableSizes = Object.keys(CONTAINER_DATA).join(', ');
    res.status(404).json({
      success: false,
      error: `Taille de conteneur '${key}' non trouvée.`,
      available_sizes: availableSizes,
    });
  }
};
