import { useParams } from 'react-router';

export default function ListingDetail() {
  const { id } = useParams();
  return <h1 className="text-2xl font-bold">Listing #{id}</h1>;
}
