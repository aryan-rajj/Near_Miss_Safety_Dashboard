export const safe = (value, fallback = "Unknown") => {
  return value === null || value === undefined || value === ""
    ? fallback
    : value;
};

export const groupCount = (data, key) => {
  const map = {};
  data.forEach(item => {
    const k = safe(item[key]);
    map[k] = (map[k] || 0) + 1;
  });

  return Object.entries(map).map(([name, value]) => ({
    name,
    value,
  }));
};

export const trendByMonth = (data) => {
  const map = {};

  data.forEach(d => {
    if (!d.year || !d.month) return;
    const key = `${d.year}-${String(d.month).padStart(2, "0")}`;
    map[key] = (map[key] || 0) + 1;
  });

  return Object.entries(map)
    .sort()
    .map(([date, count]) => ({ date, count }));
};
