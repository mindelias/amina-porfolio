import { Suspense } from 'react';
import LinkSent from '@/features/auth/LinkSent';



export default function LinkSentPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LinkSent />
    </Suspense>
  );
}