import { Link } from 'react-router';
import { House } from 'lucide-react';

export default function NotFound2() {
  return (
    <div className="mt-8 flex min-h-64 flex-col items-center justify-center gap-5 rounded-2xl border border-[#334155] bg-[#1B1E27] p-5 text-center">
      <img src="/NotFound.png" alt="Page not found" className="max-h-64 w-full max-w-md object-contain" />
      <Link to="/notefound" className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 font-semibold transition hover:bg-purple-600">
        <House size={19} /> Go Back Home
      </Link>
    </div>
  );
}
