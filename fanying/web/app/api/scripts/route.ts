import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SCRIPTS_FILE = path.join(process.cwd(), 'data', 'scripts.json');

// 确保数据目录存在
function ensureDataDir() {
  const dataDir = path.dirname(SCRIPTS_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(SCRIPTS_FILE)) {
    fs.writeFileSync(SCRIPTS_FILE, JSON.stringify([]));
  }
}

// 获取所有剧本
export async function GET() {
  ensureDataDir();
  const scripts = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf-8'));
  return NextResponse.json(scripts);
}

// 创建新剧本
export async function POST(request: Request) {
  ensureDataDir();
  const newScript = await request.json();
  const scripts = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf-8'));
  
  const scriptWithId = {
    ...newScript,
    id: Date.now().toString(),
    content: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  scripts.push(scriptWithId);
  fs.writeFileSync(SCRIPTS_FILE, JSON.stringify(scripts, null, 2));
  
  return NextResponse.json(scriptWithId);
}

// 更新剧本
export async function PUT(request: Request) {
  ensureDataDir();
  const updateData = await request.json();
  let scripts = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf-8'));
  
  const index = scripts.findIndex((s: any) => s.id === updateData.id);
  if (index !== -1) {
    scripts[index] = {
      ...scripts[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    fs.writeFileSync(SCRIPTS_FILE, JSON.stringify(scripts, null, 2));
    return NextResponse.json(scripts[index]);
  }
  
  return NextResponse.json({ error: '剧本不存在' }, { status: 404 });
}

// 删除剧本
export async function DELETE(request: Request) {
  ensureDataDir();
  const { id } = await request.json();
  let scripts = JSON.parse(fs.readFileSync(SCRIPTS_FILE, 'utf-8'));
  scripts = scripts.filter((s: any) => s.id !== id);
  fs.writeFileSync(SCRIPTS_FILE, JSON.stringify(scripts, null, 2));
  
  return NextResponse.json({ success: true });
}
