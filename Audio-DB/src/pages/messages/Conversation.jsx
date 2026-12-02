import { useParams } from 'react-router';

export default function Conversation() {
  const { id } = useParams();
  return <h1 className="text-2xl font-bold">Conversation #{id}</h1>;
}
