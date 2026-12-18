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

type ClickDoc = { _id: string; count: number };

// 링크 하나당 문서 하나: { _id: 링크 id, count: 클릭 수 }
export async function clicksCollection() {
  const client = await getMongoClient();
  return client.db().collection<ClickDoc>("clicks"); // DB 이름은 연결 주소의 /linknamu
}
