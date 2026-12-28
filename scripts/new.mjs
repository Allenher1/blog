import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const labels = { notes: '技术笔记', projects: '项目实践', devlog: '成长日志' }
const [category, slug, ...words] = process.argv.slice(2)
const title = words.join(' ').trim()
if (!Object.hasOwn(labels, category) || !slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
    slug === 'index' || !title || /[\r\n<>]/.test(title)) {
  console.error('用法：npm run new -- notes agent-memory "Agent 为什么需要记忆？"')
  console.error('栏目可选 notes、projects、devlog。文件名请使用小写字母、数字和连字符。')
  process.exit(1)
}

const now = new Date()
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map(value => String(value).padStart(2, '0')).join('-')
const path = 'docs/' + category + '/' + slug + '.md'
const template = `---
title: ${JSON.stringify(title)}
date: "${date}"
description: ""
---

# ${title}

[${labels[category]}](./)　·　${date}

`
try {
  await writeFile(fileURLToPath(new URL('../' + path, import.meta.url)), template, { flag: 'wx' })
  console.log('已创建 ' + path + '，请补充摘要和正文。运行 npm run docs:dev 可预览。')
} catch (error) {
  if (error.code !== 'EEXIST') throw error
  console.error(path + ' 已存在，原文件未改动。')
  process.exitCode = 1
}
