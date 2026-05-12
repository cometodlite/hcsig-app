// ═══════════════════════════════════════════════════════════════
// @hcsig/api-client  — 공유 Cloudflare Workers API 클라이언트
// Next.js (web) 와 SvelteKit (game) 양쪽에서 import 해서 사용
// ═══════════════════════════════════════════════════════════════

export const API_BASE = 'https://hcsig-api.hcsig.workers.dev';

export interface PlayerData {
  uid: string;
  nickname: string | null;
  email: string;
  level: number;
  exp: number;
  credits: number;
  cashBalance: number;
  energy: number;
  energyMax: number;
  cpuTier: number;
  gpuTier: number;
  coin: number;
  hackSuccessCount: number;
  scanCount: number;
  rankScore: number;
  language: string;
  items: Record<string, number>;
}

export interface RankEntry {
  rank: number;
  uid: string;
  nickname: string | null;
  score: number;
  tier: string;
  level: number;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  err?: string;
  code?: string;
}

// ── 인증 토큰 getter (환경별 주입) ───────────────────────────────────────
let _tokenGetter: (() => Promise<string | null>) | null = null;

export function setTokenGetter(fn: () => Promise<string | null>) {
  _tokenGetter = fn;
}

async function getToken(): Promise<string | null> {
  if (_tokenGetter) return _tokenGetter();
  return null;
}

// ── 기본 fetch 래퍼 ──────────────────────────────────────────────────────
async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = await getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    const res = await fetch(API_BASE + path, { ...options, headers });
    return (await res.json()) as ApiResponse<T>;
  } catch (e) {
    return { ok: false, err: (e as Error).message };
  }
}

// ── 플레이어 ─────────────────────────────────────────────────────────────
export const playerApi = {
  getMe: () =>
    apiFetch<PlayerData>('/api/player/me'),

  sync: (saveData: Record<string, unknown>) =>
    apiFetch<{ syncedAt: number; rankScore: number }>('/api/player/sync', {
      method: 'POST',
      body: JSON.stringify({ saveData }),
    }),

  setNickname: (nickname: string) =>
    apiFetch<{ nickname: string }>('/api/player/nickname', {
      method: 'POST',
      body: JSON.stringify({ nickname }),
    }),
};

// ── 게임 ─────────────────────────────────────────────────────────────────
export const gameApi = {
  hack: (params: {
    serverId: string;
    routeId?: string;
    mode?: 'normal' | 'risk' | 'extreme';
    codePower: number;
    syncLevel: number;
  }) =>
    apiFetch<{
      success: boolean;
      creditsGained: number;
      expGained: number;
      chancePct: number;
    }>('/api/game/hack', { method: 'POST', body: JSON.stringify(params) }),

  scan: () =>
    apiFetch<{ expGained: number }>('/api/game/scan', { method: 'POST', body: '{}' }),
};

// ── 랭킹 ─────────────────────────────────────────────────────────────────
export const rankApi = {
  getGlobal: (season = 1) =>
    apiFetch<{ rankings: RankEntry[]; season: number }>(
      `/api/rank/global?season=${season}`
    ),

  getMe: (season = 1) =>
    apiFetch<{ rank: number; score: number; tier: string }>(
      `/api/rank/me?season=${season}`
    ),
};

// ── 캐시/코드 ─────────────────────────────────────────────────────────────
export const cashApi = {
  redeem: (code: string) =>
    apiFetch<{ type: string; result: Record<string, number> }>(
      '/api/cash/redeem',
      { method: 'POST', body: JSON.stringify({ code }) }
    ),
};

// ── 마이그레이션 ──────────────────────────────────────────────────────────
export const migrateApi = {
  migrate: (saveData: Record<string, unknown>) =>
    apiFetch<{ migrated: boolean; uid: string }>('/api/migrate', {
      method: 'POST',
      body: JSON.stringify({ saveData }),
    }),
};
