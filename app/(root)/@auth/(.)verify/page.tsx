'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/shared/components/ui/button';

export default function VerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token || !email) {
      //  setStatus('error');
      // setMessage('Неверная ссылка');
      return;
    }

    const verifyEmail = async () => {
      setStatus('loading');
      try {
        const res = await fetch('/api/auth/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, email }),
        });

        const data = await res.json();

        if (res.ok) {
          setStatus('success');
          setMessage('Почта подтверждена! Через 3 секунды вы будете перенаправлены.');
          setTimeout(() => router.push('/login'), 3000);
        } else {
          setStatus('error');
          setMessage(data.error || 'Ссылка недействительна или просрочена');
        }
      } catch (err) {
        setStatus('error');
        setMessage('Ошибка подключения');
      }
    };

    verifyEmail();
  }, [token, email, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold mb-4">Подтверждение почты</h1>

      {status === 'loading' && <p>Проверка токена...</p>}

      {status === 'success' && (
        <div className="text-green-600 text-center">
          <p className="text-lg">{message}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="text-red-600 text-center">
          <p>{message}</p>
          <Button onClick={() => router.push('/signup')} className="mt-4" variant="outline">
            Повторить регистрацию
          </Button>
        </div>
      )}
    </div>
  );
}
