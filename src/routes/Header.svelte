<script lang="ts">
	import { page } from '$app/state';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import Gift from '@lucide/svelte/icons/gift';
	import Shuffle from '@lucide/svelte/icons/shuffle';
	import Download from '@lucide/svelte/icons/download';
	import { collectedInfo } from '../store';
	import { downloadBackup } from '$lib/utils/commonUtil';
	let { title }: { title?: string } = $props();
	const links = [
		{ href: '/', label: '收藏图鉴', icon: BookOpen },
		{ href: '/rewards/', label: '游戏掉落', icon: Gift },
		{ href: '/random/', label: '随机抽取', icon: Shuffle }
	];
	const active = $derived(
		links.find((link) => link.href !== '/' && page.url.pathname.startsWith(link.href)) ?? links[0]
	);
</script>

<svelte:head><title>{title || '塞尔达 Amiibo 收藏馆'}</title></svelte:head>
<header>
	<div class="wrap">
		<a class="brand" href="/"><img src="/triforce.svg" alt="" width="35" />塞尔达传说</a>
		<nav aria-label="主导航">
			{#each links as link (link.href)}
				<a href={link.href} aria-current={active === link ? 'page' : undefined}
					><link.icon size={18} />{link.label}</a
				>
			{/each}
		</nav>
		<button onclick={() => downloadBackup($collectedInfo)}><Download size={16} />导出备份</button>
	</div>
</header>

<style>
	header {
		background: #fffef9;
		border-bottom: 1px solid #e7e4d7;
	}
	.wrap {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		min-height: 72px;
	}
	a,
	button,
	nav {
		display: flex;
		align-items: center;
		gap: 9px;
	}
	.brand {
		font: bold 23px var(--serif);
		letter-spacing: 0.06em;
		gap: 13px;
		color: #174c43;
	}
	nav {
		gap: clamp(24px, 3.4vw, 60px);
		align-self: stretch;
	}
	nav a {
		position: relative;
		height: 100%;
		color: #53605c;
		font-weight: 550;
		font-size: 15px;
	}
	nav a[aria-current],
	a:hover,
	button:hover {
		color: var(--accent);
	}
	nav a[aria-current]::after {
		content: '';
		position: absolute;
		bottom: 0;
		inset-inline: 0;
		height: 3px;
		background: currentColor;
	}
	button {
		justify-self: end;
		padding: 9px 16px;
		border-radius: 8px;
		border: 1px solid #dcded4;
		font-size: 14px;
		color: #375b53;
	}
	@media (max-width: 800px) {
		.wrap {
			grid-template-columns: 1fr auto;
		}
		.brand {
			font-size: 19px;
			height: 58px;
		}
		img {
			width: 28px;
		}
		button {
			font-size: 12px;
			padding: 7px 10px;
		}
		nav {
			grid-row: 2;
			grid-column: 1/-1;
			justify-content: space-between;
			gap: 0;
			height: 44px;
		}
		nav a {
			font-size: 14px;
			gap: 6px;
		}
	}
</style>
