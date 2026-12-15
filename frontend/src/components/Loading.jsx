import { Loader2 } from 'lucide-react';

export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="loading" role="status">
      <Loader2 size={32} className="spinner" />
      <p>{message}</p>
    </div>
  );
}
