const getRecommendations = () => {
  if (!preference) return;

  let filtered = products;

  // Extract max price from input (like "$500")
  const priceMatch = preference.match(/\$(\d+)/);
  if (priceMatch) {
    const maxPrice = parseInt(priceMatch[1]);
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  // Match keywords from input to product names
  const keywords = preference.toLowerCase().split(" ");
  filtered = filtered.filter(p =>
    keywords.some(k => p.name.toLowerCase().includes(k))
  );

  setRecommended(filtered.length > 0 ? filtered : products); // fallback
};
