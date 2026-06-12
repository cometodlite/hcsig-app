'use client';

interface RankEntry {
  rank: number;
  uid: string;
  nickname: string | null;
  score: number;
  tier: string;
  level: number;
}

export default function RankingTable({
  rankings,
  tierColor,
}: {
  rankings: RankEntry[];
  tierColor: Record<string, string>;
}) {
  if (!rankings || rankings.length === 0) {
    return (
      <div className="text-center text-green-800 py-20">
        아직 랭킹 데이터가 없습니다.
      </div>
    );
  }

  return (
    <div className="border border-green-900 rounded-lg overflow-hidden">
      {/* 테이블 헤더 */}
      <div className="grid grid-cols-[3rem_1fr_6rem_7rem] gap-2 px-4 py-2 bg-green-950/30 text-green-700 text-xs tracking-widest border-b border-green-900">
        <div>#</div>
        <div>PLAYER</div>
        <div className="text-right">LV</div>
        <div className="text-right">SCORE</div>
      </div>

      {/* 랭킹 목록 */}
      {rankings.map((entry) => (
        <div
          key={entry.uid}
          className="grid grid-cols-[3rem_1fr_6rem_7rem] gap-2 px-4 py-3 border-b border-green-950 hover:bg-green-950/20 transition-colors"
        >
          <div className="text-green-700 text-sm font-bold">
            {entry.rank <= 3 ? ['🥇', '🥈', '🥉'][entry.rank - 1] : `#${entry.rank}`}
          </div>
          <div>
            <div className="text-green-400 text-sm">
              {entry.nickname ?? entry.uid.slice(0, 8) + '...'}
            </div>
            <div className={`text-xs ${tierColor[entry.tier] ?? 'text-gray-600'}`}>
              {entry.tier}
            </div>
          </div>
          <div className="text-right text-green-600 text-sm">Lv.{entry.level}</div>
          <div className="text-right text-green-300 text-sm font-bold">
            {entry.score.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
