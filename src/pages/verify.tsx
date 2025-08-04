/* src/pages/verify.tsx
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function VerifyPage() {
  const router = useRouter();
  const verifyToken = useMutation(api.functions.auth.verifyToken);
  const [status, setStatus] = useState('Verifying...');

  useEffect(() => {
    const token = router.query.token as string;
    if (!token) return;

    (async () => {
      try {
        const userId = await verifyToken({ token });
        localStorage.setItem('userId', userId);
        router.push('/dashboard');
      } catch (err) {
        setStatus('Verification failed. Try again.');
      }
    })();
  }, [router.query.token]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <p>{status}</p>
    </div>
  );
}
  */

// pages/verify.tsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { api } from "../../convex/_generated/api";
import { useMutation } from "convex/react";

export default function VerifyPage() {
  const router = useRouter();
  const { token } = router.query;

  const verify = useMutation(api.functions.magicLinks.verifyMagicLink);
  const [status, setStatus] = useState("Verifying...");

  useEffect(() => {
    if (typeof token === "string") {
      verify({ token })
        .then(email => {
          if (email) {
            setStatus(`Welcome back, ${email}!`);
            setTimeout(() => router.push("/dashboard"), 2000);
            // e.g., save token to localStorage or set auth session
          } else {
            setStatus("Invalid or expired token.");
          }
        })
        .catch(err => {
          console.error(err);
          setStatus("Something went wrong.");
        });
    }
  }, [token]);

  return <div>{status}</div>;
}

