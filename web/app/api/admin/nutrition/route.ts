import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import NutritionPlan from '@/models/NutritionPlan';
import { verifyAdminAuth } from '@/lib/authMiddleware';

export async function GET(request: Request) {
  const authCheck = verifyAdminAuth(request);
  if (!authCheck.success) return NextResponse.json({ success: false, error: authCheck.error }, { status: authCheck.status });

  try {
    await connectDB();
    const plans = await NutritionPlan.find({}).populate('userId', 'email name');
    return NextResponse.json({ success: true, data: plans });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const authCheck = verifyAdminAuth(request);
  if (!authCheck.success) return NextResponse.json({ success: false, error: authCheck.error }, { status: authCheck.status });

  try {
    await connectDB();
    const body = await request.json();
    const { id, plans } = body;
    if (!id) return NextResponse.json({ success: false, error: 'ID gerekli' }, { status: 400 });

    const updated = await NutritionPlan.findByIdAndUpdate(id, { plans }, { new: true, runValidators: true });
    return NextResponse.json({ success: true, message: 'Başarıyla güncellendi', data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authCheck = verifyAdminAuth(request);
  if (!authCheck.success) return NextResponse.json({ success: false, error: authCheck.error }, { status: authCheck.status });

  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ success: false, error: 'ID gerekli' }, { status: 400 });

    await NutritionPlan.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Başarıyla silindi' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}