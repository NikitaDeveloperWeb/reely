'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { Chromium } from 'lucide-react';
import { formLoginSchema, TFormLoginValues } from './shemas';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface Props {
  onClose?: VoidFunction;
}

export const LoginForm: React.FC<Props> = ({ onClose }) => {
  const router = useRouter();
  const form = useForm<TFormLoginValues>({
    resolver: zodResolver(formLoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: TFormLoginValues) {
    try {
      const resp = await signIn('credentials', {
        ...values,
        redirect: false,
      });

      if (resp.ok) {
        router.refresh();
        onClose?.();
        toast.success('✔ Вы успешно вошли в аккаунт');
      } else {
        toast.error('Не удалось войти в аккаунт.', {
          icon: '✖',
        });
        throw new Error('Не удалось войти в аккаунт');
      }
    } catch (error) {
      console.error('Error [LOGIN]', error);
      toast.error('Не удалось войти в аккаунт.', {
        icon: '✖',
      });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 flex flex-col items-center w-full mt-10">
        <h1 className="text-gray-800 text-2xl font-semibold">Вход</h1>

        <FormField
          name="email"
          control={form.control}
          render={({ field }) => (
            <FormItem className="w-full max-w-xs">
              <FormLabel>Почта</FormLabel>
              <FormControl>
                <Input placeholder="example@email.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name="password"
          control={form.control}
          render={({ field }) => (
            <FormItem className="w-full max-w-xs">
              <FormLabel>Пароль</FormLabel>
              <FormControl>
                <Input placeholder="••••••••" type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={form.formState.isSubmitting} className="w-full max-w-xs">
          {form.formState.isSubmitting ? 'Вход...' : 'Войти'}
        </Button>

        <div className="flex items-center my-4 w-full max-w-xs">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-sm text-gray-500">или</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full max-w-xs"
          onClick={() => signIn('google', { callbackUrl: '/' })}>
          <Chromium className="w-4 h-4 mr-2" /> Войти через Google
        </Button>

        <Link href="/signUp" className="text-sm text-blue-600 hover:text-blue-800 mt-4">
          У меня нет аккаунта. Зарегистрироваться
        </Link>
      </form>
    </Form>
  );
};
