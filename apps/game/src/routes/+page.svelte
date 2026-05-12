<script lang="ts">
  import { onMount } from 'svelte';
  import EnergyBar from '$lib/components/EnergyBar.svelte';
  import StatHud from '$lib/components/StatHud.svelte';

  // 게임 코어 JS가 app.html의 <script> 태그로 로드됨
  // onMount에서 기존 game-root div에 게임 DOM을 마운트
  let gameReady = $state(false);

  onMount(() => {
    // 기존 게임이 hcsig:ready 이벤트를 발생시키면 준비 완료
    const handler = () => { gameReady = true; };
    window.addEventListener('hcsig:ready', handler, { once: true });
    // 3초 후에도 안 뜨면 강제 표시 (fallback)
    setTimeout(() => { gameReady = true; }, 3000);
    return () => window.removeEventListener('hcsig:ready', handler);
  });
</script>

<!--
  ─────────────────────────────────────────────────────────────
  HCSiG Game Shell (SvelteKit)

  구조:
  ┌─ svelte-overlay (Svelte HUD) ─────────────────────────────┐
  │  EnergyBar, StatHud 등 Svelte 컴포넌트                      │
  └───────────────────────────────────────────────────────────┘
  ┌─ game-root (기존 JS가 여기 DOM 조작) ─────────────────────┐
  │  app-core.js / app-ui.js 가 이 영역을 직접 렌더링          │
  └───────────────────────────────────────────────────────────┘

  현재는 기존 hcsig.pages.dev 게임을 iframe으로 임베드.
  Svelte 컴포넌트는 postMessage로 게임 상태를 수신.
  (점진적 마이그레이션 — 단계별로 Svelte로 교체 예정)
  ─────────────────────────────────────────────────────────────
-->

<div class="game-shell">
  <!-- Svelte HUD 오버레이 (게임 위에 떠있는 UI) -->
  <div class="svelte-hud" class:visible={gameReady}>
    <div class="hud-energy">
      <EnergyBar />
    </div>
    <div class="hud-stats">
      <StatHud />
    </div>
  </div>

  <!-- 기존 게임 iframe (현재 단계) -->
  <iframe
    src="https://hcsig.pages.dev"
    title="HCSiG Game"
    class="game-frame"
    allow="autoplay"
  ></iframe>
</div>

<style>
  .game-shell {
    position: relative;
    width: 100%;
    height: 100vh;
    background: #000;
    overflow: hidden;
  }

  .game-frame {
    width: 100%;
    height: 100%;
    border: none;
  }

  /* Svelte HUD — 게임 위에 오버레이 (포인터 이벤트 없음) */
  .svelte-hud {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 100;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid #1a3a1a;
    border-radius: 6px;
    padding: 10px 14px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s;
  }
  .svelte-hud.visible { opacity: 1; }

  :global(.hud-energy) { border-bottom: 1px solid #1a2a1a; padding-bottom: 6px; }
  :global(.hud-stats)  { padding-top: 2px; }
</style>
