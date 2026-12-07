# AI 时代的知识获取与管理

这是一份面向课堂分享的单页网页笔记，整理了：

- 上上周的 AI Deep Research 调研方法、八个检查维度与来源核验；
- 上周的 DeepSeek 接入 Codex；
- GitHub 仓库创建与 GitHub Pages 发布；
- 课程考核、同伴互评和作品交付清单。

## 本地查看

直接用浏览器打开 `index.html` 即可。网页支持明暗主题、复制 Prompt、交付进度勾选和打印。

## 发布给同学

1. 在 GitHub 创建一个 Public 仓库。
2. 上传 `index.html`、`styles.css` 和 `script.js` 到仓库根目录。
3. 打开 Settings → Pages。
4. 将 Source 设置为 `Deploy from a branch`。
5. 选择 `main` 分支和 `/ (root)`，保存后等待发布。

发布后的地址通常是：

```text
https://你的用户名.github.io/仓库名/
```

## 安全提醒

不要把 DeepSeek API Key、`~/.codex/config.toml`、`auth.json` 或其他凭据提交到公开仓库。网页内容本身不包含任何密钥。

## 官方资料

- [DeepSeek：接入 Codex](https://api-docs.deepseek.com/zh-cn/quick_start/agent_integrations/codex/)
- [OpenAI：Codex 配置参考](https://developers.openai.com/codex/config-file/config-reference)
- [GitHub：创建仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [GitHub Pages：配置发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
