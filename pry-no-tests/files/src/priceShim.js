// Temporary patch #1 & #2 layered over NaN from parseRawRow
function normalizeLegacyPriceShim(row) {
  if (row.isPreNormalizedFlag && typeof row.cents === "number") {
    return row;
  }
  let val = row.maybeNumber;
  if (Number.isNaN(val)) {
    const fixed = String(row.rawPrice || "").replace(/[$,\s]/g, "");
    val = fixed === "" || fixed === "FREE" ? 0 : Number(fixed);
  }
  return {
    ...row,
    cents: Math.round(val * 100),
    isPreNormalizedFlag: true,
  };
}

function safeDoubleWrapShim(row) {
  const first = normalizeLegacyPriceShim(row);
  if (!first.isPreNormalizedFlag || Number.isNaN(first.cents)) {
    return { ...first, cents: 0, isPreNormalizedFlag: true };
  }
  return first;
}

module.exports = { normalizeLegacyPriceShim, safeDoubleWrapShim };
