import { NextResponse } from 'next/server';

const entries = [
  { type: 'Condition', title: 'Fatty Liver', href: '/conditions/fatty-liver' },
  { type: 'Condition', title: 'Obesity & Weight Management', href: '/conditions/obesity' },
  { type: 'Therapy', title: 'Abhyanga', href: '/panchkarma/therapies/abhyanga' },
  { type: 'Therapy', title: 'Shirodhara', href: '/panchkarma/therapies/shirodhara' },
  { type: 'Page', title: 'Panchakarma', href: '/panchkarma' },
  { type: 'Page', title: 'Ayurveda', href: '/ayurveda' },
];

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('q')?.trim().toLowerCase() ?? '';
  return NextResponse.json(query ? entries.filter((item) => item.title.toLowerCase().includes(query)) : entries);
}
