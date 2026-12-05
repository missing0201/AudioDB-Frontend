import { Link, useParams } from 'react-router';
import { useHeadphone } from '../../api/catalog';
import Spinner from '../../components/Spinner';
import ErrorMessage from '../../components/ErrorMessage';
import { formatPrice } from '../../lib/format';

export default function HeadphoneDetail() {
  const { id } = useParams();
  const { data: headphone, isPending, error } = useHeadphone(id);

  if (isPending) return <Spinner />;
  if (error) return <ErrorMessage error={error} backTo="/headphones" />;

  return (
    <div className="space-y-6">
      <Link to="/headphones" className="text-sm text-blue-600">← All Headphones</Link>

      <div>
        <p className="text-gray-500">{headphone.brand}</p>
        <h1 className="text-3xl font-bold">{headphone.model}</h1>
        <p className="mt-1 text-xl">{formatPrice(headphone.msrp)}</p>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Drivers</h2>
        <table className="text-left">
          <thead><tr><th className="pr-6">Type</th><th>Qty</th></tr></thead>
          <tbody>
            {headphone.drivers.map(d => (
              <tr key={d.driverTypeName}>
                <td className="pr-6">{d.driverTypeName}</td>
                <td>{d.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <Link to={`/market?productType=HEADPHONE&productId=${id}`} className="text-blue-600 underline">
        See listings for this Headphone →
      </Link>
    </div>
  );
}