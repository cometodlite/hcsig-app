import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-12 px-6">
      {/* 타이틀 */}
      <div className="text-center space-y-3">
        <div className="text-green-500 text-sm tracking-widest uppercase">
          [ SYSTEM ONLINE ]
        </div>
        <h1 className="text-5xl font-bold text-green-400 tracking-tight">
          HCSiG
        </h1>
        <p className="text-green-600 text-lg">
          Hacking Code Simulation Game
        </p>
      </div>

      {/* 터미널 박스 */}
      <div className="border border-green-800 rounded-lg p-6 w-full max-w-md space-y-2 bg-black/50">
        <div className="text-green-700 text-xs mb-4">&gt; SELECT MODE_</div>
        <NavButton href="https://hcsig.pages.dev" external>
          ▶ PLAY NOW
        </NavButton>
        <NavButton href="/rank">
          ◆ GLOBAL RANKING
        </NavButton>
        <NavButton href="/profile">
          ◈ MY PROFILE
        </NavButton>
        <NavButton href="/shop">
          ◉ CASH SHOP
        </NavButton>
      </div>

      {/* 하단 */}
      <div className="text-green-900 text-xs text-center">
        v3.0.2 · Cloudflare Workers + D1 · Firebase Auth
      </div>
    </main>
  );
}

function NavButton({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls =
    'block w-full text-left px-4 py-3 border border-green-900 rounded ' +
    'hover:border-green-400 hover:bg-green-950 hover:text-green-300 ' +
    'transition-all duration-150 text-green-500';

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
