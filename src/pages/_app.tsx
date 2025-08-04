// src/pages/_app.tsx
import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Layout from '../components/Layout';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
//import { api } from '../../convex/_generated/api';


const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ConvexProvider client={convex} >
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ConvexProvider>
  );
}
