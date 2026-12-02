import { useParams } from 'react-router';

export default function IemDetail() {
  const { id } = useParams();          // "42" when the URL is /iems/42
  return <h1 className="text-2xl font-bold">IEM #{id}</h1>;
}