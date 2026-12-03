<script setup>
import {ref,watch} from 'vue'
import {useRoute} from 'vue-router'
import client from '@/utils/axios'
const route=useRoute(),question=ref(''),consent=ref(false),busy=ref(false),answer=ref(''),error=ref('')
watch(()=>route.fullPath,()=>{answer.value='';error.value='';consent.value=false;question.value=route.query.submissionId?'请根据这次提交解释评测结果，并给我下一步排查建议。':''},{immediate:true})
const steps=ref([])
async function ask(review=false){
 if(busy.value)return
 busy.value=true;error.value='';answer.value=''
 steps.value=[]
 const path=route.fullPath
 try{
 const r=await client.post('/gzhuoj-contest/coach',{review,question:review?'自动训练复盘':question.value,consent:consent.value,contestNum:route.query.contestNum,submissionId:route.query.submissionId},{timeout:65000})
 if(path===route.fullPath){answer.value=r.data.data.answer;steps.value=r.data.data.steps||[]}
 }catch(e){if(path===route.fullPath)error.value=e.message}finally{busy.value=false}
}
</script>
<template><main class="oj-page"><h1>AI 算法教练</h1><p>{{route.query.submissionId?'诊断提交 #'+route.query.submissionId:'询问算法思路、复杂度或调试方法。'}}</p>
<form @submit.prevent="ask(false)"><label for="coach-question">你的问题</label><textarea id="coach-question" v-model.trim="question" rows="5" maxlength="2000" required />
<label><input type="checkbox" v-model="consent" required> 同意将问题发送至 Gemini；诊断或自动复盘时，同时发送所选本人代码、评测结果及相应训练记录。</label>
<p><button class="oj-secondary" :disabled="busy||!consent||!question">{{busy?'正在分析…':'发送问题'}}</button> <button v-if="!route.query.submissionId" type="button" class="oj-secondary" :disabled="busy||!consent" @click="ask(true)">自动复盘最近训练</button></p></form>
<p role="alert" v-if="error">{{error}}</p><section v-if="answer"><h2>教练回复</h2><ul v-if="steps.length"><li v-for="(step,i) in steps" :key="i">{{step}}</li></ul><p class="reply">{{answer}}</p></section></main></template>
<style scoped>textarea{display:block;width:min(100%,48rem);box-sizing:border-box;margin:.5rem 0 1rem;padding:.8rem;font:inherit}.reply{white-space:pre-wrap;line-height:1.7}</style>
