import { MongoClient, type Collection } from "mongodb";

const DB_NAME = "linknamu";
const COLLECTION_NAME = "clicks";

/** clicks 컬렉션 문서: _id = 링크 id, count = 누적 클릭 수 */
export type ClickDoc = {
  _id: string;
  count: number;
};

/**
 * 요청 하나 동안만 쓰는 MongoDB 연결을 열고, 작업이 끝나면 닫습니다.
 *
 * Cloudflare Workers는 한 요청에서 연 소켓을 다른 요청에서 재사용할 수 없어서
 * 전역으로 클라이언트를 캐시하지 않고 요청마다 연결합니다.
 */
export async function withClicks<T>(
  fn: (clicks: Collection<ClickDoc>) => Promise<T>,
): Promise<T> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 1,
    serverSelectionTimeoutMS: 5000,
  });

  try {
    await client.connect();
    return await fn(client.db(DB_NAME).collection<ClickDoc>(COLLECTION_NAME));
  } finally {
    await client.close();
  }
}
