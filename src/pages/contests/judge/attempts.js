import {ref,watch} from 'vue'
import client from '@/utils/axios'
export const languages=['C','C++17','Java','Python','Go']
const verdicts=['通过','输出格式错误','答案错误','运行超时','内存超限','输出超限','运行错误','编译错误','等待评测','派发失败','评测系统错误','已取消','正在评测','退出码异常','评测器内部错误','测试文件错误','运行被中断']
export const verdict = n => verdicts[n] ?? '未知状态'
export const letter = n => String.fromCharCode(65+Number(n))
export const readAttempts = params => client.get('/gzhuoj-contest/attempts',{params}).then(r=>r.data.data)
export const readAttempt = params => client.get('/gzhuoj-contest/attempt',{params}).then(r=>r.data.data)

// Poll after completion so a slow request never overlaps the next refresh.
export function useLive(keys, fetch, pending=()=>true, subscribe) {
  const data=ref(null),error=ref(''),busy=ref(false),revision=ref(0)
  watch([...keys,revision],(_,__,onCleanup)=>{
    let live=true,timer,running=false,again=false,stream
    data.value=null;error.value='';busy.value=true
    onCleanup(()=>{live=false;clearTimeout(timer);stream?.stop()})
    async function refresh() {
      if (!live) return
      if (running) {again=true;return}
      running=true;clearTimeout(timer)
      try {
        if (!document.hidden || !data.value) {
          const result=await fetch()
          if (!live) return
          data.value=result;error.value=''
        }
      } catch(e) {if (live) error.value=e.message}
      finally {
        running=false
        if(live) {
          busy.value=false
          if(again) {again=false;timer=setTimeout(refresh,0)}
          else if(error.value || pending(data.value)) timer=setTimeout(refresh,error.value?10000:stream?.connected()?15000:3000)
        }
      }
    }
    stream=subscribe?.(refresh)
    refresh()
  },{immediate:true})
  return {data,error,busy,refresh:()=>revision.value++}
}
