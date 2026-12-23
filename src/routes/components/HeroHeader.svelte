<script lang="ts">
	import Layers from '@lucide/svelte/icons/layers';
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
	import PackageOpen from '@lucide/svelte/icons/package-open';
	import { amiibos, collectedInfo, series, today } from '../../store';
	const latest = $derived(
		$amiibos
			.filter((a) => a.status === 'collected')
			.map((a) => a.collectedInfo?.collectDate ?? '')
			.sort()
			.at(-1)
	);
	const pending = $derived($amiibos.filter((a) => a.releaseDate > $today).length);
</script>

<section aria-label="收藏概览">
	<img
		class="art"
		alt=""
		fetchpriority="high"
		src="/images/zelda/kingdom-2560.webp"
		srcset="/images/zelda/kingdom-1280.webp 1280w, /images/zelda/kingdom-2560.webp 2560w, /images/zelda/kingdom.webp 4059w"
		sizes="(max-width: 700px) max(570px, 110vw), max(880px, 80vw)"
	/>
	<div class="wrap">
		<a href="#museum-panel">
			<div class="eyebrow">THE LEGEND OF ZELDA</div>
			<h1>Amiibo 收藏馆</h1>
			<div class="summary">
				<span>收藏进度 <b>{$collectedInfo.collectedNum}</b> / {$collectedInfo.totalNum}</span>
				<strong>{$collectedInfo.progressRate}%</strong>
			</div>
			<div class="track"><div style:width={$collectedInfo.progressRate + '%'}></div></div>
			<div class="meta">
				<span><Layers size={16} />{$series.length} 个系列</span>
				{#if pending}<span><PackageOpen size={16} />{pending} 待发布</span>{/if}
				{#if latest}<span><CalendarDays size={16} />最近收集 {latest}</span>{/if}
			</div>
		</a>
	</div>
</section>

<style>
	section {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		background: #faf7eb;
		border-bottom: 1px solid #ded8c5;
	}
	.art {
		position: absolute;
		z-index: -2;
		top: 50%;
		left: 74%;
		width: max(880px, 80vw);
		max-width: none;
		transform: translate(-62%, -33%);
	}
	section::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(90deg, #faf7eb 30%, #faf7ebe8 40%, transparent 58%);
	}
	a {
		display: block;
		width: min(405px, 40vw);
		padding: clamp(38px, 3.5vw, 62px) 0;
	}
	.eyebrow {
		display: flex;
		align-items: center;
		gap: 14px;
		color: #916f31;
		font: bold 12px Georgia;
		letter-spacing: 0.22em;
	}
	.eyebrow:after {
		content: '';
		width: 90px;
		height: 8px;
		background:
			linear-gradient(#bd9c59, #bd9c59) left center/100% 1px no-repeat,
			linear-gradient(45deg, #be9c55, #be9c55) right center/8px 8px no-repeat;
		clip-path: polygon(0 0, 91% 0, 91% 50%, 95% 0, 100% 50%, 95% 100%, 91% 50%, 91% 100%, 0 100%);
	}
	h1 {
		font: 700 clamp(38px, 4.3vw, 58px) / 1.16 var(--serif);
		color: #143f37;
		white-space: nowrap;
		letter-spacing: -0.025em;
		margin: 12px 0 24px;
	}
	.summary,
	.meta,
	.meta span {
		display: flex;
		align-items: center;
	}
	.summary {
		justify-content: space-between;
		color: #405852;
		font-weight: 500;
		font-size: 15px;
	}
	b,
	strong {
		color: var(--accent);
		font: bold 23px Georgia;
	}
	b {
		margin-left: 9px;
	}
	.track {
		background: #dfdfcc;
		border-radius: 6px;
		height: 7px;
		margin: 10px 0 20px;
	}
	.track div {
		background: var(--accent);
		height: 100%;
		border-radius: inherit;
		position: relative;
	}
	.track div:after {
		content: '';
		position: absolute;
		right: -5px;
		top: -2px;
		width: 11px;
		height: 11px;
		background: #ba9244;
		border: 2px solid ivory;
		transform: rotate(45deg);
		box-shadow: 0 0 0 1px #be9d58;
	}
	.meta {
		color: #51645c;
		font-size: 14px;
		flex-wrap: wrap;
		row-gap: 6px;
	}
	.meta span {
		gap: 7px;
	}
	.meta span + span {
		margin-left: 15px;
		border-left: 1px solid #c8c9b7;
		padding-left: 15px;
	}
	@media (max-width: 950px) {
		section::before {
			background: linear-gradient(90deg, #faf7eb 32%, #faf7ebe0 45%, transparent 66%);
		}
		a {
			width: 45vw;
		}
	}
	@media (max-width: 700px) {
		.art {
			width: max(570px, 110vw);
			left: 78%;
			top: 33%;
		}
		section::before {
			background:
				linear-gradient(0deg, #faf7eb 18%, #faf7ebe0 34%, transparent 56%),
				linear-gradient(90deg, #faf7eb 14%, #faf7ebda 37%, transparent 70%);
		}
		a {
			width: 100%;
			padding: 32px 0 20px;
		}
		h1 {
			font-size: clamp(29px, 9vw, 46px);
			margin: 9px 0 48px;
		}
		.eyebrow {
			font-size: 10px;
		}
		.eyebrow:after {
			display: none;
		}
		.meta {
			font-size: 12px;
		}
		.track {
			margin-bottom: 14px;
		}
	}
</style>
