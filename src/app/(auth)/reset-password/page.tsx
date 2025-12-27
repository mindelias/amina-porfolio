import { Suspense } from 'react';
import ResetPassword from '@/features/auth/ResetPassword';



export default function Reset() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPassword />
    </Suspense>
  );
}