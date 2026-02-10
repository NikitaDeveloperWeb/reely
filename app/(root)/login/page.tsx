import { Login } from '@/shared/components/customs/auth';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reely | авторизация',
};
export default function AuthPage() {
  return <Login />;
}
