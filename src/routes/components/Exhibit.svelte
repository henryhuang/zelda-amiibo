<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import CircleDashed from '@lucide/svelte/icons/circle-dashed';
	import Truck from '@lucide/svelte/icons/truck';
	import X from '@lucide/svelte/icons/x';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { CONFIG } from '$lib/config';
	import { formatDate } from '$lib/utils/commonUtil';
	let {
		item,
		number,
		seriesName,
		list
	}: { item: Amiibo; number?: string; seriesName: string; list: boolean } = $props();
	let dialog: HTMLDialogElement;
	const image = $derived(CONFIG.AMIIBO_IMG_ENDPOINT + '/' + item.images.toy);
</script>

{#snippet status()}
	<span
		class="badge"
		class:owned={item.status === 'collected'}
		class:transit={item.status === 'in_transit'}
	>
		{#if item.status === 'collected'}<Check
				size={14}
				strokeWidth={2.5}
			/>已收集{:else if item.status === 'in_transit'}<Truck size={14} />在途{:else}<CircleDashed
				size={13}
			/>未收集{/if}
	</span>
{/snippet}
{#snippet details()}
	<span class="description">{item.description}</span>
	<span class="info">{item.series} · 发售于 {formatDate(item.releaseDate)}</span>
	{#if item.collectedInfo}
		<span class="cost"
			>{#if item.collectedInfo.collectDate}收集于 {formatDate(item.collectedInfo.collectDate)} ·
			{/if}¥{item.collectedInfo.price}</span
		>
	{/if}
{/snippet}
<button
	class="card"
	class:list
	class:missing={!item.status}
	id={item.id}
	aria-haspopup="dialog"
	onclick={() => dialog.showModal()}
>
	<span class="top"><small>No. {number}</small>{@render status()}</span>
	<span class="picture"><img src={image} alt="" loading="lazy" /></span>
	<span class="copy">
		<strong>{item.name}</strong>
		{#if item.nameEn}<span class="en">{item.nameEn}</span>{/if}
		{#if list}{@render details()}{:else}<span class="series">{seriesName}</span>{/if}
	</span>
</button>
<dialog bind:this={dialog} aria-label={item.name} closedby="any">
	<button class="close" aria-label="关闭" onclick={() => dialog.close()}><X size={20} /></button>
	{@render status()}
	<img src={image} alt={item.name} loading="lazy" />
	<h2>{item.name}</h2>
	<span class="en">{item.nameEn ?? ''}</span>
	{@render details()}
	<a href={item.detail} target="_blank" rel="noreferrer"
		>任天堂官网详情 <ArrowUpRight size={16} /></a
	>
</dialog>

<style>
	.card {
		display: flex;
		flex-direction: column;
		position: relative;
		background: white;
		border: 1px solid #e3e4db;
		border-radius: 16px;
		box-shadow: 0 3px 8px #35413605;
		text-align: center;
		transition:
			box-shadow 0.2s,
			border-color 0.2s;
		overflow: hidden;
		scroll-margin: 20px;
	}
	.card:hover,
	.card:target {
		border-color: #85b7a7;
		box-shadow: 0 8px 24px #1f584014;
	}
	.missing::after {
		content: '';
		position: absolute;
		inset: 0;
		background: rgb(82 120 107 / 15%);
		pointer-events: none;
	}
	.missing .copy {
		z-index: 1;
	}
	.missing .badge {
		background: #ffffffcf;
		color: #455d55;
	}
	.missing .en,
	.missing .info {
		color: #53665f;
	}
	.missing small,
	.missing .series {
		color: #785e2e;
	}
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px 16px 0;
		width: 100%;
		z-index: 1;
	}
	small {
		color: #967738;
		font: 600 13px Georgia;
		letter-spacing: 0.045em;
	}
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		border-radius: 16px;
		padding: 4px 9px;
		color: #656d69;
		background: #f0f1ed;
		font-size: 12px;
		font-weight: 550;
		line-height: 17px;
	}
	.owned {
		color: #10705a;
		background: #e3f4ed;
	}
	.transit {
		color: #905115;
		background: #fff0d6;
	}
	.picture {
		display: block;
		width: 100%;
		aspect-ratio: 1.23;
		position: relative;
		overflow: hidden;
	}
	.picture img {
		position: absolute;
		width: 100%;
		height: 100%;
		top: 0;
		object-fit: cover;
	}
	.copy {
		display: block;
		width: 100%;
		padding: 4px 10px 20px;
	}
	strong,
	h2 {
		display: block;
		font-size: 18px;
		line-height: 1.4;
		font-weight: 650;
	}
	.en {
		display: block;
		color: #727e79;
		font: 15px/1.4 Georgia;
		margin-top: 4px;
	}
	.series {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: #8e7137;
		font-size: 12px;
		margin-top: 14px;
	}
	.series:before,
	.series:after {
		content: '';
		height: 1px;
		width: 21px;
		background: #e4d8bc;
	}
	.list {
		flex-direction: row;
		align-items: center;
		text-align: left;
	}
	.list .top {
		position: absolute;
		right: 0;
		top: 0;
		width: auto;
	}
	.list small {
		display: none;
	}
	.list .picture {
		flex: none;
		width: 170px;
	}
	.list .copy {
		padding: 20px 24px 20px 0;
	}
	.list strong {
		padding-right: 80px;
	}
	.description,
	.info,
	.cost {
		display: block;
		font-size: 14px;
		line-height: 1.8;
		margin-top: 10px;
	}
	.info,
	.cost {
		font-size: 13px;
		color: #67736e;
	}
	.cost {
		color: var(--accent);
		margin-top: 3px;
	}
	dialog {
		position: fixed;
		margin: auto;
		padding: 26px 30px 30px;
		border-radius: 18px;
		width: min(92vw, 470px);
		max-height: 90dvh;
		color: inherit;
	}
	dialog::backdrop {
		background: #102d28a8;
	}
	.close {
		position: absolute;
		right: 18px;
		top: 18px;
		padding: 8px;
	}
	dialog img {
		width: 100%;
		max-height: 33vh;
		object-fit: contain;
	}
	h2 {
		font-size: 24px;
	}
	a {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 8px;
		background: var(--accent);
		color: white;
		border-radius: 8px;
		padding: 12px;
		margin-top: 20px;
		font-size: 14px;
	}
	@media (max-width: 700px) {
		.top {
			padding: 10px 9px 0;
		}
		small {
			font-size: 11px;
		}
		.badge {
			font-size: 11px;
			padding: 3px 6px;
			gap: 3px;
		}
		strong {
			font-size: 15px;
		}
		.en {
			font-size: 13px;
		}
		.copy {
			padding: 5px 6px 12px;
		}
		.list .picture {
			width: 26%;
		}
		.list .copy {
			padding: 14px 10px 14px 0;
		}
		.list strong {
			padding-right: 65px;
		}
		.description,
		.info,
		.cost {
			font-size: 12px;
		}
	}
</style>
