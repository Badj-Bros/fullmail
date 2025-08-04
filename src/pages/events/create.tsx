// src/pages/events/create.tsx
import { useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function CreateEvent() {
  const createEvent = useMutation(api.functions.events.createEvent);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [created, setCreated] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const organizer = prompt('Enter your email:');
    if (!organizer) return;
    const guestEmails = guests.split(',').map((s) => s.trim());
    await createEvent({ organizer, title, description: desc, date, guests: guestEmails });
    setCreated(true);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Create New Event</h1>
      {created ? (
        <p>Event created and invitations sent!</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            className="w-full p-2 border rounded"
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            className="w-full p-2 border rounded"
            placeholder="Event Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
          />
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <textarea
            className="w-full p-2 border rounded"
            placeholder="Invite emails (comma-separated)"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            required
          />
          <button type="submit" className="bg-black text-white px-4 py-2 rounded">
            Create Event
          </button>
        </form>
      )}
    </div>
  );
}
