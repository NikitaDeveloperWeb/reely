// app/api/auth/signup/route.ts
import prisma from '@/prisma/prisma-client';
import { hash } from 'bcryptjs';
import { NextResponse } from 'next/server';
import { createTransport } from 'nodemailer';
import crypto from 'crypto';

const transporter = createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true для 465, false для других портов
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false, // только для разработки, в продакшене — true
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, firstname, lastName, email, phone, password } = body;

    // Проверка на существование
    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Пользователь с такой почтой или логином уже существует' },
        { status: 409 },
      );
    }

    // Хешируем пароль
    const hashedPassword = await hash(password, 12);

    // Создаём пользователя
    const user = await prisma.user.create({
      data: {
        username,
        firstname,
        lastName,
        email,
        phone,
        password: hashedPassword,
        emailVerified: null,
      },
    });

    // Генерируем токен
    const token = crypto.randomBytes(32).toString('hex');

    // Сохраняем токен (действует 1 час)
    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires: new Date(Date.now() + 1000 * 60 * 60),
      },
    });

    // Отправляем письмо
    const confirmUrl = `${process.env.NEXTAUTH_URL}/auth/verify?token=${token}&email=${email}`;

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Подтвердите вашу почту',
      html: `
        <h1>Добро пожаловать в Reely!</h1>
        <p>Чтобы завершить регистрацию, подтвердите почту:</p>
        <a href="${confirmUrl}" target="_blank">Подтвердить почту</a>
        <p>Ссылка действует 1 час.</p>
      `,
    });

    return NextResponse.json(
      { message: 'Регистрация успешна! Проверьте почту для подтверждения.' },
      { status: 201 },
    );
  } catch (error) {
    console.error('Ошибка регистрации:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
