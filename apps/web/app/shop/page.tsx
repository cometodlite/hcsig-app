// ═══════════════════════════════════════════════════════════════
// /shop  — 캐시샵 페이지 (Next.js)
// 실제 구매는 게임 내부에서 처리, 여기선 정보 표시 + 코드 교환
// ═══════════════════════════════════════════════════════════════
import Link from 'next/link';
import RedeemForm from './RedeemForm';

export const metadata = { title: 'Cash Shop · HCSiG' };

const CASH_ITEMS = [
  { id: 'energyPack',         name: '에너지 팩',      price: 50,   icon: '⚡', desc: '에너지 +3 즉시 충전' },
  { id: 'timeSwap2h',         name: '타임 스왑 2H',   price: 80,   icon: '⏱', desc: '냉각 2시간 단축' },
  { id: 'timeSwap5h',         name: '타임 스왑 5H',   price: 180,  icon: '⏱', desc: '냉각 5시간 단축' },
  { id: 'timeSwap10h',        name: '타임 스왑 10H',  price: 300,  icon: '⏱', desc: '냉각 10시간 단축' },
  { id: 'coin',               name: '코인 팩',         price: 100,  icon: '🪙', desc: '코인 +50' },
  { id: 'zeroDayVulnerability', name: '제로데이 버그', price: 500,  icon: '🐛', desc: '특수 취약점 1회' },
  { id: 'codeProtection',     name: '코드 보호막',     price: 200,  icon: '🛡', desc: '코드 파괴 1회 방어' },
  { id: 'rankBooster',        name: '랭킹 부스터',     price: 400,  icon: '🚀', desc: '랭킹 점수 1.5× (24h)' },
  { id: 'expBooster',         name: 'EXP 부스터',      price: 350,  icon: '✨', desc: '경험치 2× (24h)' },
];

export default function ShopPage() {
  return (
    <div className="min-h-screen p-6 max-w-3xl mx-auto">
      {/* 헤더 */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="text-green-700 hover:text-green-400 text-sm">
          ← BACK
        </Link>
        <div>
          <div className="text-green-700 text-xs tracking-widest">[ STORE ]</div>
          <h1 className="text-2xl font-bold text-green-400">CASH SHOP</h1>
        </div>
      </div>

      {/* 코드 교환 */}
      <div className="border border-green-800 rounded-lg p-4 mb-8 bg-green-950/10">
        <div className="text-green-600 text-xs tracking-widest mb-3">▶ REDEEM CODE</div>
        <RedeemForm />
      </div>

      {/* 안내 */}
      <div className="text-green-700 text-xs mb-4">
        아래 아이템은 게임 내 캐시샵에서 구매할 수 있습니다.
      </div>

      {/* 아이템 그리드 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CASH_ITEMS.map((item) => (
          <div
            key={item.id}
            className="border border-green-900 rounded-lg p-4 bg-black/40 hover:border-green-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <div className="text-green-400 text-sm font-bold">{item.name}</div>
                <div className="text-green-700 text-xs">{item.desc}</div>
              </div>
              <div className="text-yellow-400 text-sm font-bold">
                {item.price} C
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
