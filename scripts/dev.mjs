import http from 'node:http'
import app from '../worker/index.js'
http.createServer(async(req,res)=>{
let r=await app.fetch(new Request('http://localhost'+req.url,{method:req.method,body:req.method=='POST'?req:undefined,duplex:'half'}))
res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
}).listen(Number(process.argv[process.argv.indexOf('--port')+1]||3000),'0.0.0.0')
