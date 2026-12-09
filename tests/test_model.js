/* Node.js regression and reproducible vectors for the independent RTL testbench. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const LabModel=require('../model.js');let checks=0;
function eq(a,b){assert.equal(a,b);checks++;}
const rows=[];
// Compare to an independent truth-table reference at each settled event.
// Vector fields: clk,rst,en,d8,expected dff Q,expected register Q8.
let a=new LabModel(1),b=new LabModel(8),ref1=0,ref8=0,prevC=0,prevR=0;
function sample(){eq(a.clk,b.clk);eq(a.rst,b.rst);eq(a.tick,b.tick);if((!prevR&&b.rst)||(!prevC&&b.clk)){ref1=b.rst?0:a.d;ref8=b.rst?0:b.en?b.d:ref8;}eq(a.q,ref1);eq(b.q,ref8);rows.push(`${b.clk} ${b.rst} ${b.en} ${b.d.toString(16)} ${a.q} ${b.q.toString(16)}`);prevC=b.clk;prevR=b.rst;}
function change(k,v){if(k==='d'){a.input(k,v&1);b.input(k,v);}else if(k==='en'){// One-bit model has no enable: advance its time only for alignment with the shared stimulus.
 b.input(k,v);if(a.tick<b.tick){a.tick=b.tick;a.record();}
}else{a.input(k,v);b.input(k,v);}if(a.tick<b.tick){a.tick=b.tick;a.record();}if(b.tick<a.tick){b.tick=a.tick;b.record();}sample();}
function half(){a.half();b.half();sample();}
// Explicit reset initializes real RTL before any output comparison.
change('rst',1);change('rst',0);
for(let v=0;v<256;v++){
 change('en',1);change('d',v);half();half();
 change('en',0);change('d',v^255);half();half();
 change('rst',1);change('en',1);half();change('rst',0);half();
 change('d',v);half();change('rst',1);change('rst',0);half();
}
for(const w of [1,8]){const m=new LabModel(w);eq(m.q,0);m.input('d',m.mask);eq(m.q,0);eq(m.tick,1);m.half();eq(m.tick,2);eq(m.q,m.mask);eq(m.edges,1);eq(m.accepted,1);m.half();eq(m.tick,4);m.input('rst',1);eq(m.tick,5);eq(m.q,0);m.pulse();eq(m.accepted,1);m.input('rst',0);eq(m.q,0);m.pulse();eq(m.q,m.mask);eq(m.accepted,2);eq(m.edges,3);eq(m.bandwidth(10).capacity,w*10/8);eq(m.bandwidth(10).duty,2/3);eq(m.bandwidth(10).effective,w*10/8*(2/3));m.restart();eq(m.bandwidth(10).effective,null);eq(m.history.length,1);for(let i=0;i<300;i++)m.pulse();eq(m.history.length,512);eq(m.edges,300);}
const out=path.join(__dirname,'vectors.txt');fs.writeFileSync(out,rows.join('\n')+'\n');console.log(`PASS: ${checks} assertions; ${rows.length} shared stimulus vectors written to tests/vectors.txt.`);
