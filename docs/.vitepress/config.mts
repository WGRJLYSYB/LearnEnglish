import { defineConfig } from 'vitepress'

export default defineConfig({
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
    sidebar: {
      '/listening/': [
        {
          text: '听力',
          items: [
            { text: '栏目概览', link: '/listening/' },
            { text: '看美剧学英语 · S01E02', link: '/listening/bugx-s01e02' },
          ],
        },
      ],
      '/reading/': [
        {
          text: '阅读',
          items: [
            { text: '栏目概览', link: '/reading/' },
            { text: '阅读示例 · Daily Review', link: '/reading/article-01' },
          ],
        },
      ],
      '/vocab/': [
        {
          text: '词汇',
          items: [
            { text: '栏目概览', link: '/vocab/' },
            { text: '词汇示例 · Unit 01', link: '/vocab/unit-01' },
          ],
        },
      ],
    },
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
      level: [2, 3],
      label: '本页目录',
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
})
