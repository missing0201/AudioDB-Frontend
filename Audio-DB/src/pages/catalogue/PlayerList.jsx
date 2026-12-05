import { useSearchParams } from 'react-router';
import { usePlayers } from '../../api/catalog';
import Spinner from '../../components/Spinner';
import ErrorMessage from '../../components/ErrorMessage';
import ProductCard from '../../components/ProductCard';
import { label } from '../../lib/format';

const TYPES = ['', 'DAC', 'AMP', 'DAC_AMP'];   // '' = All

export default function PlayerList() {
  const [params, setParams] = useSearchParams();
  const type = params.get('type') ?? '';
  const { data, isPending, error } = usePlayers(type);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Players</h1>

      <div className="mb-6 flex gap-2">
        {TYPES.map(t => (
          <button
            key={t || 'all'}
            onClick={() => setParams(t ? { type: t } : {})}
            className={`rounded-full border px-4 py-1 ${type === t ? 'bg-gray-900 text-white' : 'hover:bg-gray-100'}`}
          >
            {t ? label(t) : 'All'}
          </button>
        ))}
      </div>

      {isPending ? <Spinner /> : error ? <ErrorMessage error={error} /> : data.length === 0 ? (
        <p className="text-gray-500">No players found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map(p => (
            <ProductCard key={p.id} to={`/players/${p.id}`} title={p.model} subtitle={p.brand}>
              <span className="rounded bg-gray-100 px-2 py-0.5 text-xs">{label(p.playerType)}</span>
            </ProductCard>
          ))}
        </div>
      )}
    </div>
  );
}