export const formatRupiah = (
  value: number,
  options?: {
    withPrefix?: boolean;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  },
) => {
  const { withPrefix = true, minimumFractionDigits = 0, maximumFractionDigits = 0 } = options || {};

  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);

  return withPrefix ? `${formatted}` : formatted;
};
