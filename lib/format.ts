export const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

export const numberFormatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0
});

export const percentFormatter = new Intl.NumberFormat("id-ID", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

export const ratioFormatter = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

export function formatMetric(
  value: number,
  format: "currency" | "percent" | "ratio" | "number"
) {
  if (!Number.isFinite(value) || value === 0) {
    return format === "number" ? "0" : "-";
  }

  if (format === "currency") return currencyFormatter.format(value);
  if (format === "percent") return percentFormatter.format(value);
  if (format === "ratio") return `${ratioFormatter.format(value)}x`;
  return numberFormatter.format(value);
}

export function formatSignedMetric(
  value: number,
  format: "currency" | "percent" | "ratio" | "number"
) {
  const abs = Math.abs(value);
  const prefix = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${prefix}${formatMetric(abs, format)}`;
}

export function formatInputValue(
  value: number,
  kind: "currency" | "percent" | "number"
) {
  if (kind === "percent") return String(Number((value * 100).toFixed(4)));
  return String(Number.isFinite(value) ? value : 0);
}

export function parseInputValue(
  rawValue: string,
  kind: "currency" | "percent" | "number"
) {
  const numeric = Number(rawValue || 0);
  if (!Number.isFinite(numeric)) return 0;
  if (kind === "percent") return numeric / 100;
  return numeric;
}
