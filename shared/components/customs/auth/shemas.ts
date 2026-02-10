import { z } from 'zod';
export const passwordSchema = z.string().min(6, { message: 'Введите корректный пароль' });
export const formLoginSchema = z.object({
  email: z.string().email({ message: 'Введите корректную почту...' }),
  password: passwordSchema,
});
export const formRegisterSchema = formLoginSchema
  .merge(
    z.object({
      firstname: z.string().min(2, { message: 'Введите имя...' }),
      lastname: z.string().min(2, { message: 'Введите фамилию...' }),
      phone: z
        .string()
        .min(11, { message: 'Номер телефона должен содержать не менее 11 символов...' }),
      confirmPassword: passwordSchema,
    }),
  )
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли не совпадают...',
    path: ['confirmPassword'],
  });

export type TFormLoginValues = z.infer<typeof formLoginSchema>;
export type TFormRegisterValues = z.infer<typeof formRegisterSchema>;
