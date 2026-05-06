const { getBrands } = require("../googleSheet");
const { matchBrand } = require("../matcher");

// 🔧 Normalize text (shared function)
function normalize(text) {
  if (!text) return "";

  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, "") // keep letters + spaces
    .replace(/\s+/g, " ")
    .trim();
}

// 🧠 Resolve decision layer
function resolveBrand(matchResult) {
  const confidence = matchResult?.confidence ?? 0;
  const brandName = matchResult?.matched?.original || null;

  let action = "re_prompt";

  if (confidence >= 0.9) {
    action = "auto_accept";
  } else if (confidence >= 0.6) {
    action = "confirm_with_user";
  } else {
    action = "re_prompt";
  }

  return {
    brand_resolved: confidence >= 0.7 && !!brandName,
    brand_name: brandName, // ✅ ORIGINAL brand name
    confidence,
    action,
  };
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { input } = req.body;

    if (!input) {
      return res.status(400).json({ error: "No input provided" });
    }

    // 🧠 Normalize user input
    const normalizedInput = normalize(input);

    // 📦 Get brands and normalize them
    const rawBrands = await getBrands();

    const brands = rawBrands.map((brand) => ({
      original: brand,
      normalized: normalize(brand),
    }));

    // 🔍 Match using normalized values
    const matchResult = matchBrand(normalizedInput, brands);

    // 🧾 Resolve final output
    const resolved = resolveBrand(matchResult);

    return res.status(200).json(resolved);
  } catch (err) {
    console.error(err);
    console.error("🔥 FULL ERROR:", err);

    return res.status(500).json({
      error: "Server error",
      message: err.message,
      stack: err.stack,
    });
  }
};
