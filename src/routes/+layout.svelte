<script lang="ts">
	import Header from "$lib/components/Header.svelte";
    import Sidebar from "$lib/components/Sidebar.svelte";
	import "../app.css";

	let { children } = $props();
</script>

<Header />
{@render children?.()}

<style lang="postcss">
  @reference "tailwindcss";
  :global(html) {
    background-color: theme(--color-gray-100);
  }
</style>
