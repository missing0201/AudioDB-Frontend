import { useParams } from 'react-router';

export default function HeadphoneDetail() {
  const { id } = useParams();
  return <h1 className="text-2xl font-bold">Headphone #{id}</h1>;
}
