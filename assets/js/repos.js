/* ==========================================================================
   GitHub 仓库数据（首页「GitHub 仓库」区块由这里渲染）
   --------------------------------------------------------------------------
   怎么改：
   1) 新增仓库：复制一段 { ... }，改 name / desc / lang / meta / repo。
   2) repo 填完整地址（https://github.com/YEKONG010/仓库名）；暂时不想公开就写 null，
      卡片会显示「整理中」且不可点击。
   3) 顺序 = 页面展示顺序，建议把最有代表性的放前面。
   ========================================================================== */
window.SITE_GITHUB_REPOS = [
  {
    name: 'yanzi_kb',
    desc: '砚知企业知识库：FastAPI + Vue3 的企业知识库平台，文档治理 + 文档级 ACL/ABAC + 授权过滤后的检索问答 + OpenAI 兼容模型网关。',
    lang: 'Python',
    meta: 'FastAPI · Vue3 · MySQL',
    repo: 'https://github.com/YEKONG010/yanzi_kb'
  },
  {
    name: 'AI-sec',
    desc: 'Secretary-AI 智能秘书：AI 对话与任务规划、待办日程、会员订单、人脸识别；Spring Boot 后端 + Vue2 后台 + 微信小程序三端。',
    lang: 'Java',
    meta: 'Spring Boot · 微信小程序',
    repo: 'https://github.com/YEKONG010/AI-sec'
  },
  {
    name: 'yekong010.github.io',
    desc: '个人作品集站点：纯手写 HTML / CSS / JavaScript，Bento Grid 布局 + 深浅色主题 + 滚动动画。',
    lang: 'JavaScript',
    meta: 'GitHub Pages',
    repo: 'https://github.com/YEKONG010/yekong010.github.io'
  },
  {
    name: '夜辰博客',
    desc: 'Spring Boot + Vue3 博客平台：文章/分类/标签/评论管理，Redis 缓存 + @Async 异步统计 + JWT 鉴权。',
    lang: 'Java',
    meta: '2025.04 – 2025.06',
    repo: null
  },
  {
    name: '渴了么外卖系统',
    desc: 'Spring Boot 外卖点餐系统：后台菜品/套餐/订单管理，WebSocket 订单实时推送 + 定时任务 + 缓存双删。',
    lang: 'Java',
    meta: '2025.01 – 2025.02',
    repo: null
  }
];
