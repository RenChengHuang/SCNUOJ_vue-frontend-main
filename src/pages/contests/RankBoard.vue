<script setup>
import {computed} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import TopNavFour from '@/components/TopNavFour.vue'
import {getContestBoardService} from '@/api/contest'
import {boardEvents} from './judge/board-events'
import {useLive} from './judge/attempts'
const route=useRoute(),router=useRouter()
const practice=computed(()=>route.query.scope==='practice')
const {data:rows,error,busy,refresh}=useLive([()=>route.params.contestNum,practice],
 async()=>(await getContestBoardService({contestNum:route.params.contestNum,practice:practice.value})).data.data,()=>true,notify=>boardEvents(route.params.contestNum,notify))
function scope(value){router.replace({query:{...route.query,scope:value}})}
</script>
<template><TopNavFour/><main class="oj-page"><div class="oj-section"><div><h1>比赛榜单</h1><p>先比通过题数，再比各题最快通过耗时之和，最后比罚时。成绩相同并列。</p></div><button class="oj-secondary" @click="refresh" :disabled="busy">刷新榜单</button></div>
<div class="tabs"><button :aria-pressed="!practice" @click="scope('official')">正式榜</button><button :aria-pressed="practice" @click="scope('practice')">含赛后练习</button></div>
<p>{{practice?'解榜后计入补题提交。':'仅计入比赛期间的有效成绩。'}} 判题完成后自动更新。点击选手可查看提交记录。</p>
<p v-if="error" role="alert">{{error}}</p><p v-if="busy">正在读取成绩…</p><p v-else-if="rows && !rows.length">本场暂无参赛队伍。</p>
<div v-if="rows?.length" class="oj-scroll"><table class="oj-table"><thead><tr><th>名次</th><th>选手 / 队伍</th><th>学校</th><th>通过</th><th>耗时合计（ms）</th><th>罚时（分钟）</th><th>各题成绩</th></tr></thead><tbody>
<tr v-for="r in rows" :key="r.teamAccount"><td>{{r.rank}}</td><th scope="row"><router-link :to="{name:'contest-submission-detail',params:{contestNum:route.params.contestNum},query:{account:r.teamAccount}}">{{r.teamName || r.teamAccount}}</router-link></th><td>{{r.schoolName||'—'}}</td><td>{{r.passedProblemNum}}</td><td>{{r.passedProblemNum?r.runtimeMs:'—'}}</td><td>{{r.penalty}}</td><td><span v-for="p in r.problemResults" :key="p.problemNum" class="oj-result">{{p.problemNum}} · {{p.status===1?'通过':p.status===-1?'未通过':'已提交'}}</span></td></tr></tbody></table></div></main></template>
<style scoped>.tabs{display:flex;gap:.5rem}.tabs button{padding:.5rem .9rem;background:white;border:1px solid #aabccc;cursor:pointer;border-radius:5px}.tabs button[aria-pressed=true]{background:#143958;color:white}</style>
