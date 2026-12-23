<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import LayoutGrid from '@lucide/svelte/icons/layout-grid';
	import List from '@lucide/svelte/icons/list';
	import ArrowDownWideNarrow from '@lucide/svelte/icons/arrow-down-wide-narrow';
	import X from '@lucide/svelte/icons/x';
	import { amiibos, catalogNumbers, series } from '../../store';
	import HeroHeader from './HeroHeader.svelte';
	import Exhibit from './Exhibit.svelte';
	type Status = 'all' | 'missing' | NonNullable<Amiibo['status']>;
	interface Props {
		initialStatus?: Status;
		initialView?: 'grid' | 'list';
	}
	let { initialStatus = 'all', initialView = 'grid' }: Props = $props();
	let status = $state(initialStatus);
	let list = $state(initialView === 'list');
	let query = $state('');
	let group = $state('');
	const sortLabels: Record<string, string> = {
		release: '发售时间',
		collected: '收集时间',
		name: '名称',
		series: '系列'
	};
	let sort = $state('release');
	const labels: Record<string, string> = {
		'30th Anniversary': '30周年',
		'Breath of the Wild': '旷野之息',
		'Super Smash Bros.': '大乱斗',
		'Tears of the Kingdom': '王国之泪',
		'The Legend of Zelda': '塞尔达传说'
	};
	const filters: { key: Status; label: string }[] = [
		{ key: 'all', label: '全部' },
		{ key: 'collected', label: '已收集' },
		{ key: 'missing', label: '未收集' },
		{ key: 'in_transit', label: '在途' }
	];
	const matches = (a: Amiibo, key: Status) => key === 'all' || (a.status ?? 'missing') === key;
	const candidates = $derived.by(() => {
		const needle = query.trim().toLowerCase();
		return $amiibos.filter(
			(a) =>
				(!group || group === a.series) &&
				[a.name, a.nameEn, a.series, labels[a.series]].join(' ').toLowerCase().includes(needle)
		);
	});
	const visible = $derived.by(() => {
		const items = candidates.filter((a) => matches(a, status));
		switch (sort) {
			case 'name':
				return items.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
			case 'series':
				return items.sort((a, b) => a.series.localeCompare(b.series));
			case 'collected':
				return items.sort((a, b) =>
					(b.collectedInfo?.collectDate ?? '').localeCompare(a.collectedInfo?.collectDate ?? '')
				);
			default:
				return items;
		}
	});
</script>

<HeroHeader />
<section class="wrap" id="museum-panel" aria-label="Amiibo 图鉴">
	<div class="tools">
		<div class="tabs">
			{#each filters as filter (filter.key)}
				<button aria-pressed={status === filter.key} onclick={() => (status = filter.key)}
					>{filter.label}<small>{candidates.filter((a) => matches(a, filter.key)).length}</small
					></button
				>
			{/each}
		</div>
		<div class="controls">
			<label class="search"
				><Search size={18} /><input
					type="search"
					aria-label="搜索 Amiibo"
					placeholder="搜索 Amiibo..."
					bind:value={query}
				/>
				{#if query}<button aria-label="清空搜索" onclick={() => (query = '')}
						><X size={16} /></button
					>{/if}</label
			>
			<label class="series">
				<span>{labels[group] || group || '全部系列'}</span><ChevronDown size={15} />
				<select aria-label="系列" bind:value={group}>
					<option value="">全部系列</option>
					{#each $series as s (s.name)}<option value={s.name}
							>{labels[s.name] ?? s.name} · {s.collected}/{s.total} ({Math.round(
								(s.collected / s.total) * 100
							)}%)</option
						>{/each}
				</select>
			</label>
			<label
				><ArrowDownWideNarrow size={17} /><span>{sortLabels[sort]}</span><ChevronDown size={15} />
				<select aria-label="排序" bind:value={sort}>
					<option value="release">发售时间</option><option value="collected">收集时间</option
					><option value="name">名称</option><option value="series">系列</option>
				</select></label
			>
			<div class="views">
				<button aria-label="网格" aria-pressed={!list} onclick={() => (list = false)}
					><LayoutGrid size={18} /></button
				>
				<button aria-label="列表" aria-pressed={list} onclick={() => (list = true)}
					><List size={20} /></button
				>
			</div>
		</div>
	</div>
	<div class="catalog" class:list>
		{#each visible as item (item.id)}
			<Exhibit
				{item}
				{list}
				number={$catalogNumbers.get(item.id)}
				seriesName={labels[item.series] ?? item.series}
			/>
		{:else}
			<div class="empty">
				<p>没有符合条件的 Amiibo</p>
				<button
					onclick={() => {
						query = '';
						group = '';
						status = 'all';
					}}>清除筛选</button
				>
			</div>
		{/each}
	</div>
</section>

<style>
	.tools,
	.controls,
	.tabs,
	.views,
	label,
	button {
		display: flex;
		align-items: center;
	}
	.tools {
		justify-content: space-between;
		gap: 18px;
		flex-wrap: wrap;
		margin: 30px 0 24px;
	}
	.controls {
		gap: 10px;
		font-size: 14px;
		color: #465953;
	}
	.tabs {
		gap: clamp(16px, 2vw, 36px);
	}
	.tabs button {
		gap: 7px;
		font-size: 16px;
		font-weight: 550;
		color: #61706b;
		height: 42px;
		position: relative;
	}
	.tabs button[aria-pressed='true'],
	.tabs button:hover {
		color: var(--accent);
	}
	.tabs button[aria-pressed='true']:after {
		content: '';
		position: absolute;
		bottom: -3px;
		inset-inline: 0;
		height: 3px;
		background: currentColor;
		border-radius: 10px;
	}
	small {
		font: 600 12px/21px Arial;
		background: #e9ebe6;
		min-width: 22px;
		padding: 0 6px;
		border-radius: 12px;
	}
	[aria-pressed='true'] small {
		background: var(--accent);
		color: white;
	}
	label,
	.views {
		height: 40px;
		border: 1px solid #dddfd8;
		border-radius: 9px;
		background: white;
	}
	label {
		position: relative;
		gap: 9px;
		padding: 0 13px;
		white-space: nowrap;
	}
	label:focus-within {
		outline: 2px solid var(--accent);
	}
	select {
		position: absolute;
		inset: 0;
		width: 100%;
		opacity: 0;
	}
	.search {
		width: clamp(180px, 16vw, 280px);
		color: #7b8984;
	}
	input {
		min-width: 0;
		width: 100%;
		outline: none;
		color: #23463b;
	}
	input::-webkit-search-cancel-button {
		display: none;
	}
	.views {
		padding: 3px;
		gap: 2px;
	}
	.views button {
		width: 34px;
		height: 32px;
		justify-content: center;
		border-radius: 6px;
	}
	.views button[aria-pressed='true'] {
		background: var(--accent);
		color: white;
	}
	.catalog {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: clamp(14px, 1.45vw, 24px);
	}
	.catalog.list {
		grid-template-columns: 100%;
		gap: 12px;
	}
	.empty {
		grid-column: 1/-1;
		padding: 70px 0;
		text-align: center;
	}
	.empty button {
		margin: 18px auto;
		color: var(--accent);
		text-decoration: underline;
	}
	@media (max-width: 1190px) {
		.catalog {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
		.controls {
			flex: auto;
		}
		.search {
			flex: 1;
			min-width: 155px;
		}
	}
	@media (max-width: 950px) {
		.catalog {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
	@media (max-width: 700px) {
		.catalog {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 12px;
		}
		.tools {
			margin: 15px 0 16px;
		}
		.tabs {
			width: 100%;
			justify-content: space-between;
			gap: 4px;
		}
		.tabs button {
			font-size: 14px;
			gap: 4px;
		}
		small {
			font-size: 11px;
			min-width: 18px;
			padding: 0 4px;
		}
		.controls {
			display: grid;
			grid-template-columns: 1fr 1.1fr auto;
			gap: 8px;
			font-size: 13px;
			width: 100%;
		}
		.search {
			grid-column: 1/-1;
			width: 100%;
		}
		label {
			justify-content: center;
			gap: 4px;
			padding: 0 6px;
		}
		.search {
			padding: 0 10px;
			gap: 10px;
		}
	}
</style>
