<script lang="ts">
	import Footer from '#components/layout/Footer.svelte';
	import Navbar from '#components/layout/Navbar.svelte';
	import FeaturesSection from '#components/sections/FeaturesSection.svelte';
	import HeroSection from '#components/sections/HeroSection.svelte';
	import PresetsSection from '#components/sections/PresetsSection.svelte';
	import StickerPreviewSection from '#components/sections/StickerPreviewSection.svelte';
</script>

<div class="flex min-h-screen flex-col bg-surface text-slate-100">
	<Navbar />

	<main class="flex-1">
		<HeroSection />
		<StickerPreviewSection />
		<FeaturesSection />
		<PresetsSection />
	</main>

	<Footer />
</div>
