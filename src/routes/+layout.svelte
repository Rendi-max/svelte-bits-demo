<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>StickCraft — Studio Pembuat Stiker (SvelteKit 3)</title>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
