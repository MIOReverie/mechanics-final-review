
const fs = require('node:fs')
const path = require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
function data(file, mime){
 return 'data:'+mime+';base64,'+fs.readFileSync(path.join(__dirname,file)).toString('base64')
}
const page = read('index.html').replace('href="icon.svg"',()=>`href="${data('icon.svg','image/svg+xml')}"`)
 .replace(/<link rel="stylesheet" href="(.*?)">/g,(_,name)=>'<style>'+read(name).replace(/url\((fonts\/[^)]+)\)/g,(_,font)=>`url(${data('katex/'+font,'font/woff2')})`)+'</style>')
 .replace(/<script src="(.*?)"><\/script>/g,(_,name)=>'<script>'+read(name).replace(/<\/script/gi,'<\\/script')+'</script>')
fs.writeFileSync(path.join(__dirname,'..','工程力学期末复习-离线版.html'),page)
console.log('离线版已生成')
