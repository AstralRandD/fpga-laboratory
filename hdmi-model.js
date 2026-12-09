/* Experiment 016. Ideal parallel RGB receiver output; independent of DOM. */
(function(root){'use strict';
const W=16,H=12,HT=24,VT=16;
const profiles={ '576p50':{w:720,h:576,ht:864,vt:625,fps:50,mhz:27},'720p50':{w:1280,h:720,ht:1980,vt:750,fps:50,mhz:74.25},'1080p50':{w:1920,h:1080,ht:2640,vt:1125,fps:50,mhz:148.5}};
const palette={s:[88,165,219],c:[242,243,219],m:[91,113,145],g:[94,151,67],d:[37,84,45],r:[171,55,35],b:[210,172,110],k:[51,48,46],w:[245,218,127],t:[124,87,52],p:[129,134,140]};
const scene=['ssssccssssssssss','sssccccssssssccs','ssssssssmssscccs','ssmssssmmmssssss','smmmssmmmmmssmss','mmmmmmmmmmmmmmmm','gggggggrrrrggggg','ggggggrrrrrrgggg','ggggggbbbbbbgggg','ddggggbwbbwbggdd','ddggggbbkkbbggdd','ggggppppppppppgg'];
function pixel(x,y,pattern){if(x>=W||y>=H)return [0,0,0]; if(pattern==='bars')return [[255,255,255],[255,255,0],[0,255,255],[0,255,0],[255,0,255],[255,0,0],[0,0,255],[0,0,0]][x>>1].slice();if(pattern==='ramp'){const v=Math.round(x*255/(W-1));return [v,v,v];}return palette[scene[y][x]].slice();}
function grey(rgb){return (77*rgb[0]+150*rgb[1]+29*rgb[2])>>8;}
function signal(x,y,pattern='scene'){const de=x<W&&y<H;return {x,y,de:+de,hs:+(x>=18&&x<21),vs:+(y===13),rgb:de?pixel(x,y,pattern):[0,0,0]};}
function rates(p){return {bus:p.mhz*3,active:p.w*p.h*p.fps*3/1e6,mono:p.w*p.h*p.fps/1e6,duty:p.w*p.h/(p.ht*p.vt)};}
class Receiver{
 constructor(pattern='scene'){this.pattern=pattern;this.restart();}
 restart(){this.x=0;this.y=0;this.cycles=0;this.writes=0;this.frames=0;this.history=[];this.store=Array(W*H).fill(null);this.last=null;}
 tick(){const s=signal(this.x,this.y,this.pattern);s.n=this.cycles;s.addr=s.de?s.y*W+s.x:null;s.luma=grey(s.rgb);if(s.de){this.store[s.addr]=s.rgb.slice();this.writes++;}this.last=s;this.history.push(s);if(this.history.length>HT*VT)this.history.shift();this.cycles++;if(++this.x===HT){this.x=0;if(++this.y===VT){this.y=0;this.frames++;}}return s;}
 line(){do{this.tick();}while(this.x!==0);}
 frame(){do{this.tick();}while(this.x!==0||this.y!==0);}
}
const api={W,H,HT,VT,profiles,pixel,grey,signal,rates,Receiver};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HDMI=api;
})(globalThis);
