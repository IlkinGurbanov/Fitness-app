import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db'; 
import { User } from '@/models/User'; 

export async function GET() {
  try {
    await connectDB();

    // Sistemdə artıq admin olub-olmadığını yoxlayırıq
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      return NextResponse.json({ 
        success: false, 
        message: 'Sistemdə artıq bir admin mövcuddur!' 
      }, { status: 400 });
    }

    // Şifrəni təhlükəsiz şəkildə hash'ləyirik
    const hashedPassword = await bcrypt.hash('admin12345', 10);

    // name, email, password və role ilə admin yaradırıq
    const newAdmin = await User.create({
      name: 'Super Admin',
      email: 'admin@fitness.com',
      passwordHash: hashedPassword, // Əgər modeldə sahə 'password' adlanırsa, buranı 'password' edə bilərsən
      role: 'admin',
    });

    return NextResponse.json({
      success: true,
      message: 'Admin uğurla yaradıldı!',
      admin: {
        name: newAdmin.name,
        email: newAdmin.email,
        role: newAdmin.role,
        tempPassword: 'admin12345'
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}