<script lang="ts">
  // 게임의 hcsig:save 이벤트에서 에너지 값을 읽어 실시간 업데이트
  let energy    = $state(5);
  let energyMax = $state(5);

  function onSave(e: CustomEvent<{ saveData?: { state?: { energy?: number; energyMax?: number } } }>) {
    const s = e.detail?.saveData?.state;
    if (!s) return;
    if (typeof s.energy    === 'number') energy    = s.energy;
    if (typeof s.energyMax === 'number') energyMax = s.energyMax;
  }

  // 게임이 로드된 후 초기값 읽기
  function syncFromBridge() {
    const bridge = (window as unknown as { HCSIG_BRIDGE?: { getStateSummary?: () => { energy?: number; energyMax?: number } } }).HCSIG_BRIDGE;
    if (!bridge?.getStateSummary) return;
    const s = bridge.getStateSummary();
    if (typeof s.energy    === 'number') energy    = s.energy;
  }
</script>

<svelte:window on:hcsig:save={onSave} on:hcsig:ready={() => syncFromBridge()} />

<!-- 에너지 바 UI -->
<div class="svelte-energy-bar">
  {#each Array(energyMax) as _, i}
    <span class="pip" class:filled={i < energy}>●</span>
  {/each}
  <span class="label">{energy}/{energyMax}</span>
</div>

<style>
  .svelte-energy-bar {
    display: flex;
    align-items: center;
    gap: 3px;
    font-family: monospace;
    font-size: 14px;
  }
  .pip { color: #2d4a2d; transition: color 0.2s; }
  .pip.filled { color: #4ade80; }
  .label { color: #16a34a; font-size: 11px; margin-left: 4px; }
</style>
