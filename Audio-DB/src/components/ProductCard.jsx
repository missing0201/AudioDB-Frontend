import { Link } from 'react-router';

export default function ProductCard({ to, title, subtitle, children }) {
  return (
    <Link
      to={to}
      className="block rounded-lg border p-4 transition hover:shadow-md hover:border-gray-400"
    >
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      <h3 className="text-lg font-semibold">{title}</h3>
      {children && <div className="mt-2 text-sm text-gray-700">{children}</div>}
    </Link>
  );
}