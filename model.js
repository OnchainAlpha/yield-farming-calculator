function harvestSchedules(principal, apr, cost) {
  if (![principal, apr, cost].every(Number.isFinite) || principal <= 0 || apr < 0 || cost < 0)
    throw new RangeError("Use a positive deposit and nonnegative rates and costs.");
  return [
    ["Annual", 1],
    ["Monthly", 12],
    ["Weekly", 52],
    ["Daily", 365],
  ].map(([label, count]) => {
    const periodRate = apr / 100 / count;
    const gross = principal * Math.expm1(count * Math.log1p(periodRate));
    const fees = cost * count;
    if (!Number.isFinite(gross) || !Number.isFinite(fees))
      throw new RangeError("Use smaller values.");
    return { label, count, gross, fees, net: gross - fees };
  });
}

if (typeof module !== "undefined") module.exports = { harvestSchedules };
