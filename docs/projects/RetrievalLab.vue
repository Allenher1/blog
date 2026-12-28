<script setup lang="ts">
import { computed, ref } from 'vue'
const initial = [true, false, true, false, false]
const results = ref([...initial])
const count = computed(() => results.value.filter(Boolean).length)
const total = 4
</script>

<template>
  <section class="lab" aria-label="检索指标模拟器">
    <div class="tools">
      <span>库中共 {{ total }} 条相关经验</span>
      <button @click="results = [...initial]">重置</button>
    </div>
    <div class="results">
      <button v-for="(hit,i) of results" :key="i" :aria-pressed="hit" :disabled="!hit && count === total"
        :aria-label="'第 ' + (i+1) + ' 名，' + (hit ? '相关' : '无关')" @click="results[i] = !hit">
        <small>#{{ i+1 }}</small>{{ hit ? '相关' : '无关' }}
      </button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div class="scores">
        <div>Recall@5<strong>{{ count / total * 100 }}%</strong>{{ count }} ÷ {{ total }}</div>
        <div>Precision@5<strong>{{ count * 20 }}%</strong>{{ count }} ÷ 5</div>
        <div>Hit@5<strong>{{ Number(count > 0) }}</strong>{{ count > 0 ? '至少一条' : '没有命中' }}</div>
      </div>
      <div class="hint">{{ count === total ? '已找齐全部相关经验。先移除一个命中，再试其他位置。' : '点任意一格，可切换这条结果是否相关。' }}</div>
    </div>
  </section>
</template>
<style scoped>
.lab { padding: clamp(12px,3vw,24px); border: 1px solid var(--vp-c-divider); border-radius: 16px; margin: 24px 0; }
.tools { display: flex; align-items: center; justify-content: space-between; font-size: 14px; }
.tools button { color: var(--vp-c-brand-1); padding: 6px 10px; }
.results, .scores { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; margin: 16px 0 20px; }
.results button { border-radius: 9px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-2); padding: 9px 0; font-size: 14px; border: 1px solid var(--vp-c-divider); }
.results button[aria-pressed=true] { color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); border-color: var(--vp-c-brand-2); font-weight: bold; }
button:disabled { opacity: .55; cursor: not-allowed; }
small { display: block; font-family: var(--vp-font-family-mono); }
.scores { grid-template-columns: repeat(3,1fr); text-align: center; color: var(--vp-c-text-2); font-size: clamp(11px,2.7vw,14px); }
.scores strong { color: var(--vp-c-text-1); display: block; font-size: 24px; line-height: 1.65; }
.hint { font-size: 13px; line-height: 1.7; color: var(--vp-c-text-2); }
</style>
