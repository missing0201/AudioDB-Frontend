export const formatPrice = (n, currency = 'USD') =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(n);

const LABELS = { DAC: 'DAC', DAC_AMP: 'DAC/Amp' };

export const label = (v) =>
  LABELS[v] ?? v.charAt(0) + v.slice(1).toLowerCase().replaceAll('_', ' ');

export const formatDrivers = (drivers = []) =>
  drivers.map(d => `${d.quantity}× ${d.driverTypeName}`).join(', ') || '—';