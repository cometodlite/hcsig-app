'use client';

import { useState } from 'react';

export default function RedeemForm() {
  const [code, setCode]     = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus('loading');
    setMessage('');

    try {
      // 코드 교환은 게임 페이지(인증 토큰 필요)에서만 실제 처리 가능
      // 여기선 안내 메시지 표시
      setStatus('err');
      setMessage('코드 교환은 게임 내 캐시샵에서 진행해 주세요 (로그인 필요).');
    } catch {
      setStatus('err');
      setMessage('오류가 발생했습니다.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        placeholder="HCSIG-XXXX-XXXXXX"
        className="flex-1 bg-black border border-green-800 rounded px-3 py-2 text-green-400 text-sm placeholder-green-900 focus:outline-none focus:border-green-500"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-4 py-2 bg-green-900 hover:bg-green-800 text-green-300 rounded text-sm transition-colors disabled:opacity-50"
      >
        {status === 'loading' ? '...' : 'REDEEM'}
      </button>

      {message && (
        <div
          className={`mt-2 text-xs ${status === 'ok' ? 'text-green-400' : 'text-red-500'}`}
        >
          {message}
        </div>
      )}
    </form>
  );
}
