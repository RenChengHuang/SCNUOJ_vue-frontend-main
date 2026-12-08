<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userInfoStore } from '@/stores/userInfoStore'
const session=userInfoStore(), route=useRoute(), router=useRouter()
const admin=computed(()=>{try{return [1,2].includes(Number(JSON.parse(atob(session.token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role))}catch{return false}})
function logout(){session.clearToken();router.push('/home')}
</script>
<template><aside class="oj-nav">
<RouterLink to="/home" class="oj-brand"><strong>SCNUOJ</strong><span>华南师范大学 · 在线评测</span></RouterLink>
<nav aria-label="主导航"><RouterLink to="/home">主页</RouterLink><RouterLink to="/problem">开放题目集</RouterLink><RouterLink to="/contest">比赛</RouterLink>
<RouterLink v-if="route.params.contestNum" :to="'/contest/'+route.params.contestNum+'/submission'">本场提交状态</RouterLink>
<RouterLink to="/ai">AI 算法教练</RouterLink>
<RouterLink v-if="admin" to="/manage">管理页面</RouterLink></nav>
<div class="oj-account" v-if="session.token"><span>{{session.userName || session.teamName || '已登录'}}</span><button @click="logout">退出登录</button></div>
<div class="oj-account" v-else><RouterLink to="/auth/register">注册</RouterLink><RouterLink to="/auth/login">登录</RouterLink></div>
</aside></template>
