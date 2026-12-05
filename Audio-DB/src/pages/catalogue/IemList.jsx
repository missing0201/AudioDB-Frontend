import { useIems } from '../../api/catalog';
import Spinner from '../../components/Spinner';
import ErrorMessage from '../../components/ErrorMessage';
import ProductCard from '../../components/ProductCard';
import { formatPrice, formatDrivers } from '../../lib/format';

export default function IemList() {
  const { data, isPending, error } = useIems();

  if (isPending) return <Spinner label="Loading IEMs…" />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">IEMs</h1>

      {data.length === 0 ? (
        <p className="text-gray-500">No IEMs yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map(iem => (
            <ProductCard key={iem.id} to={`/iems/${iem.id}`} title={iem.model} subtitle={iem.brand}>
              <p>{formatPrice(iem.msrp)}</p>
              <p>{formatDrivers(iem.drivers)}</p>
            </ProductCard>
          ))}
        </div>
      )}
    </div>
  );
}