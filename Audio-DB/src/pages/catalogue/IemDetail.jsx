import { Link, useParams } from 'react-router';
import { useIem, useSignature } from '../../api/catalog';
import Spinner from '../../components/Spinner';
import ErrorMessage from '../../components/ErrorMessage';
import { formatPrice, label } from '../../lib/format';

export default function IemDetail() {
  const { id } = useParams();
  const { data: iem, isPending, error } = useIem(id);

  if (isPending) return <Spinner />;
  if (error) return <ErrorMessage error={error} backTo="/iems" />;

  return (
    <div className="space-y-6">
      <Link to="/iems" className="text-sm text-blue-600">← All IEMs</Link>

      <div>
        <p className="text-gray-500">{iem.brand}</p>
        <h1 className="text-3xl font-bold">{iem.model}</h1>
        <p className="mt-1 text-xl">{formatPrice(iem.msrp)}</p>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Drivers</h2>
        <table className="text-left">
          <thead><tr><th className="pr-6">Type</th><th>Qty</th></tr></thead>
          <tbody>
            {iem.drivers.map(d => (
              <tr key={d.driverTypeName}>
                <td className="pr-6">{d.driverTypeName}</td>
                <td>{d.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <SignatureSection id={id} />

      <Link to={`/market?productType=EARPHONE&productId=${id}`} className="text-blue-600 underline">
        See listings for this IEM →
      </Link>
    </div>
  );
}

// Its own component with its own query, so a failing signature never breaks the page above.
function SignatureSection({ id }) {
  const { data: sig, isPending, error } = useSignature(id);

  if (isPending) return <Spinner label="Loading sound signature…" />;
  if (error?.status === 404) return <p className="text-gray-500">No sound signature yet.</p>;
  if (error) return <ErrorMessage error={error} />;

  return (
    <section>
      <h2 className="mb-2 text-lg font-semibold">Sound signature</h2>
      <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800">
        {label(sig.primarySignature)}
      </span>
      <div className="mt-4 max-w-md space-y-2">
        <ScoreBar name="Bass" score={sig.bassScore} />
        <ScoreBar name="Mids" score={sig.midsScore} />
        <ScoreBar name="Treble" score={sig.trebleScore} />
      </div>
      {sig.description && <p className="mt-3 text-gray-700">{sig.description}</p>}
    </section>
  );
}

function ScoreBar({ name, score }) {
  const pct = Math.min(Math.max(score * 10, 0), 100);   // 0–10 → 0–100%, clamped
  return (
    <div className="flex items-center gap-3">
      <span className="w-14 text-sm">{name}</span>
      <div className="h-2 flex-1 rounded bg-gray-200">
        <div className="h-2 rounded bg-indigo-500" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-8 text-right text-sm">{score}</span>
    </div>
  );
}