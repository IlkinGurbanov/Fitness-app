import { NextResponse } from 'next/server';
import {connectDB} from '@/lib/db'
import {DailyLog} from '@/models/DailyLog';

// 1. GET: Bütün qeydləri və ya id-yə görə tək qeydi gətir
export async function GET(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      // Get by ID
      const singleLog = await DailyLog.findById(id);
      if (!singleLog) {
        return NextResponse.json({ success: false, error: 'Qeyd tapılmadı' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: singleLog });
    }

    // Get All (Hamısını gətir)
    const logs = await DailyLog.find({});
    return NextResponse.json({ success: true, data: logs });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// 2. POST: Yeni qeyd (Create) əlavə et
export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    
    const newLog = await DailyLog.create(body);
    return NextResponse.json({ success: true, message: 'Uğurla yaradıldı', data: newLog }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// 3. PUT / PATCH: Mövcud qeydi yenilə (Update / Edit)
export async function PUT(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
    return NextResponse.json({ success: false, error: 'ID tələb olunur' }, { status: 400 });
    }

    const updatedLog = await DailyLog.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

    if (!updatedLog) {
      return NextResponse.json({ success: false, error: 'Yenilənəcək qeyd tapılmadı' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Uğurla yeniləndi', data: updatedLog });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// 4. DELETE: Qeydi sil
export async function DELETE(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Silmək üçün ID tələb olunur' }, { status: 400 });
    }

    const deletedLog = await DailyLog.findByIdAndDelete(id);

    if (!deletedLog) {
      return NextResponse.json({ success: false, error: 'Silinəcək qeyd tapılmadı' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Uğurla silindi' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}