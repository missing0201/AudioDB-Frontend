import { Link, useParams } from 'react-router';
import { usePlayer } from '../../api/catalog';
import Spinner from '../../components/Spinner';
import ErrorMessage from '../../components/ErrorMessage';
import { label }  from '../../lib/format.js';


export default function PlayerDetail() {
  const { id } = useParams();
  const { data: player, isPending, error } = usePlayer(id);
  
  if (isPending) return <Spinner />;
  if (error) return <ErrorMessage error={error} backTo="/players" />;

  return (
    <div className="space-y-6">
      <Link to="/players" className="text-sm text-blue-600">← All Players</Link>

      <div>
        <p className="text-gray-500">{player.brand}</p>
        <h1 className="text-3xl font-bold">{player.model}</h1>
        <span className="rounded bg-gray-100 px-2 py-0.5 text-sm">{label(player.playerType)}</span>

        {player.dacSpec && (
          <section>
            <h2 className="mb-2 text-lg font-semibold">DAC</h2>
            <p>Bit depth: {player.dacSpec.bitDepth}-bit</p>
            <p>Oversampling: {player.dacSpec.overSampling ? 'Yes' : 'No'}</p>
            <ul className="list-disc pl-6">
              {player.dacSpec.chips.map(c => (
                <li key={`${c.brand}-${c.model}`}>{c.brand} {c.model} ×{c.quantity}</li>
              ))}
            </ul>
          </section>
        )}

        {player.ampSpec && (
          <section>
            <h2 className="mb-2 text-lg font-semibold">Amplifier</h2>
            <p>Power output: {player.ampSpec.powerOutput} W</p>
            <p>Impedance: {player.ampSpec.minImpedance}–{player.ampSpec.maxImpedance} Ω</p>
            <p>Amp class: {player.ampSpec.ampClass}</p>
          </section>
        )}
      </div>

      <Link to={`/market?productType=PLAYER&productId=${id}`} className="text-blue-600 underline">
        See listings for this player →
      </Link>
    </div>
  );
}