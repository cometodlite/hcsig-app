// ═══════════════════════════════════════════════════════════════
// /rank  — 글로벌 랭킹 페이지 (Next.js SSR + Client fetch)
// ═══════════════════════════════════════════════════════════════
import RankingTable from './RankingTable';
import Link from 'next/link';

export const metadata = { title: 'Global Ranking · HCSiG' };

// 서버에서 초기 데이터 가져오기 (SSR)
async function fetchRanking() {
  try {
    const res = await fetch(
      'https://hcsig-api.hcsig.workers.dev/api/rank/global?season=1',
      { next: { revalidate: 300 } } // 5분 캐시
    );
    const json = await res.json();
    return json.ok ? json.data : null;
  } catch {
    return null;
  }
}

const TIER_COLOR: Record<string, string> = {
  LEGEND:   'text-yellow-300',
  MASTER:   'text-purple-400',
  DIAMOND:  'text-cyan-400',
  PLATINUM: 'text-teal-400',
  GOLD:     'text-yellow-500',
  SILVER:   'text-gray-300',
  BRONZE:   'text-amber-600',
  IRON:     'text-gray-600',
};

export default async function RankPage() {
  const data = await fetchRanking();

  return (
    <div className="min-h-screen p-6 max-w-3xl mx-auto">
      {/* 헤더 */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="text-green-700 hover:text-green-400 text-sm">
          ← BACK
        </Link>
        <div>
          <div className="text-green-700 text-xs tracking-widest">[ GLOBAL ]</div>
          <h1 className="text-2xl font-bold text-green-400">RANKING</h1>
        </div>
      </div>

      {data ? (
        <RankingTable rankings={data.entries} tierColor={TIER_COLOR} />
      ) : (
        <div className="text-center text-green-800 py-20">
          랭킹 데이터를 불러올 수 없습니다.
        </div>
      )}
    </div>
  );
}
