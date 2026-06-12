'use client';

import { useEffect, useState } from 'react';

interface PlayerData {
  uid: string;
  nickname: string | null;
  level: number;
  exp: number;
  credits: number;
  cashBalance: number;
  energy: number;
  energyMax: number;
  hackSuccessCount: number;
  rankScore: number;
  language: string;
}

const STAT_ROWS = [
  { key: 'level',            label: 'LEVEL' },
  { key: 'exp',              label: 'EXP' },
  { key: 'credits',          label: 'CREDITS' },
  { key: 'cashBalance',      label: 'CASH' },
  { key: 'energy',           label: 'ENERGY' },
  { key: 'hackSuccessCount', label: 'HACK SUCCESS' },
  { key: 'rankScore',        label: 'RANK SCORE' },
] as const;

export default function ProfileClient() {
  const [player, setPlayer] = useState<PlayerData | null>(null);
  const [error, setError]   = useState('');

  useEffect(() => {
    // 게임 페이지(hcsig.pages.dev)에서 postMessage로 받거나
    // 직접 API 호출 (인증 토큰 없이는 게스트 모드)
    setError('프로필을 보려면 게임에 로그인 후 이 페이지를 방문하세요.');
  }, []);

  if (error) {
    return (
      <div className="border border-green-900 rounded-lg p-6 text-center space-y-4">
        <div className="text-green-700 text-sm">{error}</div>
        <a
          href="https://hcsig.pages.dev"
          className="inline-block px-4 py-2 border border-green-800 rounded hover:border-green-500 text-green-500 text-sm transition-colors"
        >
          ▶ 게임으로 이동
        </a>
      </div>
    );
  }

  if (!player) {
    return <div className="text-green-800 text-sm animate-pulse">로딩 중...</div>;
  }

  return (
    <div className="space-y-4">
      {/* 닉네임 카드 */}
      <div className="border border-green-800 rounded-lg p-4 bg-green-950/10">
        <div className="text-green-600 text-xs tracking-widest mb-1">PLAYER</div>
        <div className="text-green-300 text-xl font-bold">
          {player.nickname ?? player.uid.slice(0, 12) + '...'}
        </div>
      </div>

      {/* 스탯 */}
      <div className="border border-green-900 rounded-lg overflow-hidden">
        {STAT_ROWS.map(({ key, label }) => (
          <div
            key={key}
            className="flex justify-between px-4 py-3 border-b border-green-950 last:border-0"
          >
            <div className="text-green-700 text-xs tracking-widest">{label}</div>
            <div className="text-green-400 text-sm font-bold">
              {(player[key] as number).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
