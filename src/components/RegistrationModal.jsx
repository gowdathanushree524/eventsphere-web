import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';

export default function RegistrationModal({ event, onClose }) {
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [message, setMessage] = useState('');

const { registerForEvent } = useEvents();

if (!event) return null;

const isPaid = event.registrationType === 'paid';
const fee = Number(event.registrationFee || 0);

const handleSubmit = (e) => {
e.preventDefault();

const result = registerForEvent(event.id);

if (!result.success) return;

if (isPaid) {
  setMessage(
    `Registration created! Payment of ₹${fee} is pending. No actual payment has been processed.`
  );
} else {
  setMessage('Free registration successful!');
}

};

return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
<div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

    <h2 className="mb-2 text-2xl font-bold">
      Register for Event
    </h2>

    <p className="mb-4 text-gray-600">
      {event.title}
    </p>

    <div className="mb-5 rounded-lg bg-blue-50 p-4">
      <p className="font-semibold text-blue-800">
        {isPaid ? `Paid Event – ₹${fee}` : 'Free Event'}
      </p>
      <p className="mt-1 text-sm text-gray-600">
        {isPaid
          ? 'Payment is required to confirm your registration.'
          : 'No payment is required.'}
      </p>
    </div>

    {message ? (
      <div className="rounded-lg bg-green-50 p-4 text-green-800">
        <p>{message}</p>
        <button
          onClick={onClose}
          className="mt-4 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white"
        >
          Close
        </button>
      </div>
    ) : (
      <form onSubmit={handleSubmit}>
        <label className="mb-2 block font-medium">
          Full Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mb-4 w-full rounded-lg border p-3"
          placeholder="Enter your name"
        />

        <label className="mb-2 block font-medium">
          Email Address
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mb-5 w-full rounded-lg border p-3"
          placeholder="Enter your email"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white"
        >
          {isPaid ? 'Continue to Payment' : 'Submit Free Registration'}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full rounded-lg border p-3"
        >
          Cancel
        </button>
      </form>
    )}
  </div>
</div>

);
}