import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { DailyLog } from '@/models/DailyLog'; // Veya Today modelin
import { verifyAdminAuth } from '@/lib/authMiddleware';

export async function GET(request: Request) {
  const authCheck = verifyAdminAuth(request);
  if (!authCheck.success) return NextResponse.json({ success: false, error: authCheck.error }, { status: authCheck.status });

  try {
    await connectDB();
    const logs = await DailyLog.find({}).populate('userId', 'email name');
    return NextResponse.json({ success: true, data: logs });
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
    const { id, ...updateData } = body;
    if (!id) return NextResponse.json({ success: false, error: 'ID tələb olunur' }, { status: 400 });

    const updated = await DailyLog.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    return NextResponse.json({ success: true, message: 'Uğurla yeniləndi', data: updated });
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
    if (!id) return NextResponse.json({ success: false, error: 'ID tələb olunur' }, { status: 400 });

    await DailyLog.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Uğurla silindi' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}