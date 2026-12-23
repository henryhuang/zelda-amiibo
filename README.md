# Zelda Amiibo Collecting

一个用于展示和记录塞尔达系列 Amiibo 收藏进度的静态网站。

线上地址：[https://zelda-amiibo.cnhalo.com](https://zelda-amiibo.cnhalo.com/)

![Zelda Amiibos](./zelda-amiibos.jpeg)

## 功能概览

- 展示塞尔达相关 Amiibo 图库。
- 在收集页查看总收集进度、已收集数量和累计花费。
- 按 Amiibo 系列筛选卡片。
- 只查看已收集 Amiibo，并按收集日期倒序展示。
- 点击图库图片可跳转到对应 Amiibo 的收集卡片。
- 在收集页导出当前收藏数据备份。

## 技术栈

- SvelteKit 2 / Svelte 5
- Vite 7
- TypeScript
- Tailwind CSS 4
- Flowbite Svelte
- Static adapter

## 快速开始

```bash
npm install
npm run dev
```

开发服务默认由 Vite 启动，脚本中开启了 `--host 0.0.0.0`。

## 环境变量

项目通过环境变量配置 Amiibo 图片资源地址：

```bash
VITE_AMIIBO_IMG_ENDPOINT=https://your-image-host.example.com
```

未配置该变量时，默认使用项目内的 `static/images/amiibo` 图片。

## 常用命令

```bash
npm run dev       # 启动开发服务
npm run build     # 构建静态站点
npm run preview   # 预览构建产物
npm run check     # Svelte/TypeScript 检查
npm run lint      # Prettier + ESLint 检查
npm run format    # 格式化代码
```

## 文档

- [项目说明](./docs/PROJECT.md)
- [数据维护指南](./docs/DATA.md)

## 游戏画面来源

`static/images/zelda/` 中的素材来自任天堂官网和 RPG Site 收录的宣传原画，© Nintendo。本项目为非官方收藏图鉴。

| 本地文件       | 用途                 | 素材来源                                                                                                                                                                                                        |
| -------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| kingdom\*.webp | 收藏馆横幅           | [《王国之泪》主视觉原画](https://images.rpgsite.net/image/da49c9a1/117806/original/TLOZ-Tears-of-the-Kingdom_Key-Visual.jpg)，4059 × 4051，另提供 1280 和 2560 像素宽的版本                                     |
| glide.jpg      | 《王国之泪》掉落入口 | [任天堂《王国之泪》游戏截图 09](https://www.nintendo.com/eu/media/images/06_screenshots/games_5/nintendo_switch_6/nswitch_thelegendofzeldatearsofthekingdom_1/NSwitch_TheLegendOfZeldaTearsOfTheKingdom_09.jpg) |
| field.jpg      | 随机抽取卡背         | [任天堂《王国之泪》游戏截图 13](https://www.nintendo.com/eu/media/images/06_screenshots/games_5/nintendo_switch_6/nswitch_thelegendofzeldatearsofthekingdom_1/NSwitch_TheLegendOfZeldaTearsOfTheKingdom_13.jpg) |
| wild.jpg       | 《旷野之息》掉落入口 | [《旷野之息》官网主视觉](https://www.nintendo.com/jp/zelda/botw/assets/img/top/top_visual.jpg)                                                                                                                  |
