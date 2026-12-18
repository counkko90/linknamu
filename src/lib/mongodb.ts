import { MongoClient } from "mongodb";

// 개발 중 코드가 다시 로드될 때마다 새 연결이 생기지 않도록 전역에 한 번만 만들어 둡니다.
const globalForMongo = globalThis as unknown as { _mongoClientPromise?: Promise<MongoClient> };

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local을 확인해 주세요.");

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

// 연결 주소에 DB 이름이 없으면 드라이버가 "test" DB를 쓰므로, 이름을 직접 지정합니다.
const DB_NAME = "linknamu";

type ClickDoc = { _id: string; count: number };

// 링크 하나당 문서 하나: { _id: 링크 id, count: 클릭 수 }
export async function clicksCollection() {
  const client = await getMongoClient();
  return client.db(DB_NAME).collection<ClickDoc>("clicks");
}
