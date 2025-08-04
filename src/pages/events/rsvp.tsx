// src/pages/events/rsvp.tsx
import { useRouter } from 'next/router';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useState } from 'react';

export default function RSVPPage() {
  const router = useRouter();
  const rsvp = useMutation(api.functions.events.rsvp);
  const token = router.query.token as string;
  const [status, setStatus] = useState('');

  const submit = async (choice: 'yes' | 'no') => {
    await rsvp({ token, response: choice });
    setStatus(choice === 'yes' ? 'Thanks! You’re attending.' : 'Thanks for responding.');
  };

  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-xl font-bold mb-4">RSVP to Event</h1>
      {status ? (
        <p>{status}</p>
      ) : (
        <div className="space-x-4">
          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={() => submit('yes')}
          >
            Yes
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded"
            onClick={() => submit('no')}
          >
            No
          </button>
        </div>
      )}
    </div>
  );
}
