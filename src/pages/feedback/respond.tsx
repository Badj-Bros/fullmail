// src/pages/feedback/respond.tsx
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function RespondFeedback() {
  const router = useRouter();
  const submitFeedback = useMutation(api.functions.feedback.submitFeedback);
  const [response, setResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const token = router.query.token as string;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitFeedback({ token, content: response });
    setSubmitted(true);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Provide Your Feedback</h1>
      {submitted ? (
        <p>Thanks! Your feedback has been recorded.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            className="w-full p-2 border rounded"
            rows={6}
            placeholder="Write your feedback..."
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            required
          />
          <button type="submit" className="bg-black text-white px-4 py-2 rounded">
            Submit Feedback
          </button>
        </form>
      )}
    </div>
  );
}
