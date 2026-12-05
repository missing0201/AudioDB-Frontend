import { useHeadphones } from '../../api/catalog';
import Spinner from '../../components/Spinner';
import ErrorMessage from '../../components/ErrorMessage';
import ProductCard from '../../components/ProductCard';
import { formatPrice, formatDrivers } from '../../lib/format';

export default function HeadphoneList() {
  const { data, isPending, error } = useHeadphones();

  if (isPending) return <Spinner label="Loading Headphones…" />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Headphones</h1>

      {data.length === 0 ? (
        <p className="text-gray-500">No Headphones yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map(headphone => (
            <ProductCard key={headphone.id} to={`/headphones/${headphone.id}`} title={headphone.model} subtitle={headphone.brand}>
              <p>{formatPrice(headphone.msrp)}</p>
              <p>{formatDrivers(headphone.drivers)}</p>
            </ProductCard>
          ))}
        </div>
      )}
    </div>
  );
}