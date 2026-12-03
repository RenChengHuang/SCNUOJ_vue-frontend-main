import axios from 'axios'
import { ElMessage } from 'element-plus'
import { userInfoStore } from '@/stores/userInfoStore'
import router from '@/router'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:8080/api' : '/api'),
  timeout: 30000,
})
client.interceptors.request.use(config => {
  const token = userInfoStore().token
  if (token) config.headers.token = token
  return config
})
client.interceptors.response.use(response => {
  if (String(response.data?.code) === '0') return response
  const message = response.data?.message || '请求未完成，请稍后重试'
  if (!router.currentRoute.value.path.startsWith('/auth/')) ElMessage.error(message)
  return Promise.reject(new Error(message))
}, error => {
  if (error.response?.status === 401) {
    userInfoStore().clearToken()
    const route = router.currentRoute.value
    if (!route.path.startsWith('/auth/')) router.replace({name:'login',query:{next:route.fullPath}})
    return Promise.reject(new Error('请重新登录'))
  }
  const message = error.response?.status === 403 ? '当前账号没有此操作权限' : '无法连接服务，请稍后重试'
  if (!router.currentRoute.value.path.startsWith('/auth/')) ElMessage.error(message)
  return Promise.reject(new Error(message))
})
export default client
