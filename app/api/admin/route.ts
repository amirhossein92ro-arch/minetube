import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'db.json');
const ADMIN_PASS = "Amir@1405";

function getDB() {
  if (!fs.existsSync(dbPath)) {
    return { stats: { totalViews: 0, todayViews: 0, todayDownloads: 0 }, socials: { aparat: '', rubika: '' }, mods: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  } catch {
    return { stats: { totalViews: 0, todayViews: 0, todayDownloads: 0 }, socials: { aparat: '', rubika: '' }, mods: [] };
  }
}

export async function GET() {
  const data = getDB();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const token = req.headers.get('x-admin-token');

    if (token !== ADMIN_PASS) {
      return NextResponse.json({ error: 'دسترسی غیرمجاز است' }, { status: 401 });
    }

    const db = getDB();

    if (body.type === 'mod') {
      db.mods.unshift({ id: Date.now().toString(), ...body.data });
    } else if (body.type === 'socials') {
      db.socials = body.data;
    }

    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');

    return NextResponse.json({ success: true, db });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}