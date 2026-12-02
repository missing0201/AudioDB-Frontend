import { useParams } from 'react-router';

export default function UserProfile() {
  const { userId } = useParams();
  return <h1 className="text-2xl font-bold">User #{userId}</h1>;
}
