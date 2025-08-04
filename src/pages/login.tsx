// src/pages/login.tsx
import { useState } from 'react';
import { api } from '../../convex/_generated/api';
import { useAction, useMutation } from 'convex/react';

export default function LoginPage() {
  const sendMagicLink = useAction(api.functions.magic.sendMagicLink);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMagicLink({ email });
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="p-8 border rounded max-w-sm w-full">
        <h1 className="text-xl font-bold mb-4">Login via Magic Link</h1>
        {sent ? (
          <p>Check your email for the link!</p>
        ) : (
          <>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full p-2 border mb-4 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-4 py-2 rounded w-full"
            >
              Send Magic Link
            </button>
          </>
        )}
      </form>
    </div>
  );
}
