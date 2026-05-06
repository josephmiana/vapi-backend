const Fuse = require("fuse.js");

function matchBrand(input, brands) {
  if (!input || !brands.length) return { matched: null, confidence: 0 };

  const options = {
    includeScore: true,
    keys: ["normalized"],
    threshold: 0.4, // Adjust this: 0.0 is perfect match, 1.0 is loose
  };

  const fuse = new Fuse(brands, options);
  const results = fuse.search(input);

  if (results.length > 0) {
    const bestResult = results[0];
    // Fuse score: 0 is a perfect match, 1 is a total mismatch. 
    // We invert it so 1.0 is a perfect match for your resolveBrand logic.
    const confidence = 1 - bestResult.score;

    return {
      matched: bestResult.item,
      confidence: confidence
    };
  }

  return {
    matched: null,
    confidence: 0
  };
}

module.exports = { matchBrand };