// Optional: regenerate index.html from the editable sources using Node.js.
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const html=read('index.template.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace('<script src="model.js"></script><script src="app.js"></script>',()=>'<script>'+read('model.js')+'</script><script>'+read('app.js')+'</script>');
fs.writeFileSync(path.join(__dirname,'index.html'),html);
console.log('Built self-contained index.html');
