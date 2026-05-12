<script lang="ts">
  interface Stats {
    level: number;
    credits: number;
    cashBalance: number;
    energy: number;
    energyMax: number;
    hackSuccessCount: number;
  }

  let stats = $state<Stats>({
    level: 1,
    credits: 0,
    cashBalance: 0,
    energy: 5,
    energyMax: 5,
    hackSuccessCount: 0,
  });

  function onSave(e: CustomEvent<{ saveData?: { state?: Partial<Stats> } }>) {
    const s = e.detail?.saveData?.state;
    if (!s) return;
    stats = {
      level:            s.level            ?? stats.level,
      credits:          s.credits          ?? stats.credits,
      cashBalance:      s.cashBalance      ?? stats.cashBalance,
      energy:           s.energy           ?? stats.energy,
      energyMax:        s.energyMax        ?? stats.energyMax,
      hackSuccessCount: s.hackSuccessCount ?? stats.hackSuccessCount,
    };
  }
</script>

<svelte:window on:hcsig:save={onSave} />

<div class="stat-hud">
  <div class="row"><span class="lbl">LV</span><span class="val">{stats.level}</span></div>
  <div class="row"><span class="lbl">CR</span><span class="val">{stats.credits.toLocaleString()}</span></div>
  <div class="row"><span class="lbl">CASH</span><span class="val cash">{stats.cashBalance.toLocaleString()} C</span></div>
  <div class="row">
    <span class="lbl">EN</span>
    <span class="val">{stats.energy}/{stats.energyMax}</span>
  </div>
  <div class="row"><span class="lbl">HACK</span><span class="val">{stats.hackSuccessCount}</span></div>
</div>

<style>
  .stat-hud {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-family: monospace;
    font-size: 13px;
  }
  .row { display: flex; justify-content: space-between; gap: 12px; }
  .lbl { color: #166534; }
  .val { color: #4ade80; font-weight: bold; }
  .cash { color: #fcd34d; }
</style>
