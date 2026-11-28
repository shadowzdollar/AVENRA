import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/server';

export default async function Page() {
  const user = await getSession().catch(() => null);
  if (user) {
    redirect('/dashboard/overview');
  }
  redirect('/auth/sign-in');
}
