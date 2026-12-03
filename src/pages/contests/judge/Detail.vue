<script setup>
import {useRoute} from 'vue-router'
import TopNavFour from '@/components/TopNavFour.vue'
import {useLive,readAttempt,languages,verdict,letter} from './attempts.js'
const route=useRoute()
const {data:r,error,busy,refresh}=useLive([()=>route.params.contestNum,()=>route.params.submissionId],
  ()=>readAttempt({contestNum:route.params.contestNum,id:route.params.submissionId}),r=>[8,12].includes(r?.status))
</script>
<template><TopNavFour/><main class="oj-page"><div class="oj-section"><h1>提交 #{{route.params.submissionId}}</h1><router-link :to="{name:'rank-board',params:{contestNum:route.params.contestNum},query:{scope:'practice'}}">查看训练榜</router-link></div>
<p v-if="error" role="alert">{{error}} <button class="oj-secondary" @click="refresh">重试</button></p><p v-if="busy">正在读取提交…</p>
<template v-if="r"><h2 aria-live="polite">{{verdict(r.status)}}</h2>
<p>{{r.name}} · 题目 {{letter(r.problem)}} · {{languages[r.language]}} · {{r.submitted}}</p>
<p v-if="![7,8,9,10,12].includes(r.status)">最大单点耗时 {{r.ms}} ms · 内存 {{r.memory}} KiB</p>
<pre v-if="r.diagnostic" class="diagnostic">{{r.diagnostic}}</pre>
<router-link :to="{path:'/ai',query:{contestNum:route.params.contestNum,submissionId:r.id}}">AI 诊断这次提交</router-link><h2>源代码</h2><pre class="code"><code>{{r.code}}</code></pre></template></main></template>
<style scoped>pre{padding:1rem;border-radius:6px;overflow:auto;line-height:1.6}.code{background:#142d42;color:#f4f8fc}.diagnostic{white-space:pre-wrap;background:#f3f6f9}</style>
