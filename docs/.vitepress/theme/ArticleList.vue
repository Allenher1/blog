<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from './posts.data'
import { labels, type Category } from './categories'
const props = defineProps<{ category?: Category }>()
const active = ref<Category | 'all'>('all')
const filtered = computed(() => {
  const chosen = props.category || active.value
  const items = chosen === 'all' ? posts : posts.filter(p => p.category === chosen)
  return props.category ? items : items.slice(0, 8)
})
</script>
<template>
  <section :class="['feed', { archive: category }]" :aria-label="category ? labels[category] : '最近更新'">
    <div v-if="!category" class="feed-top">
      <h2><span class="slash">//</span>最近更新</h2>
      <div class="filters" role="group" aria-label="按栏目筛选">
        <button type="button" :aria-pressed="active === 'all'" @click="active='all'">全部</button>
        <button v-for="(label, key) of labels" :key="key" type="button" :aria-pressed="active === key" @click="active=key">{{ label }}</button>
      </div>
    </div>
    <div class="post-list" aria-live="polite">
      <a class="entry" v-for="p of filtered" :key="p.url" :href="withBase(p.url)" :data-section="p.category">
        <span v-if="!category" class="tag">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="p.category === 'notes'" d="M12 6C8 3 5 4 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4 0-7-1-10 2v15"/>
            <path v-else-if="p.category === 'projects'" d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>
            <path v-else d="M5 3h14v18H5zM3 8h4m-4 8h4m3-8h5m-5 4h5"/>
          </svg>
          {{ labels[p.category] }}
        </span>
        <span class="entry-main"><strong>{{ p.title }}</strong><span v-if="category" class="summary">{{ p.description }}</span></span>
        <time :datetime="p.date">{{ p.date }}</time>
        <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
      </a>
    </div>
    <a class="more" v-if="!category && active !== 'all' && filtered.length === 8" :href="withBase('/' + active + '/')">查看全部{{ labels[active] }} →</a>
  </section>
</template>
