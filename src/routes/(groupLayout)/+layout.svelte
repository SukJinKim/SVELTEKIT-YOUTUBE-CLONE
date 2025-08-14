<script lang="ts">
    import Sidebar from '$lib/components/Sidebar.svelte';

    let { children } = $props();
</script>

<div class="flex">
    <Sidebar/>
    <main class="md:ml-[74px] p-6 flex-1">
        {@render children?.()}
    </main>
</div>

