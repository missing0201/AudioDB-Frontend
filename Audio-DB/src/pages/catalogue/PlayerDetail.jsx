import { useParams } from 'react-router';

export default function PlayerDetail() {
  const { id } = useParams();
  return <h1 className="text-2xl font-bold">Player #{id}</h1>;
}
