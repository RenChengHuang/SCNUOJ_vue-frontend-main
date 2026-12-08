<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { registerService, teamLoginService, userLoginService } from '@/api/auth.js'
import { userInfoStore } from '@/stores/userInfoStore'
const route = useRoute(), router = useRouter(), session = userInfoStore()
const registering = computed(() => route.name === 'register')
const account = ref(''), password = ref(''), nickname = ref(''), confirmation = ref('')
const kind = ref('personal'), busy = ref(false), error = ref('')
watch(() => route.name, () => { password.value=''; confirmation.value=''; error.value=''; kind.value='personal' })
async function submit() {
  if (busy.value) return
  error.value = ''
  if (registering.value && password.value !== confirmation.value) { error.value='两次输入的密码不一致'; return }
  busy.value = true
  try {
    if (registering.value) {
      await registerService({userAccount:account.value.trim(),username:nickname.value.trim(),password:password.value})
      await router.replace({name:'login',query:route.query})
      ElMessage.success('注册成功，请使用新账号登录')
    } else {
      const team = kind.value === 'team'
      const login = team ? teamLoginService : userLoginService
      const res = await login({ Account:account.value.trim(),password:password.value })
      if (!res.headers.token) throw new Error('登录响应缺少凭证，请重试')
      session.clearToken()
      session.setToken(res.headers.token)
      const user = res.data.data
      if (team) { session.setTeamAccount(user.teamAccount); session.setTeamName(user.teamName) }
      else { session.setUserAccount(user.userAccount); session.setUserName(user.username) }
      const target = route.query.next
      await router.replace(typeof target==='string' && /^\/(contest|manage)(\/|$)/.test(target) ? target : '/home')
    }
  } catch(e) { error.value = e.message || '请求失败，请重试' }
  finally { busy.value = false }
}
</script>
<template><main class="oj-auth"><form class="oj-form" @submit.prevent="submit">
<h1>{{registering?'注册个人账号':'登录 SCNUOJ'}}</h1>
<div v-if="!registering" class="oj-radio"><label><input v-model="kind" type="radio" value="personal">个人</label><label><input v-model="kind" type="radio" value="team">队伍</label></div>
<label>登录账号<input v-model="account" autocomplete="username" required :pattern="registering?'[A-Za-z0-9_]{4,32}':undefined" :maxlength="registering?32:255" :placeholder="registering?'4 至 32 位字母、数字或下划线':'请输入登录账号'"></label>
<label v-if="registering">昵称<input v-model="nickname" required maxlength="40" autocomplete="nickname"></label>
<label>密码<input v-model="password" required type="password" :minlength="registering?8:1" maxlength="128" :autocomplete="registering?'new-password':'current-password'" :placeholder="registering?'至少 8 个字符':'请输入密码'"></label>
<label v-if="registering">确认密码<input v-model="confirmation" required type="password" autocomplete="new-password"></label>
<p v-if="error" role="alert" class="oj-error">{{error}}</p>
<button class="oj-action" :disabled="busy">{{busy?'处理中…':registering?'创建账号':'登录'}}</button>
<RouterLink :to="{name:registering?'login':'register',query:route.query}">{{registering?'已有账号，去登录':'没有账号？注册个人账号'}}</RouterLink>
</form></main></template>
