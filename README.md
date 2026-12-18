# 黄佳豪 · 个人作品集（yekong010.github.io）

用于求职的个人网站，面向 HR / 面试官，展示个人信息、工作经历、技术栈、项目、竞赛荣誉与联系方式。

- 在线地址：<https://yekong010.github.io/>
- 技术方案：**纯手写 HTML / CSS / JavaScript**，零框架、零构建、零外部依赖（图标是内联 SVG 雪碧图，字体走系统字体栈），国内访问不需要等 Google Fonts。
- 设计：Bento Grid 卡片式布局 + 深浅色主题切换 + 滚动入场动画 + 响应式（手机 / 平板 / 桌面）+ 打印样式。

## 目录结构

```
.
├── index.html              # 整站（结构 + 样式 + 交互脚本都在这一个文件里）
├── assets/
│   ├── favicon.svg         # 站点图标（渐变 HJ 图标）
│   ├── resume.pdf          # 简历 PDF（页头「下载简历」按钮指向它）
│   └── js/
│       └── repos.js        # 「GitHub 仓库」区块的数据源
└── README.md
```

## 页面区块

`Hero → 指标条 → 关于我 → 工作经历 → 技术栈 → 项目经历（工作项目 / 个人项目 / GitHub 仓库）→ 荣誉奖项 → 联系 → 页脚`

## 本地预览

方式一：直接双击 `index.html` 用浏览器打开（`file://` 打开也能正常工作）。

方式二（推荐，行为与线上一致）：

```bash
python -m http.server 8000
# 然后访问 http://127.0.0.1:8000/
```

## 内容维护指南

所有文案都在 `index.html` 里，按区块修改即可（搜索关键字定位）：

| 想改什么 | 位置 | 搜索关键字 |
| --- | --- | --- |
| 姓名 / 英文名 | 头部、Hero、页脚 | `黄佳豪`、`HJ` |
| 求职状态 / 意向岗位 | Hero 徽章、关于我 · 求职状态 | `Python 开发工程师 · 1 年企业级项目经验`、`开放机会中` |
| 手机 / 邮箱 / GitHub | 关于我 · 联系方式、联系我、页脚 | `18029584295`、`926191403@qq.com`、`YEKONG010` |
| 个人信息（出生年月等） | 关于我 · 基本信息 | `基本信息` |
| 教育背景 / 绩点 / 主修课程 | 关于我 · 教育背景 | `东莞城市学院`、`3.77` |
| 工作经历（公司 / 岗位 / 起止时间） | 工作经历区块 | `数谷智能科技`、`Python 开发工程师` |
| 工作职责与参与项目 | 工作经历区块 | `exp-duties`、`exp-projects` |
| 技术栈与能力条 | 技术栈区块 | `Tech Stack`、`能力自评` |
| 项目经历（工作项目 / 个人项目） | 项目区块 | `砚知企业知识库`、`夜辰博客` |
| 竞赛 / 奖学金 | 荣誉区块 | `竞赛获奖与奖学金` |
| 技能认证 / 技术关键词 | 荣誉区块右侧卡片 | `技能认证`、`技术关键词` |
| 指标数字（1 年 / 4 个 / 6 项 / 3.77） | Hero 下方的指标条 | `metrics-grid` |
| 简历 PDF | `assets/resume.pdf` | 直接覆盖同名文件即可 |

### 添加 / 修改 GitHub 仓库卡片

编辑 `assets/js/repos.js`，数组顺序就是页面展示顺序：

```js
window.SITE_GITHUB_REPOS = [
  {
    name: 'yanzi_kb',
    desc: '一句话说明这个项目做了什么、用了什么技术',
    lang: 'Python',
    meta: 'FastAPI · Vue3 · MySQL',
    repo: 'https://github.com/YEKONG010/yanzi_kb'   // 填 null 则显示「整理中」且不可点击
  }
];
```

改完保存刷新页面即可，不需要任何构建步骤。

> ⚠️ 当前 `AI-sec` 卡片指向 `https://github.com/YEKONG010/AI-sec`，若该地址 404（未 fork / 私有），
> 请把 `repos.js` 和工作经历、项目卡片里的链接改成实际可访问的地址（例如原仓库
> `https://github.com/luyuminga/AI-sec`），否则访客会点到 GitHub 的 404 页。

### 新增一段工作经历

`工作经历` 区块是单张卡片（`.exp-card`），公司、岗位、时间在 `.exp-head` 里，
职责条目在 `.bullets.exp-duties` 里，参与项目在 `.exp-projects > .exp-item` 里。
换公司时复制整段 `<article class="card exp-card reveal">…</article>` 即可，样式全部复用。

## 部署（GitHub Pages）

仓库名 `YEKONG010.github.io` 属于用户站点仓库，推送到 `main` 分支后 GitHub Pages
会自动发布到 <https://yekong010.github.io/>（首次需要在 **Settings → Pages** 里确认
Source 为 `Deploy from a branch` / `main` / `/ (root)`）。

```bash
git add -A
git commit -m "feat: 更新站点内容"
git push origin main
```

## 设计说明

- 配色以 `--primary: #0073e6` 为主、`--accent: #7c3aed` 为辅，浅色为默认，深色跟随系统并可手动切换（记忆在 `localStorage`）。
- 卡片圆角 24px、柔和投影、悬停微微上浮，呼应 Bento Grid 参考稿的观感。
- 动效全部 CSS 实现，且尊重 `prefers-reduced-motion`；无 JS 时内容直接可见（滚动动画仅在 JS 生效时启用）。
- 提供打印样式：浏览器 `Ctrl + P` 可直接导出干净的 PDF 版（隐藏导航、按钮与浮动装饰）。
