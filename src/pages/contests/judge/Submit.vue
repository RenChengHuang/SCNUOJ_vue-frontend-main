<script setup>
import {ref,watch,computed} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import TopNavFour from '@/components/TopNavFour.vue'
import {submitService,getProblemOptionsService,getLanguageOptionsService} from '@/api/contest'
const route=useRoute(),router=useRouter()
const problems=ref([]),languages=ref([]),problem=ref(null),language=ref(null),code=ref(''),busy=ref(false),error=ref('')
const size=computed(()=>new TextEncoder().encode(code.value).length)
watch(()=>route.params.contestNum,async (contestNum,_,cleanup)=>{
  let current=true;cleanup(()=>current=false)
  problems.value=[];languages.value=[];problem.value=null;language.value=null;error.value=''
  try {
    const [p,l]=await Promise.all([getProblemOptionsService({contestNum}),getLanguageOptionsService({contestNum})])
    if (!current) return
    problems.value=p.data.data.options;languages.value=l.data.data.options
    problem.value=problems.value[0]?.value ?? null
    language.value=(languages.value.find(x=>x.value===1)||languages.value[0])?.value ?? null
    if(problem.value===null || language.value===null) error.value='本场尚未配置可提交的题目或语言'
  } catch(e){if(current) error.value=e.message}
},{immediate:true})
async function submit() {
  if (busy.value) return
  if (problem.value===null || language.value===null || !code.value.trim() || size.value>65535) {
    error.value='请选择题目和语言，并填写 1 至 65535 字节的源代码';return
  }
  busy.value=true;error.value=''
  try {
    const res=await submitService({contestNum:route.params.contestNum,problemLetterIndex:problem.value,language:language.value,code:code.value})
    await router.push({name:'submissionDetail',params:{contestNum:route.params.contestNum,submissionId:res.data.data}})
  } catch(e){error.value=e.message} finally {busy.value=false}
}
</script>
<template><TopNavFour/><main class="oj-page"><h1>提交代码</h1><form @submit.prevent="submit">
<div class="choices"><label>题目 <select v-model="problem"><option v-for="p in problems" :key="p.value" :value="p.value">{{p.key}}</option></select></label>
<label>语言 <select v-model="language"><option v-for="l in languages" :key="l.value" :value="l.value">{{l.key}}</option></select></label>
</div>
<label for="source">源代码</label><textarea id="source" v-model="code" spellcheck="false" autocapitalize="off" rows="17"></textarea>
<p v-if="error" role="alert">{{error}}</p><div class="choices"><button class="oj-secondary" type="submit" :disabled="busy">{{busy?'正在提交…':'提交评测'}}</button><small>{{size}} / 65535 字节</small></div>
</form></main></template>
<style scoped>.choices{display:flex;align-items:center;flex-wrap:wrap;gap:1.4rem;margin:1rem 0}.choices select{margin-left:.4rem;padding:.45rem}textarea{box-sizing:border-box;display:block;margin-top:.55rem;width:100%;padding:1rem;font:15px/1.6 Consolas,monospace;border:1px solid #adbfcf;border-radius:6px} [role=alert]{color:#a13524}</style>
