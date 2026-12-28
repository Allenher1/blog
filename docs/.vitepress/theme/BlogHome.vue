<script setup lang="ts">
import { withBase } from 'vitepress'
import ArticleList from './ArticleList.vue'
</script>

<template>
  <main class="front">
    <section class="intro" aria-labelledby="intro-title">
      <div class="intro-copy">
        <div class="eyebrow"><span class="pulse"></span> LEARNING IN PUBLIC</div>
        <h1 id="intro-title">你好，我是 <span>Allenher1</span></h1>
        <p>正在学习 AI Agent 开发，关注检索、记忆与评测。<br class="wide" />在这里记录我的技术笔记、动手实验和成长足迹。</p>
        <div class="intro-links">
          <a class="primary" :href="withBase('/notes/')">阅读笔记
            <svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>
          </a>
          <a class="secondary" href="https://github.com/Allenher1" target="_blank" rel="noopener noreferrer">
            <span class="vpi-social-github"></span>GitHub
            <svg viewBox="0 0 24 24"><path d="M6 18 18 6M7 6h11v11"/></svg>
          </a>
        </div>
      </div>
      <div class="hero-pic"><img :src="withBase('/desk.svg')" alt="像素画，绿色小机器人出现在书桌上的复古电脑屏幕中" width="480" height="320" fetchpriority="high" /></div>
    </section>
    <ArticleList />
  </main>
</template>
