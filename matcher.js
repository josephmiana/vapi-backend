const Fuse = require("fuse.js");

function matchBrand(input, brands) {
  let bestMatch = null;
  let bestScore = 0;

  for (const brand of brands) {
    const score = similarity(input, brand.normalized);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = brand;
    }
  }

  if (!bestMatch) {
    return {
      matched: null,
      confidence: 0
    };
  }

  return {
    matched: bestMatch,
    confidence: bestScore
  };
}

module.exports = { matchBrand };