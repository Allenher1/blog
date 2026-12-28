import { createContentLoader } from 'vitepress'

import type { Category } from './categories'
export type Post = { title: string; url: string; category: Category; date: string; order: number; description: string }
declare const data: Post[]
export { data }

export default createContentLoader(['notes/**/*.md', 'projects/**/*.md', 'devlog/**/*.md'], {
  transform(pages) {
    return pages
      .filter(({ url, frontmatter }) => !url.endsWith('/') && frontmatter.unlisted !== true)
      .map(({ url, frontmatter: f }) => {
        if (!f.title || !/^\d{4}-\d{2}-\d{2}$/.test(f.date)) {
          throw new Error(url + ' 需要 title 和 date，日期格式为 "YYYY-MM-DD"')
        }
        const category = url.split('/')[1] as Category
        return { title: f.title, url, date: f.date, description: f.description || '', category, order: Number(f.order || 0) }
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order || a.url.localeCompare(b.url))
  }
})
