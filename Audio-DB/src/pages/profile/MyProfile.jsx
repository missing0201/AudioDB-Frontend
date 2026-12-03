import { useEffect, useState } from 'react';
import { useApi } from '../../auth/useApi';

export default function MyProfile() {
  const api = useApi();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;                 // ignore the result if we left the page

    api('/api/users/me')
      .then(profile => { if (!cancelled) setData(profile); })
      .catch(err => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };    // cleanup runs when the page unmounts
  }, [api]);

  if (loading) return <p>Loading profile…</p>;
  if (error) return <p className="text-red-600">Error {error.status}: {error.message}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My profile</h1>
      <pre className="bg-gray-100 p-4 rounded text-sm">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}