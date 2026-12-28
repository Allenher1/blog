import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/blog/',
  lang: 'zh-CN',
  title: 'Allenher1',
  titleTemplate: ':title · Allenher1',
  description: 'Allenher1 的个人技术博客，分享 AI Agent 开发、检索与评测的学习笔记和动手实验。',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/blog/mark.svg' }],
    ['meta', { name: 'theme-color', content: '#11805c' }]
  ],
  themeConfig: {
    logo: { src: '/mark.svg', alt: '' },
    nav: [
      { text: '首页', link: '/', activeMatch: '^/$' },
      { text: '技术笔记', link: '/notes/', activeMatch: '^/notes/' },
      { text: '项目实践', link: '/projects/', activeMatch: '^/projects/' },
      { text: '成长日志', link: '/devlog/', activeMatch: '^/devlog/' }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Allenher1', ariaLabel: 'Allenher1 的 GitHub 主页' }],
    outline: { label: '文章目录', level: [2, 3] },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    docFooter: { prev: '上一篇', next: '下一篇' },
    footer: { message: '© Allenher1  ·  Built with VitePress' },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
              modal: {
                displayDetails: '显示详情',
                resetButtonTitle: '清空搜索',
                backButtonTitle: '关闭',
                noResultsText: '没有找到相关内容',
                footer: { selectText: '选择', selectKeyAriaLabel: '回车', navigateText: '切换', navigateUpKeyAriaLabel: '上', navigateDownKeyAriaLabel: '下', closeText: '关闭', closeKeyAriaLabel: '退出' }
              }
            }
          }
        }
      }
    }
  }
})
