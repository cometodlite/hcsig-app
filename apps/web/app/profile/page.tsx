// ═══════════════════════════════════════════════════════════════
// /profile  — 프로필 페이지 (클라이언트 컴포넌트)
// ═══════════════════════════════════════════════════════════════
import Link from 'next/link';
import ProfileClient from './ProfileClient';

export const metadata = { title: 'Profile · HCSiG' };

export default function ProfilePage() {
  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="text-green-700 hover:text-green-400 text-sm">
          ← BACK
        </Link>
        <div>
          <div className="text-green-700 text-xs tracking-widest">[ ACCOUNT ]</div>
          <h1 className="text-2xl font-bold text-green-400">MY PROFILE</h1>
        </div>
      </div>
      <ProfileClient />
    </div>
  );
}
