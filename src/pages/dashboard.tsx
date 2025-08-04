// src/pages/dashboard.tsx
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Welcome to FullMail</h1>
      <ul className="space-y-2">
        <li><Link className="text-blue-600 underline" href="/feedback/send">Send Feedback</Link></li>
        <li><Link className="text-blue-600 underline" href="/events/create">Create Event</Link></li>
        <li><Link className="text-blue-600 underline" href="/subscribe">Subscribe to Newsletter</Link></li>
      </ul>
    </div>
  );
}
