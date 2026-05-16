# 计算广告学习站

这是基于用户提供的 PDF 生成的原书对齐学习网站。

- 原书：《计算广告：互联网商业变现的市场与技术》第2版
- 作者：刘鹏, 王超
- 结构：4 部分、16 章、术语附录
- 记忆策略：浏览器 localStorage 自动保存 + JSON 导入/导出 + 可选 GitHub 私有 Gist 云同步

## 运行

```bash
python3 -m http.server 4173
```

然后打开 `http://127.0.0.1:4173/`。

## 学习记录存储

- 勾选进度、章节复述、笔记会自动保存在当前浏览器。
- `memory.html` 支持导出/导入 JSON，便于手动备份和迁移。
- `memory.html` 也支持同步到你的 GitHub 私有 Gist。GitHub token 只保存在当前浏览器，不会写入仓库。
- GitHub Pages 是静态站点，没有服务器数据库；跨设备同步请使用 JSON 备份或 Gist 同步。

## 生成页面

- `index.html`
- `chapters/chapter-01-*.html` 到 `chapters/chapter-16-*.html`
- `formulas.html`
- `glossary.html`
- `learning-paths.html`
- `modern-extensions.html`
- `memory.html`

## 说明

本站点用于辅助阅读原书，不替代原书正文。现代延伸内容已独立标记，不混入原书章节内容。
