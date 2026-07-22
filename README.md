# Signal Network Portfolio

一个以 Three.js 三维项目关系网络为核心的 GitHub 个人主页。

## 本地预览

项目为纯静态网站。可运行 `python -m http.server 8080`，然后访问 `http://localhost:8080`。

## 修改个人内容

- 在 `index.html` 中替换姓名、简介、邮箱和 GitHub 链接。
- 在 `projects.js` 中维护项目数据、技术栈、关联关系与仓库地址。
- 在 `styles.css` 的 `:root` 中调整默认主题。

## 部署

推送到 GitHub 后，在仓库设置的 Pages 中选择 **GitHub Actions**。工作流会自动发布网站。
