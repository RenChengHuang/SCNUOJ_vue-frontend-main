<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { problems, topics } from '@/data/practice'
const route = useRoute()
const topic = ref('')
const search = ref('')
watch(() => route.query.topic, value => { topic.value = typeof value === 'string' && topics.includes(value) ? value : '' }, { immediate: true })
const selected = computed(() => problems.find(p => String(p.id) === route.params.id))
const filtered = computed(() => problems.filter(p => (!topic.value || p.topic === topic.value) && (p.id+' '+p.title).includes(search.value.trim())))
</script>
<template><main class="oj-page">
  <template v-if="route.params.id">
    <RouterLink to="/problem">← 返回开放题集</RouterLink>
    <article v-if="selected" class="oj-paper"><p class="oj-meta">{{selected.id}} · {{selected.topic}} · 1 秒 / 128 MB</p>
      <h1>{{ selected.title }}</h1><p>{{selected.statement}}</p>
      <h2>输入格式</h2><p>{{selected.input}}</p><h2>输出格式</h2><p>{{selected.output}}</p>
      <div class="oj-samples"><div><h3>样例输入</h3><pre>{{selected.sampleIn}}</pre></div><div><h3>样例输出</h3><pre>{{selected.sampleOut}}</pre></div></div>
    </article><h2 v-else>找不到这道练习题</h2>
  </template>
  <template v-else><h1>开放题集</h1><p>基础算法练习 · {{problems.length}} 道样题，{{topics.length}} 个专题</p>
    <div class="oj-tools"><label>搜索题目<input v-model="search" type="search" placeholder="输入题号或题名"></label>
      <label>训练专题<select v-model="topic"><option value="">全部专题</option><option v-for="t in topics" :key="t">{{t}}</option></select></label></div>
    <RouterLink v-for="p in filtered" :key="p.id" :to="'/problem/'+p.id" class="oj-row"><code>{{p.id}}</code><strong>{{p.title}}</strong><span>{{p.topic}}</span><b>→</b></RouterLink>
    <p v-if="!filtered.length" role="status">没有符合条件的题目，请更换关键词或专题。</p>
  </template>
</main></template>
