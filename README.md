# 英语学习笔记

一个纯静态的英语学习资料站点：用 Markdown 写笔记，用 VitePress 生成网页，每份资料配套一段 B 站视频。项目不包含服务器、后台接口、数据库或对象存储，构建产物可以直接托管在 Cloudflare Pages。

侧边栏由 `vitepress-sidebar` 自动扫描 `docs/` 生成，新增学习资料时**不需要修改任何配置**。

## 快速开始

环境要求：**Node.js 20 或更高版本**，包管理器使用 npm。

```powershell
npm install
npm run docs:dev
```

终端会输出本地预览地址（默认 `http://localhost:5173/`），修改 `docs/` 下的 Markdown 后页面会热更新。

```powershell
# 构建静态产物到 docs/.vitepress/dist
npm run docs:build

# 本地预览构建产物
npm run docs:preview
```

## 目录结构

```text
.
├── .github/workflows/build.yml   # 每次 push / PR 自动构建检查
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts            # 站点配置：导航、自动侧边栏、搜索
│   │   └── theme/
│   │       ├── index.ts          # 注册全局组件 BiliVideo
│   │       ├── BiliVideo.vue     # B 站视频嵌入组件
│   │       └── custom.css        # 站点配色与版式
│   ├── public/images/            # 图片、favicon 等静态资源
│   ├── index.md                  # 首页
│   ├── listening/                # 听力
│   │   ├── index.md
│   │   ├── 01-bugx-s01e01.md
│   │   ├── 02-bugx-s01e02.md
│   │   └── 03-bugx-s01e03.md
│   ├── reading/                  # 阅读
│   │   ├── index.md
│   │   └── 01-article-01.md
│   └── vocab/                    # 词汇
│       ├── index.md
│       └── 01-unit-01.md
├── .gitignore
├── .node-version                 # 固定使用 Node 20
├── package.json
└── package-lock.json
```

当前示例资料路由：

| 栏目 | 示例资料路由 |
| --- | --- |
| 听力 | `/listening/01-bugx-s01e01`、`/listening/02-bugx-s01e02`、`/listening/03-bugx-s01e03` |
| 阅读 | `/reading/01-article-01` |
| 词汇 | `/vocab/01-unit-01` |

> 示例资料用于演示排版与自动排序。其中 `01-bugx-s01e01.md`、`03-bugx-s01e03.md` 是为演示两位数字前缀排序而补充的占位页；所有示例视频统一使用需求文档里的演示 BV 号。上线前请替换成自己的学习资料与真实配套视频。

## 新增学习资料

### 1. 新增流程（三步）

1. 在对应分类目录（`docs/listening/`、`docs/reading/`、`docs/vocab/` 等）下新建一个 `.md` 文件。
2. 文件名加两位数字前缀控制排序，例如 `04-bugx-s01e04.md`；使用英文小写与连字符，不用中文和空格。
3. 完成后提交并 `git push`，Cloudflare Pages 自动构建上线。**无需修改任何配置文件**，侧边栏会自动收录新资料并按前缀排序。

> 栏目首页里的推荐卡片只用于首页展示，可以按需补充；即使不改卡片，新资料也会自动出现在侧边栏。

### 2. Markdown 内容规范

- Frontmatter 下面的正文第一行写一个 `#`（h1）作为页面标题，它会被自动提取为侧边栏标题。若同时写了 Frontmatter 的 `title`，以 `title` 为准。
- 正文小节从 `##`（h2）开始，逐级使用 `###`、`####`，不要从 h1 直接跳到 `####`，否则右侧「页面导航」大纲可能不显示。
- 同一层级的小节标题少于 2 个时，右侧目录（TOC）会自动隐藏，这属于 VitePress 的正常行为。
- 需要自定义侧边栏标题或排序时，用 Frontmatter 覆盖：

```yaml
---
title: 显示在侧边栏的标题
order: 5
---
```

- `order` 按数值升序排列，数值越小越靠前；未写 `order` 的资料按 `0` 处理，同级资料再按文件名排序。各栏目 `index.md` 使用了 `order: -1`，因此会排在本栏资料之前。
- `hyphenToSpace` 已开启，没有写 `title` 也没有 h1 时，文件名里的连字符会转成空格显示；不过学习资料仍应保留 h1，方便阅读和抽取标题。

最小资料模板：

```md
---
title: 资料标题
description: 用一句话说明这份资料学什么。
---

# 资料标题

正文讲解、例句和笔记……

<BiliVideo bvid="BV1pTUEzcEYD" :page="2" :loop="true" :duration="2197" />

继续的正文内容……
```

图片统一放到 `docs/public/images/`，在 Markdown 中用绝对路径引用，例如 `![图示](/images/example.png)`。

### 3. 视频引用写法

组件已全局注册，在 Markdown 中直接写：

```html
<BiliVideo bvid="BV1pTUEzcEYD" :page="2" />
```

完整参数与循环说明见下方「BiliVideo 组件」。视频上传到 B 站，只嵌入 iframe，不要把视频文件放进仓库。

### 4. 目录深度约定

物理目录不超过 3 层。新增分类时，在 `docs/` 下建一级目录并配一个 `index.md` 作为栏目落地页；具体的资料文件直接放在该分类目录下，或按需要放进它的子目录。

## 自动侧边栏说明

- 自动侧边栏由 `docs/.vitepress/config.mts` 中的 `withSidebar(...)` 生成，原来的手写 `sidebar` 数组已经移除。
- 扫描范围是 `docs/`，顶部导航 `nav` 仍然是手动维护的：在已有栏目下新增资料不需要改 `nav`；新增整个栏目时，除了新建目录和 `index.md`，还需要在 `nav` 里增加一个入口。
- 侧边栏标题的优先级为 Frontmatter `title` → 正文 h1 → 文件名；栏目的分组标题取该目录 `index.md` 的标题。
- 同级文件按两位数字前缀排序，例如 `01-…` → `02-…` → `03-…`；目录也支持继续嵌套。
- 新增资料时只写 Markdown 文件并 `git push` 即可，不要再去 `config.mts` 里手写 `sidebar` 条目。

## BiliVideo 组件

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `bvid` | `String`，必填 | — | B 站视频 BV 号，例如 `BV1pTUEzcEYD` |
| `page` | `Number` / `String` | `1` | 分 P 序号 |
| `autoplay` | `Boolean` | `false` | 请求自动播放；是否生效取决于浏览器策略 |
| `danmaku` | `Boolean` | `false` | 是否默认开启弹幕 |
| `loop` | `Boolean` | `false` | 是否启用计时循环 |
| `duration` | `Number` | `0` | 视频时长（秒）；`loop` 为 `true` 时必须提供正数 |

实现要点：

- iframe 地址由组件统一拼成 `https://player.bilibili.com/player.html?...`，不依赖页面当前协议。
- 外层容器用 `padding-top: 56.25%` 留出 16:9 比例，iframe 绝对定位铺满，窄屏不会横向溢出。
- iframe 带有 `allow="fullscreen; accelerometer; gyroscope; picture-in-picture"`，移动端可以正常进入全屏。
- 开启 `loop` 后，组件在挂载（或参数变更）时开始计时，时长到达 `duration + 2 秒` 后重新挂载 iframe 并开始下一轮计时；不播放时计时仍会进行。
- `loop` 为 `true` 但 `duration` 无效时，组件会在控制台告警并退化为不循环。

### 已知限制

- **循环是近似的**：B 站 iframe 属于跨域文档，外层 JavaScript 无法获取其中的 `<video>`，也无法监听 `ended` 事件或读取播放进度。计时重载在用户拖动进度条、暂停、切走标签页或网络缓冲时会产生偏差。若需要精确的无缝循环，只能使用浏览器扩展或油猴脚本在 iframe 内部操作，不属于本站范围。
- **自动播放受浏览器策略限制**：`autoplay` 可能需要静音或用户手势才会生效。
- **不要抓取带签名的视频直链**：B 站签名地址会过期，只适合用 iframe 嵌入。

## 部署到 Cloudflare Pages

1. 把本仓库推送到 GitHub（见下一节）。
2. 打开 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，授权时只选择这个仓库。
3. 按下表填写构建配置并保存部署：

   | 配置项 | 值 |
   | --- | --- |
   | Framework preset | VitePress |
   | Build command | `npm run docs:build` |
   | Build output directory | `docs/.vitepress/dist` |
   | 环境变量 | `NODE_VERSION=20` |

4. 首次部署完成后会得到 `xxx.pages.dev` 域名。之后每次 `git push` 到 `main`，Cloudflare Pages 会自动拉取、构建并上线。

> 一定要显式设置 `NODE_VERSION=20`。较旧的 Node 版本无法满足新版 VitePress 依赖的 esbuild，构建可能直接失败。

## 推送到 GitHub

本地 Git 仓库已经初始化，默认分支为 `main`。创建 GitHub 仓库（建议设为 Private，不要勾选自动生成 README、`.gitignore` 或 License，以免首次推送冲突）后执行：

```powershell
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

也可以使用 GitHub CLI 创建并推送仓库，例如 `gh repo create <仓库名> --private --source . --remote origin --push`。仓库内的 GitHub Actions 工作流 `Build site` 会在每次 push 和 PR 时用 Node 20 执行 `npm ci` 与 `npm run docs:build`，只做构建检查，不负责部署。

全站没有后端、API、数据库、对象存储依赖；运行和构建只需要 Node.js 与 npm。
