<script lang="ts">
  // ─────────────────────────────────────────────────────────────
  // HCSiG Svelte 실험실 (LAB)
  //
  // 게임 코드의 원본은 별도 저장소에 있습니다:
  //   github.com/cometodlite/developer.hackingcode.simulation
  //   → 정식 서비스: https://hcsig.pages.dev
  //
  // 이 앱은 Svelte 점진 이전 실험용입니다. 게임 파일을 여기에
  // 복사하지 마세요 — 사본은 반드시 원본과 어긋나게 됩니다.
  //
  // $lib/components/ 의 EnergyBar·StatHud 는 향후 같은 문서에서
  // 게임과 함께 로드될 때를 위한 프로토타입입니다. iframe 경계는
  // CustomEvent 가 넘어가지 못하므로 postMessage 브리지가 생기기
  // 전까지는 연결하지 않습니다.
  // ─────────────────────────────────────────────────────────────
</script>

<div class="game-shell">
  <div class="lab-badge">SVELTE LAB · 정식 서비스는 hcsig.pages.dev</div>
  <iframe src="https://hcsig.pages.dev" title="HCSiG Game" class="game-frame" allow="autoplay"></iframe>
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
  .lab-badge {
    position: absolute;
    bottom: 8px;
    right: 12px;
    z-index: 10;
    font-family: monospace;
    font-size: 11px;
    color: #166534;
    background: rgba(0, 0, 0, 0.6);
    border: 1px solid #14321a;
    border-radius: 4px;
    padding: 3px 8px;
    pointer-events: none;
  }
</style>
