import { useParams } from 'react-router';

export default function TradeDetail() {
  const { id } = useParams();
  return <h1 className="text-2xl font-bold">Trade #{id}</h1>;
}
