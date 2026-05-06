function matchBrand(input, brands) {
  let bestMatch = null;
  let bestScore = 0;

  // Normalize input: remove spaces to count only letters
  const cleanInput = input.toLowerCase().replace(/\s/g, "");

  for (const brand of brands) {
    // Normalize brand: remove spaces to get the total "Target" length
    const cleanBrand = brand.normalized.toLowerCase().replace(/\s/g, "");
    
    if (cleanBrand.length === 0) continue;

    // 1. Count unique character matches
    let matchCount = 0;
    let tempInput = cleanInput;

    for (const char of cleanBrand) {
      if (tempInput.includes(char)) {
        matchCount++;
        // Remove the letter from tempInput so it isn't used for a double match
        tempInput = tempInput.replace(char, "");
      }
    }

    // 2. Score = Matches / Total Length of the Database Brand
    const score = matchCount / cleanBrand.length;

    if (score > bestScore) {
      bestScore = score;
      bestMatch = brand;
    }
  }

  return {
    matched: bestMatch,
    confidence: bestScore
  };
}

module.exports = { matchBrand };