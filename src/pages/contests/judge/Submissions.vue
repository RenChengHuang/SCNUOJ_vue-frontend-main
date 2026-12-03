<script setup>
import {ref,watch} from 'vue'
import {useRoute} from 'vue-router'
import TopNavFour from '@/components/TopNavFour.vue'
import {readAttempts,useLive,verdict,languages,letter} from './attempts.js'
const route=useRoute(),before=ref(null),stack=ref([])
const draft=ref({problem:'',status:'',school:'',team:''}), filters=ref({})
function filter(){
  const {problem,status,school,team}=draft.value
  filters.value={problem:problem.trim()?problem.trim().toUpperCase().charCodeAt(0)-65:null,status:status===''?null:Number(status),school,team}
  before.value=null;stack.value=[]
}
watch(()=>[route.query.account,route.params.contestNum],()=>{before.value=null;stack.value=[]})
const {data,error,busy,refresh}=useLive([()=>route.params.contestNum,()=>route.query.account,before,filters],
  ()=>readAttempts({contestNum:route.params.contestNum,account:route.query.account,before:before.value,...filters.value}),()=>before.value===null)
function older(){stack.value.push(before.value);before.value=data.value.items.at(-1).id}
function newer(){before.value=stack.value.pop()}
</script>
<template><TopNavFour/><main class="oj-page"><div class="oj-section"><h1>提交记录</h1><button class="oj-secondary" @click="refresh">刷新</button></div>
<form class="filters" @submit.prevent="filter"><label>题号 <input v-model="draft.problem" pattern="[A-Za-z]" maxlength="1" size="3" placeholder="A"></label>
<label>结果 <select v-model="draft.status"><option value="">全部</option><option v-for="n in 17" :key="n" :value="n-1">{{verdict(n-1)}}</option></select></label>
<label>学校 <input v-model="draft.school" size="10"></label><label>选手 / 队伍 <input v-model="draft.team" size="12"></label>
<button class="oj-secondary">筛选</button></form>
<p v-if="route.query.account">参赛账号 {{route.query.account}} · <router-link :to="{name:'contest-submission-detail',params:{contestNum:route.params.contestNum}}">查看全部</router-link></p>
<p v-if="error" role="alert">{{error}}</p><p v-if="busy">正在读取…</p>
<template v-if="data"><p v-if="!data.publicSources">当前只公开自己的提交，赛后解榜时可查看其他选手的代码。</p>
<div v-if="data.items.length" class="oj-scroll"><table class="oj-table"><thead><tr><th>提交</th><th>选手 / 队伍</th><th>题目</th><th>结果</th><th>语言</th><th>提交时间</th></tr></thead><tbody>
<tr v-for="r in data.items" :key="r.id"><td><router-link :to="{name:'submissionDetail',params:{contestNum:route.params.contestNum,submissionId:r.id}}">#{{r.id}}</router-link></td><td>{{r.name}}</td><td>{{letter(r.problem)}}</td><td>{{verdict(r.status)}}</td><td>{{languages[r.language]}}</td><td>{{r.submitted}}</td></tr>
</tbody></table></div><p v-else>当前范围内暂无可查看的提交。</p>
<button v-if="stack.length" class="oj-secondary" @click="newer">上一页</button> <button v-if="data.items.length===30" class="oj-secondary" @click="older">更早提交</button>
</template></main></template>

<style scoped>.filters{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;margin:1rem 0}.filters input,.filters select{padding:.35rem}</style>
