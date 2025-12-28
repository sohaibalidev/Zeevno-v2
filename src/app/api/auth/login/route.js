import { getUserByEmail, updateUser } from '@/models/User';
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

    const user = await getUserByEmail(email);
    if (!user)
      return NextResponse.json(
        {
          success: false,
          message: 'invalid credentials',
        },
        { status: 401 }
      );

    if (!user.is_verified) {
      const link = uuid_v4();
      await sendVerificationLink(email, link);

      await updateUser(user.id, {
        verification_token: link,
        token_expires_at: new Date(Date.now() + 15 * 60 * 1000),
      });

      return NextResponse.json(
        {
          success: true,
          message: 'verification link sent to email',
        },
        { status: 200 }
      );
    }

    if (!(await bcrypt.compare(password, user.password)))
      return NextResponse.json(
        {
          success: false,
          message: 'invalid credentials',
        },
        { status: 401 }
      );

    return NextResponse.json(
      { success: true, message: 'user logged in successfully' },
      { status: 200 }
    );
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
