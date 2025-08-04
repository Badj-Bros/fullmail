// src/pages/feedback/send.tsx
import { useState } from 'react';
import { useAction, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function SendFeedbackPage() {
  const createRequest = useAction(api.functions.feedback.createFeedbackRequest);
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const senderEmail = prompt('Enter your email for reply reference:');
    if (!senderEmail) return;
    await createRequest({ senderEmail, recipientEmail: recipient, message });
    setDone(true);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Send Feedback Request</h1>
      {done ? (
        <p>Feedback request sent!</p>
      ) : (
        <form onSubmit={send} className="space-y-4">
          <input
            type="email"
            className="w-full border p-2 rounded"
            placeholder="Teammate email"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />
          <textarea
            className="w-full border p-2 rounded"
            placeholder="Message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit" className="bg-black text-white px-4 py-2 rounded">
            Send Request
          </button>
        </form>
      )}
    </div>
  );
}
