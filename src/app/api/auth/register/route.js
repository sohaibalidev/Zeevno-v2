import { createUser, getUserByEmail } from '@/models/User';
import { NextResponse } from 'next/server';
import { sendVerificationLink } from '@/services/mail.service';
import { v4 as uuid_v4 } from 'uuid';
import bcrypt from 'bcrypt';

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password)
      return NextResponse.json(
        {
          success: false,
          message: 'missing required fields',
        },
        { status: 400 }
      );

    if (await getUserByEmail(email))
      return NextResponse.json(
        {
          success: false,
          message: 'email already registered',
        },
        { status: 409 }
      );

    const salt = 10;
    const hashedPassword = await bcrypt.hash(password, salt);

    const adminEmail = process.env.ADMIN_EMAIL;

    const link = uuid_v4();
    await sendVerificationLink(email, link);

    const now = new Date();

    let user = {
      name: '',
      email,
      phone: '',
      address: '',
      verification_token: link,
      token_expires_at: new Date(now.getTime() + 60 * 15 * 1000),
      password: hashedPassword,
      role: email == adminEmail ? 'admin' : 'customer',
      isVerified: false,
      createdAt: now,
      updatedAt: now,
    };

    console.log('>>>', user);

    await createUser(user);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.log('POST /register failed:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
        error:
          process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
