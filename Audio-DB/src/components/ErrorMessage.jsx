import { Link } from 'react-router';

export default function ErrorMessage({ error, backTo = '/' }) {
  if (!error) return null;

  if (error.status === 404) {
    return (
      <div className="py-8">
        <p className="text-lg font-semibold">Not found</p>
        <Link to={backTo} className="text-blue-600 underline">Go back</Link>
      </div>
    );
  }

  return (
    <p className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
      {error.message ?? 'Something went wrong'}
    </p>
  );
}