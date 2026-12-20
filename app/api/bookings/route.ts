import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = ['fullName', 'age', 'phone', 'mainConcern', 'preferredDate', 'preferredTime'];
    const missing = required.filter((field) => !body?.[field]);

    if (missing.length) {
      return NextResponse.json({ error: `Missing fields: ${missing.join(', ')}` }, { status: 400 });
    }

    // Demo mode: no database is required to preview the site.
    // A PostgreSQL persistence layer can be connected later using the Prisma schema.
    return NextResponse.json({ ok: true, message: 'Booking request received in demo mode.' });
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
