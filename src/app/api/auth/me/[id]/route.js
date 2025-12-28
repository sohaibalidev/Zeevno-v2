import { getUserById } from '@/models/User';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    const user = await getUserById(id);
    const { password, ...filteredUser } = user;

    return NextResponse.json(
      { success: true, data: { user: filteredUser } },
      { status: 200 }
    );
  } catch (error) {
    console.log('GET /me failed:', error);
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
