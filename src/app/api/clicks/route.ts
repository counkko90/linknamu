import { NextResponse } from "next/server";
import { clicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic"; // 항상 최신 값을 읽음 (캐시 안 함)

const linkIds = new Set(profile.links.map((l) => l.id));

// 모든 링크의 클릭 수를 한 번에: { counts: { github: 42, ... } }
export async function GET() {
  try {
    const docs = await (await clicksCollection()).find({}).toArray();
    const counts: Record<string, number> = {};
    for (const d of docs) if (linkIds.has(d._id)) counts[d._id] = d.count;
    return NextResponse.json({ counts });
  } catch (e) {
    console.error("클릭 수 조회 실패", e);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// 링크 하나의 클릭 수 +1: body { id: "github" }
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const id = body?.id;
  if (typeof id !== "string" || !linkIds.has(id)) {
    return NextResponse.json({ error: "없는 링크입니다." }, { status: 400 });
  }
  try {
    const doc = await (await clicksCollection()).findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (e) {
    console.error("클릭 수 저장 실패", e);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
