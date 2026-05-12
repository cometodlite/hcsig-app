<script lang="ts">
	let { children } = $props();
</script>

<svelte:head>
	<meta name="description" content="Hacking Code Simulation Game" />
</svelte:head>

{@render children()}
