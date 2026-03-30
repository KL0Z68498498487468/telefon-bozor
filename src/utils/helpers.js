export const fmt = (n) => new Intl.NumberFormat("uz-UZ").format(n) + " so'm";

export const fmtShort = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n;
};