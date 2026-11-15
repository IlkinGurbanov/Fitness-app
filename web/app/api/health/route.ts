import { NextResponse } from 'next/server';

import { connectDB } from '@/lib/db';

export async function GET() {
  const mongooseInstance = await connectDB();
  return NextResponse.json({ ok: true, db: mongooseInstance.connection.name });
}