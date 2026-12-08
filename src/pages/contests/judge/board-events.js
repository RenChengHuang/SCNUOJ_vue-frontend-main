import client from '@/utils/axios'
import {userInfoStore} from '@/stores/userInfoStore'

// fetch allows the existing gateway token to stay in a header.
export function boardEvents(contestNum, changed) {
  const abort=new AbortController()
  let connected=false,reconnect
  async function connect() {
    try {
      const api=client.defaults.baseURL.replace(/\/$/,'')
      const response=await fetch(api+'/scnuoj-contest/board/events?contestNum='+encodeURIComponent(contestNum),
        {headers:{Accept:'text/event-stream',token:userInfoStore().token},signal:abort.signal,cache:'no-store'})
      if(!response.ok || !response.headers.get('content-type')?.includes('text/event-stream')) return
      const reader=response.body.getReader(), decoder=new TextDecoder()
      let buffer=''
      for(;;) {
        const {done,value}=await reader.read()
        if(done) break
        buffer+=decoder.decode(value,{stream:true})
        let match
        while((match=/\r?\n\r?\n/.exec(buffer))) {
          const frame=buffer.slice(0,match.index)
          buffer=buffer.slice(match.index+match[0].length)
          if(/^event:\s*(changed|ready)\s*$/m.test(frame)) {connected=true;changed()}
        }
      }
    } catch { /* Polling continues until the stream is available again. */ }
    finally {const wasLive=connected;connected=false;if(!abort.signal.aborted) {if(wasLive) changed();reconnect=setTimeout(connect,3000)}}
  }
  connect()
  return {connected:()=>connected,stop:()=>{clearTimeout(reconnect);abort.abort()}}
}
