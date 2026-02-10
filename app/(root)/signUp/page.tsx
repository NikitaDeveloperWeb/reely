import { SignUp } from '@/shared/components/customs/auth';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reely | регистрация',
};
export default function AuthPage() {
  return <SignUp />;
}
