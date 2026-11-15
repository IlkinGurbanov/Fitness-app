import { NextResponse, NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    // İstifadəçini tapırıq
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: { code: 'NOT_FOUND', message: 'İstifadəçi tapılmadı' } },
        { status: 404 }
      );
    }

    // Şifrəni yoxlayırıq
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: { code: 'INVALID_CREDENTIALS', message: 'Yanlış şifrə' } },
        { status: 401 }
      );
    }

    // JWT Token yaradırıq (7 gün müddətli)
    const token = jwt.sign(
      { sub: user._id.toString(), role: user.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    return NextResponse.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: { code: 'SERVER_ERROR', message: error.message } },
      { status: 500 }
    );
  }
}