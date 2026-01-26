'use client';

import dynamic from 'next/dynamic';

const WelcomeScene = dynamic(() => import('./WelcomeScene'), { ssr: false });

export default function GlobalBackground() {
    return <WelcomeScene />;
}
