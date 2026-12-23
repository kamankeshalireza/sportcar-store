// Upstash Redis is persistent across Vercel serverless instances. Memory is only a local demo fallback.
const memory = globalThis.__sportcarRecords || (globalThis.__sportcarRecords = {club:[],survey:[],contact:[]});
export function storageMode(){return process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN ? 'upstash' : 'memory-demo'}
export async function save(kind,data){
 const record={id:crypto.randomUUID(),...data,createdAt:new Date().toISOString()};
 const url=process.env.UPSTASH_REDIS_REST_URL;const token=process.env.UPSTASH_REDIS_REST_TOKEN;
 if(Boolean(url)!==Boolean(token))throw new Error('UPSTASH_CONFIG_INCOMPLETE');
 if(url&&token){
  const response=await fetch(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(['LPUSH',`sportcar:${kind}`,JSON.stringify(record)]),cache:'no-store'});
  if(!response.ok)throw new Error('UPSTASH_REQUEST_FAILED');const result=await response.json();if(result.error)throw new Error('UPSTASH_COMMAND_FAILED');
 }else{memory[kind].push(record);if(memory[kind].length>500)memory[kind].shift();}
 return record;
}
