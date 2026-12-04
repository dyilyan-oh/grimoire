const baseline=1000;
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(!['GET','POST'].includes(req.method))return res.status(405).json({error:'Method not allowed'});
 const url=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN;
 if(!url||!token)return res.status(503).json({error:'Counter storage not configured'});
 if(req.method==='POST'&&req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:'Origin not allowed'});
 const key='grimoire:visits:v1';
 try{const response=await fetch(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify([req.method==='POST'?'INCR':'GET',key])});const data=await response.json();if(!response.ok||data.error)throw Error('Redis error');const measured=Number(data.result??0);if(!Number.isSafeInteger(measured)||measured<0)throw Error('Invalid count');return res.status(200).json({count:baseline+measured,baseline,measured});}catch{return res.status(503).json({error:'Counter unavailable'});}
}
