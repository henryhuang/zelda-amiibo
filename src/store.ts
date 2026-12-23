import { derived, readable, writable } from 'svelte/store';

export const collectedInfo = writable<CollectedInfo>({
	progressRate: 0,
	collectedNum: 0,
	totalNum: 0,
	cost: 0
});

export const amiibos = writable<Amiibo[]>([]);

// 编号按完整图鉴的发售顺序生成，同日发售时按 ID 排序。
export const catalogNumbers = derived(amiibos, (items) => {
	const chronological = [...items].sort(
		(a, b) => a.releaseDate.localeCompare(b.releaseDate) || a.id.localeCompare(b.id, 'en')
	);
	return new Map(chronological.map((item, index) => [item.id, String(index + 1).padStart(3, '0')]));
});

export const series = writable<SeriesCollectingInfo[]>([]);

export const gallery = writable<Gallery>({
	toys: [],
	boxes: []
});

export const initStore = (
	collectedInfoInited: CollectedInfo,
	amiibosInited: Amiibo[],
	seriesInited: SeriesCollectingInfo[],
	imgEndpoint: string
) => {
	collectedInfo.set(collectedInfoInited);
	amiibos.set(amiibosInited);
	series.set(seriesInited);
	const toys = amiibosInited.map((amiibo) => ({
		id: amiibo.id,
		alt: amiibo.name,
		nameEn: amiibo.nameEn,
		src: `${imgEndpoint}/${amiibo.images.toy}`,
		collected: amiibo.status === 'collected'
	}));
	const boxes = amiibosInited.map((amiibo) => ({
		id: amiibo.id,
		alt: amiibo.name,
		nameEn: amiibo.nameEn,
		src: `${imgEndpoint}/${amiibo.images.box}`,
		collected: amiibo.status === 'collected'
	}));
	gallery.set({
		toys,
		boxes
	});
};

// 静态页面在浏览器加载时按本地日期更新发售状态。
const localDate = () => new Date().toLocaleDateString('sv-SE').replaceAll('-', '.');
export const today = readable(localDate(), (set) => {
	if (typeof window === 'undefined') return;
	set(localDate());
	const timer = window.setInterval(() => set(localDate()), 60000);
	return () => window.clearInterval(timer);
});
