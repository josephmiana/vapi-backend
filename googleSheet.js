const axios = require("axios");
const { parse } = require("csv-parse/sync");

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1iDgj4NQVBaEAAuwXw5jqBltsCeKUK0utO2L_JFyhvTg/export?format=csv";

let cache = {
  data: [],
  lastFetch: 0,
};

async function getBrands() {
  const now = Date.now();

  // cache for 5 minutes (important for VAPI speed)
  if (now - cache.lastFetch < 5 * 60 * 1000) {
    return cache.data;
  }

  const res = await axios.get(SHEET_URL);

  const records = parse(res.data, {
    skip_empty_lines: true,
  });

  // assumes first column = brand name
  const brands = records.map((row) => row[0]).filter(Boolean);

  cache = {
    data: brands,
    lastFetch: now,
  };

  return brands;
}

module.exports = { getBrands };