<script setup lang="ts">
import { problems, topics } from '@/data/practice'
</script>
<template>
  <main class="oj-page">
    <section class="oj-hero">
      <div><h1>算法训练中心</h1><p>从基础运算开始，按专题练习，再到比赛中检验解题思路。</p>
        <RouterLink class="oj-action" to="/problem">浏览开放题集 →</RouterLink>
      </div>
      <div class="oj-example"><small>样题 7107 · 累计里程</small><dl><dt>输入</dt><dd>3 5 2</dd><dt>输出</dt><dd>3 8 10</dd></dl></div>
    </section>
    <section><h2>训练专题</h2><div class="oj-topics">
      <RouterLink v-for="topic in topics" :key="topic" :to="{path:'/problem', query:{topic}}" class="oj-tile">
        <strong>{{ topic }}</strong><span>{{ problems.filter(p => p.topic === topic).length }} 道题 →</span>
      </RouterLink></div></section>
    <section><div class="oj-section"><h2>入门练习</h2><RouterLink to="/problem">全部 {{ problems.length }} 题 →</RouterLink></div>
      <RouterLink v-for="p in problems.slice(0,4)" :key="p.id" :to="'/problem/'+p.id" class="oj-row">
        <code>{{ p.id }}</code><strong>{{ p.title }}</strong><span>{{ p.topic }}</span><b>→</b>
      </RouterLink>
    </section>
    <section class="oj-section"><div><h2>参加比赛</h2><p>按场次查看赛题、评测记录和队伍排名。</p></div><RouterLink class="oj-action" to="/contest">查看比赛 →</RouterLink></section>
  </main>
</template>
