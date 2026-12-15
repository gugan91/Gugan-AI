import worker from '../../src/worker.mjs';
// Netlify's distributed rate limiting; check it is active in deployment logs.
export const config = { path: '/api/chat', rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ['ip','domain'], action: 'rate_limit' } };
const nativeLimit = { limit: async () => ({success:true}) }; // upstream Netlify rule enforces the limit
let ai, cacheKey;
export function makeAI(account,token,fetcher=fetch){return {async run(model,input){
  const started=Date.now();
  const timeout=model.includes('/bge-')?20000:35000;
  try {
    const r=await fetcher(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/run/${model}`, {
      method:'POST',
      headers:{
        Authorization:`Bearer ${token}`,
        'Content-Type':'application/json'
      },
      body:JSON.stringify(input),
      signal:AbortSignal.timeout(timeout)
    });
    console.info('AI response',model,'HTTP',r.status,'ms',Date.now()-started);
    if(!r.ok) throw Error('AI provider unavailable');
    const j=await r.json();
    if(j.success!==true||!j.result) throw Error('AI provider response invalid');
    return j.result;
  } catch(e){
    console.warn('AI call failed',model,e.name,'ms',Date.now()-started);
    throw e;
  }
}}}
export default async function handler(req){
  const account=process.env.CLOUDFLARE_ACCOUNT_ID, token=process.env.CLOUDFLARE_AI_TOKEN;
  const enabled=process.env.ENABLE_LIVE_AI==='true';
  if(enabled&&account&&token&&cacheKey!==account+token){ai=makeAI(account,token);cacheKey=account+token;}
  const env={AI:enabled&&account&&token?ai:undefined,CHAT_LIMIT:nativeLimit,WEB_LIMIT:nativeLimit,TAVILY_API_KEY:process.env.TAVILY_API_KEY,ASSETS:{fetch:()=>new Response('Not found',{status:404})}};
  return worker.fetch(req,env);
}
