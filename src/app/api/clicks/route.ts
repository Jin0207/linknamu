import { links } from "@/data/profile";
import { withClicks } from "@/lib/mongodb";

// 클릭 수는 매 요청마다 DB에서 새로 읽어야 하므로 캐시하지 않음
export const dynamic = "force-dynamic";

const linkIds = new Set(links.map((link) => link.id));

/** GET /api/clicks → { counts: { [linkId]: number } } */
export async function GET() {
  try {
    const docs = await withClicks((clicks) =>
      clicks.find({ _id: { $in: [...linkIds] } }).toArray(),
    );

    // DB에 아직 없는 링크는 0회
    const counts: Record<string, number> = {};
    for (const id of linkIds) counts[id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(
      { counts },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** POST /api/clicks  body: { id: string } → { id, count } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크 id만 허용 (임의의 문서가 생기지 않도록)
  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const doc = await withClicks((clicks) =>
      clicks.findOneAndUpdate(
        { _id: id },
        { $inc: { count: 1 } },
        { upsert: true, returnDocument: "after" },
      ),
    );

    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 증가 실패", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
