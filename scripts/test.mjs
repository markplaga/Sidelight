import worker from '../worker/index.js'
let s=await (await worker.fetch(new Request('https://example.org'))).text()
new Function(s.split('<script>')[1].split('</script>')[0])
console.log(s.length)
import assert from 'node:assert/strict'
let nodes={},calls=0
let document={querySelectorAll:()=>[],getElementById:id=>nodes[id]??={value:'',style:{setProperty(){}},showModal(){this.open=true},scrollIntoView(){},close(){this.open=false}}}
let db=new Map()
let localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}
globalThis.fetch=async(url,opts)=>{calls++;let j=JSON.parse(opts.body);return Response.json(j.input?{output:[{content:[{text:'Mock response'}]}]}:{choices:[{message:{content:'Mock response'}}]})}
let mock=(url,options)=>url.startsWith('https:')?globalThis.fetch(url,options):worker.fetch(new Request('https://example.org'+url,options))
const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor
await new AsyncFunction('document','localStorage','fetch','setInterval','assert','count',s.split('<script>')[1].split('</script>')[0]+
`
assert.deepEqual(matchCast([['Paul Atreides'],['Chani'],['Alex']],[{role:'Chani'},{role:'Paul Atréides'},{role:'Alex Adams'},{role:'Alex White'}]),{0:1,1:0})
assert(tvHint('S2 E4'));assert(!tvHint('2024'))
assert.equal(tvPic('https://static.tvmaze.com.evil.org/file'),'')
assert.equal(tmPic('/img.jpg','w342'),'https://image.tmdb.org/t/p/w342/img.jpg')
let stored=[]
catalog=async path=>path.endsWith('/credits')?{cast:[{name:'Test Actor',character:'Paul Atreides',profile_path:'/paul.jpg'},{name:'Other',character:'Chani',profile_path:'/c.jpg'}]}:{results:[{title:g.title,release_date:'2024-02-20',id:9,poster_path:'/p.jpg',backdrop_path:'/b.jpg'}]}
storeArt=async (k,obj)=>stored.push(k)
tmToken='mock';$('photoTitle').value=g.title;$('photoType').value='movie';photos[1]={manual:true}
await searchArt(true);assert.deepEqual(stored.sort(),['0','banner','poster'])
photos={};tmToken=''
assert.equal(visible.length,11); jump(6000);assert.equal(visible.length,12);jump(100)
choose(1);assert.match($('reading').innerHTML,/Chani/)
keys.OpenAI='mock';$('q').value='Why?';let ev={preventDefault(){}}
await ask(ev);assert.equal(cache.length,1)
await ask(ev);assert.equal(count(),1);jump(99);await ask(ev);assert.equal(count(),2)
for(provider of ['Gemini','OpenRouter']){keys[provider]='mock';assert.equal(await request('test'),'Mock response')}
await parseSubs({text:async()=> '1\\n00:01:31,200 --> 00:01:34,500\\nStilgar'})
assert.equal(recent(),'Stilgar')
$('q').value='How do the Harkonnen fly in desert';await ask(ev)
assert.match($('modal').innerHTML,/counteract gravity/);assert.equal(count(),4)
direct=true;provider='OpenAI';assert.equal(await request('direct'),'Mock response')
`)(document,localStorage,mock,()=>{},assert,()=>calls)
console.log('Cache, rewind, cast, subtitle and three mock provider tests passed')
for(let [data,status,expected] of [[{output_text:'hello'},200,/hello/],[{error:{code:'insufficient_quota'}},429,/credits/],[{},401,/Key rejected/],[{},200,/no readable text/],[null,502,/other connection/]]){
globalThis.fetch=async()=>{if(!data)throw Error('offline');return Response.json(data,{status})}
let res=await mock('/ask',{method:'POST',body:JSON.stringify({key:'test',model:'gpt-6-luna',provider:'OpenAI',prompt:'test'})})
assert.match(await res.text(),expected)
}
console.log('Screenshot question, direct request and provider diagnostics passed')
