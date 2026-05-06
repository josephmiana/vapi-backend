const Fuse = require("fuse.js");

function matchBrand(input, brands) {
  const fuse = new Fuse(brands, {
    includeScore: true,
    threshold: 0.4,
  });

  const result = fuse.search(input);

  if (!result.length) {
    return {
      matched: null,
      confidence: 0,
    };
  }

  const best = result[0];

  return {
    matched: {
      name: best.item,
    },
    confidence: 1 - best.score,
  };
}

module.exports = { matchBrand };