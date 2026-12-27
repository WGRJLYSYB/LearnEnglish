import { defineConfig } from 'vitepress'
import type { DefaultTheme } from 'vitepress'
import { withSidebar } from 'vitepress-sidebar'

const vitePressOptions = {
  lang: 'zh-CN',
  title: '英语学习笔记',
  titleTemplate: ':title | 英语学习笔记',
  description: '把 Markdown 学习资料与 B 站视频放在一起：听力、阅读、词汇，每天进步一点。',
  srcDir: '.',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/images/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0d6b57' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: '英语学习笔记' }],
    ['meta', { property: 'og:description', content: '听力 / 阅读 / 词汇 学习资料' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '听力', link: '/listening/', activeMatch: '^/listening/' },
      { text: '阅读', link: '/reading/', activeMatch: '^/reading/' },
      { text: '词汇', link: '/vocab/', activeMatch: '^/vocab/' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关内容',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车键',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上箭头',
              navigateDownKeyAriaLabel: '下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc 键',
            },
          },
        },
      },
    },
    outline: {
      level: [2, 6],
      label: '页面导航',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    footer: {
      message: '用 Markdown 记录，用视频辅助，把每一次学习留下来。',
      copyright: '英语学习笔记',
    },
  },
}

const configWithSidebar = withSidebar(vitePressOptions, {
  scanStartPath: 'docs',
  resolvePath: '/',
  useTitleFromFileHeading: true,
  useTitleFromFrontmatter: true,
  useFolderTitleFromIndexFile: true,
  collapsed: true,
  hyphenToSpace: true,
  includeRootIndexFile: true,
  includeFolderIndexFile: true,
  sortMenusByFrontmatterOrder: true,
  // vitepress-sidebar 1.41.1 没有 sortMenusByFileOrderWithoutOrder 这个选项。
  // 未写 frontmatter.order 的文件默认取 0，并保持按文件名（含两位数字前缀）排序，
  // 所以这里用插件实际支持的选项就能达到“有 order 用 order，没有则按文件名”的效果。
})

/**
 * 修正自动侧边栏的相对链接。
 *
 * vitepress-sidebar 1.41.1 会把根首页输出为 `index.md`，把栏目首页输出为
 * `listening/`，资料页也输出为 `listening/02-...` 这样的相对地址。放在子页面里时，
 * 前两者会被解析到错误位置，资料链接也会让 VitePress 无法匹配当前页面的高亮状态。
 * 这里统一改为站点绝对路径：`/`、`/listening/`、`/listening/02-...`。
 */
function normalizeSidebarLinks(items: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] {
  return items.map((item) => {
    let link = item.link
    if (link === 'index.md') link = '/'
    else if (link?.endsWith('/index.md')) link = `/${link.slice(0, -'index.md'.length)}`
    else if (link && !link.startsWith('/') && !link.startsWith('#') && !/^[a-z][a-z\d+.-]*:/i.test(link)) {
      link = `/${link}`
    }

    return {
      ...item,
      ...(link ? { link } : {}),
      ...(item.items ? { items: normalizeSidebarLinks(item.items) } : {}),
    }
  })
}

if (Array.isArray(configWithSidebar.themeConfig?.sidebar)) {
  configWithSidebar.themeConfig.sidebar = normalizeSidebarLinks(configWithSidebar.themeConfig.sidebar)
}

export default defineConfig(configWithSidebar)
