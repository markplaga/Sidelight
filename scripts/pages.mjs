import worker from '../worker/index.js'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const get=path=>worker.fetch(new Request('https://example.org/'+path))
const html=(await (await get('')).text())
.replaceAll('url(/art.jpg)','url(./art.jpg)')
.replace('let direct=false','const direct=true')
.replace(/<label>Connection<select id=route.*?<\/label>/,'')
.replace("direct=$('route').value==='direct';",'')
.replace(/try[{]r=direct[?].*/, "try{r=await queryProvider(data)}")
.replaceAll('Try the other connection in Settings.', 'Try the private Sidelight site if the browser blocks this request.')
.replace("Direct sends your key and question from this browser to the selected provider.", "GitHub Pages sends your key and question directly to your chosen provider.")
assert(!html.includes("'/ask'")&&!html.includes("url(/art")&&!html.includes("$('route')"))
new Function(html.split('<script>')[1].split('</script>')[0])
await writeFile('index.html',html)
await writeFile('art.jpg',new Uint8Array(await (await get('art.jpg')).arrayBuffer()))
await writeFile('.nojekyll','')
