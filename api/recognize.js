module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { cardName } = req.body;

    if (!cardName) {
      return res.status(400).json({ error: "No card name provided" });
    }

    const response = await fetch(
      `https://api.pokemontcg.io/v2/cards?q=name:${encodeURIComponent(cardName)}`,
      {
        headers: {
          "X-Api-Key": process.env.POKEMON_TCG_API_KEY,
        },
      }
    );

    const data = await response.json();

    if (!data.data || data.data.length === 0) {
      return res.status(404).json({ error: "Card not found" });
    }

    const card = data.data[0];

    return res.status(200).json({
      name: card.name,
      set: card.set.name,
      rarity: card.rarity,
      images: card.images,
      prices: card.tcgplayer?.prices || "No price data",
    });
  } catch (error) {
    console.error("Error in recognize.js:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
