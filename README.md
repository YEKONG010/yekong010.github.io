# 黄佳豪 · 个人作品集（yekong010.github.io）

用于求职的个人网站，面向 HR / 面试官，展示个人信息、技术栈、项目经历、竞赛荣誉与联系方式。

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
| 求职状态 / 意向岗位 | Hero 徽章、关于我 · 求职状态 | `正在寻找 Java 后端开发机会`、`开放机会中` |
| 手机 / 邮箱 / GitHub | 关于我 · 联系方式、联系我、页脚 | `18029584295`、`926191403@qq.com`、`YEKONG010` |
| 个人信息（出生年月等） | 关于我 · 基本信息 | `基本信息` |
| 教育背景 / 绩点 / 主修课程 | 关于我 · 教育背景 | `东莞城市学院`、`3.77` |
| 技术栈与能力条 | 技术栈区块 | `Tech Stack`、`能力自评` |
| 项目经历 | 项目区块 | `夜辰博客`、`渴了么外卖系统` |
| 竞赛 / 奖学金 | 荣誉区块 | `竞赛获奖与奖学金` |
| 技能认证 | 荣誉区块右侧卡片 | `技能认证` |
| 指标数字（3.77 / 2 / 6 / 3） | Hero 下方的指标条 | `metrics-grid` |
| 简历 PDF | `assets/resume.pdf` | 直接覆盖同名文件即可 |

### 添加 / 修改 GitHub 仓库卡片

编辑 `assets/js/repos.js`：

```js
window.SITE_GITHUB_REPOS = [
  {
    name: '仓库名',
    desc: '一句话说明这个项目做了什么、用了什么技术',
    lang: 'Java',
    meta: '2025.06',
    repo: 'https://github.com/YEKONG010/仓库名'   // 填 null 则显示「整理中」且不可点击
  }
];
```

改完保存刷新页面即可，不需要任何构建步骤。

### 添加「工作 / 实习经历」区块

简历目前只有教育 + 项目，暂无实习/工作经历。等有了之后，在 `index.html` 里把下面这段
粘贴到 `<!-- ================= 荣誉奖项 ================= -->` **之前**，并按需改文案即可
（样式复用现有的卡片与时间徽章类名）：

```html
<section class="section" id="experience">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Experience</p>
      <h2 class="section-title">工作与实习经历</h2>
    </div>

    <article class="card about-card reveal">
      <div class="edu-head">
        <div>
          <p class="edu-school">公司名称</p>
          <p class="edu-major">Java 后端开发实习生</p>
        </div>
        <span class="edu-time">2025.07 – 2025.09</span>
      </div>
      <ul class="bullets" style="margin-top:18px">
        <li><svg class="ic"><use href="#i-check"></use></svg><span><b>做了什么</b>：负责 XX 模块的接口开发，日均调用量 XX。</span></li>
        <li><svg class="ic"><use href="#i-check"></use></svg><span><b>怎么做的</b>：用 Redis 缓存热点数据，接口 P99 从 XX ms 降到 XX ms。</span></li>
        <li><svg class="ic"><use href="#i-check"></use></svg><span><b>结果</b>：上线后 XX 指标提升 XX%。</span></li>
      </ul>
    </article>
  </div>
</section>
```

同时在头部导航、移动端菜单、页脚导航里各加一条 `<a href="#experience">工作经历</a>`。

## 部署（GitHub Pages）

仓库名 `YEKONG010.github.io` 属于用户站点仓库，推送到 `main` 分支后 GitHub Pages
会自动发布到 <https://yekong010.github.io/>（首次需要在 **Settings → Pages** 里确认
Source 为 `Deploy from a branch` / `main` / `/ (root)`）。

```bash
git add -A
git commit -m "feat: 个人作品集首页"
git push origin main
```

## 设计说明

- 配色以 `--primary: #0073e6` 为主、`--accent: #7c3aed` 为辅，浅色为默认，深色跟随系统并可手动切换（记忆在 `localStorage`）。
- 卡片圆角 24px、柔和投影、悬停微微上浮，呼应 Bento Grid 参考稿的观感。
- 动效全部 CSS 实现，且尊重 `prefers-reduced-motion`；无 JS 时内容直接可见（滚动动画仅在 JS 生效时启用）。
- 提供打印样式：浏览器 `Ctrl + P` 可直接导出干净的 PDF 版（隐藏导航、按钮与浮动装饰）。
