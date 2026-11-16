import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'gizli_acar_soz'; // Proyektindəki JWT açarı

export function verifyAdminAuth(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { success: false, error: 'Token tapılmadı və ya format səhvdir', status: 401 };
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') {
      return { success: false, error: 'Bu əməliyyat üçün admin səlahiyyəti lazımdır', status: 403 };
    }
    return { success: true, user: decoded };
  } catch (err) {
    return { success: false, error: 'Etibarsız və ya vaxtı bitmiş token', status: 401 };
  }
}