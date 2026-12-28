# Allenher1 · 技术学习手记

[访问博客](https://allenher1.github.io/blog/) · [技术笔记](https://allenher1.github.io/blog/notes/) · [项目实践](https://allenher1.github.io/blog/projects/) · [成长日志](https://allenher1.github.io/blog/devlog/)

用 Markdown 记录 AI Agent、检索、记忆和评测的学习过程。基于 VitePress，推送到 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages。

## 写第一篇文章

在仓库根目录运行命令。首次从 GitHub 克隆后，先安装 Node.js 22 或更新的 LTS 版本并运行 `npm ci`。

```bash
npm run new -- notes agent-memory "Agent 为什么需要记忆？"
npm run docs:dev
```

打开终端输出的网址，编辑 `docs/notes/agent-memory.md`。在顶部的 `description` 中填一句摘要，在日期下写正文。保存后页面会刷新。按 Ctrl+C 停止预览。

| 命令中的栏目 | 文件位置 | 适合记录 |
| --- | --- | --- |
| `notes` | `docs/notes/` | 技术原理、读书笔记 |
| `projects` | `docs/projects/` | 项目复盘、实验方法与结果 |
| `devlog` | `docs/devlog/` | 学习进展、困难和下一步 |

也可以直接新建 Markdown 文件。保留开头的 `title` 和带引号的 `date`（YYYY-MM-DD）。首页按日期倒序显示最近 8 篇，栏目页收录全部文章，同日可用数字字段 `order` 调整顺序。无需手动维护导航。

## 检查并发布

仓库和网站都公开可见。未完成的草稿可放在仓库根目录的 `drafts/` 中，这个目录已加入 Git 忽略清单。不要提交密钥、内部截图或真实用户数据。

```bash
npm run docs:build
git add docs/notes/agent-memory.md
git diff --staged
git commit -m "写下关于 Agent 记忆的第一篇笔记"
git push
```

提交前检查差异，确认内容适合公开。如果终端进入翻页模式，按 `q` 返回。文件名和提交说明按实际文章更换。可以在 [Actions](https://github.com/Allenher1/blog/actions) 查看发布状态。

## 维护网站

- 首页文案在 `docs/.vitepress/theme/BlogHome.vue`，插图在 `docs/public/desk.svg`。
- 导航和搜索配置在 `docs/.vitepress/config.mts`，样式在 `docs/.vitepress/theme/style.css`。
- 仓库名为 `blog`，对应的访问前缀是 `/blog/`。部署工作流在 `.github/workflows/deploy.yml`。
- 参考 [VitePress 官方文档](https://vitepress.dev/zh/guide/what-is-vitepress) 和 [GitHub Pages 部署说明](https://vitepress.dev/zh/guide/deploy#github-pages)。
