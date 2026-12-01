# DSH Sticky Notes · 便签墙

一个 DeepSeek Harness（DSH）侧边栏便签插件：彩色便签、等大卡片网格、待办清单、搜索、拖动排序、本地持久化，以及**不受主题皮肤插件影响**的全屏编辑器。

A sticky-note wall plugin for the DeepSeek Harness sidebar — colorful notes, a uniform card grid, to-do lists, search, drag-to-reorder, local persistence, and a **skin-plugin-proof** full-screen editor.

## 特性 · Features

- **等大比例网格**：列宽自适应、行高统一（`grid-auto-rows`），内容多少都不破坏对齐。
- **卡片内独立滚动**：长文本 / 长待办在便签内部滚动，不再撑高卡片。
- **全屏编辑**：原生 `<dialog>` + `showModal()`，渲染在浏览器 top layer，不受祖先 `transform` / `backdrop-filter` / `overflow` 包含块影响，也不与皮肤插件抢层级。
- **主题兼容**：全部色值为宿主设计令牌（`--dsw-alias-*`），随亮/暗主题与皮肤插件自动适配。
- **待办模式**：勾选、拖动排序、键盘（上下方向键）换位、完成进度。
- **其他**：置顶、五色便签、搜索、拖动交换位置、`localStorage` 本地持久化、中英双语。

## 安装 · Install

本插件以本地 link 方式挂载到某个 DSH profile：

```bash
# 1) 克隆
git clone https://github.com/id7869/dsh-sticky-notes.git

# 2) 装进 profile（示例为 desktop；终端会话通常用 web）
dsh plugin --profile desktop add link:<克隆目录的绝对路径>
```

安装后重启 DSH 客户端，即可在左侧栏看到「便签墙」入口。

## 兼容性 · Compatibility

| 项目 | 说明 |
| --- | --- |
| DeepSeek Harness | 已在 `0.2.2-rc.5`（桌面端，Electron 44）验证 |
| 主题皮肤插件 | 已验证与 `dsh-dream-skin` 共存：全屏编辑器覆盖整个视口 |
| 数据 | 便签保存在浏览器 `localStorage`（键 `dsh-sticky-notes:v1`），升级不迁移、不丢失 |

## 更新日志 · Changelog

### 1.4.0

- 便签改为**等大卡片**：统一行高 + 卡片内滚动，长内容不再破坏网格。
- 全屏编辑改用原生 `<dialog>`（top layer），修复与主题皮肤插件叠加时全屏被裁剪、层级错乱、只覆盖局部区域的问题。
- 全屏面改用宿主对话框令牌 `--dsw-alias-bg-layer-2`，与原生弹窗观感一致；新增便签色点、Esc 提示与标题栏分隔线。
- 打开时自动聚焦标题并选中末尾、关闭后焦点复原、打开期间锁定页面滚动。

### 1.3.0 及更早

- 便签墙基础能力：文本/待办双模式、置顶、五色、搜索、拖动交换、本地持久化、中英双语。

## 目录结构 · Layout

```
client.js           # 浏览器半边：便签墙 UI（注入 main 与 sidebar.panellist 插槽）
index.js            # 宿主半边（当前为空实现）
cordis.patch.yml    # 插件在 profile 中的挂载声明
locale/{zh,en}.json # 插件元信息
icon.svg            # 侧栏图标
```

## License

[MIT](LICENSE) © 2026 id7869
