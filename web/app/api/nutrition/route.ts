
import { NextResponse, NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import NutritionPlan from '@/models/NutritionPlan';
import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';

export async function GET(request: NextRequest) {
  try {
    // 1. Database connection
    await connectDB();

    // 2. Authorization yoxlanılır
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Token tapılmadı',
        },
        { status: 401 }
      );
    }

    // 3. Token götürülür
    const token = authHeader.split(' ')[1];

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          error: 'Token tapılmadı',
        },
        { status: 401 }
      );
    }

    // 4. JWT verification
    let decoded: any;

    try {
      decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'fallback_secret'
      );
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: 'Geçersiz token',
        },
        { status: 401 }
      );
    }

    // 5. User ID
    const userId = decoded.sub;

    if (
      typeof userId !== 'string' ||
      !Types.ObjectId.isValid(userId)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: 'Geçersiz kullanıcı ID',
        },
        { status: 401 }
      );
    }

    const objectUserId = new Types.ObjectId(userId);

    // 6. Yalnızca login olan kullanıcının nutrition planı
    const nutritionData = await NutritionPlan.findOne({
      userId: objectUserId,
    });

    // 7. Plan tapılmadıqda
    if (!nutritionData) {
      return NextResponse.json(
        {
          success: false,
          error: 'Beslenme planı bulunamadı',
        },
        { status: 404 }
      );
    }

    // 8. Response
    return NextResponse.json({
      success: true,
      plans: nutritionData.plans,
    });

  } catch (error: any) {
    console.error('NUTRITION API ERROR:', error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Server error',
      },
      { status: 500 }
    );
  }
}
