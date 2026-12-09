/* Astral Virtual FPGA Laboratory V02 — deterministic educational model.
 * Time is in quarter-clock ticks; edges occur at even ticks.
 * Input changes are placed between clock edges (first at quarter-period,
 * then halfway to the next edge, with a finite resolution limit).
 * This is a behavioural model, not a Verilog interpreter or timing simulator. */
(function(root){
  'use strict';
  class LabModel {
    constructor(width=1){if(![1,8].includes(width))throw Error('Unsupported width');this.width=width;this.mask=(1<<width)-1;this.restart();}
    restart(){this.tick=0;this.d=0;this.q=0;this.clk=0;this.rst=0;this.en=1;this.edges=0;this.accepted=0;this.last='initial';this.assignment='initial';this.history=[];this.record();}
    snapshot(){return {tick:this.tick,d:this.d,q:this.q,clk:this.clk,rst:this.rst,en:this.en,edges:this.edges,accepted:this.accepted,last:this.last};}
    record(){this.history.push(this.snapshot());if(this.history.length>512)this.history.shift();}
    input(name,value){if(!['d','rst','en'].includes(name)|| (name==='en'&&this.width===1))throw Error('Invalid input');if(!Number.isInteger(value)||value<0||value>(name==='d'?this.mask:1))throw Error('Invalid value');if(this[name]===value)return;
      const next=(Math.floor(this.tick/2)+1)*2;
      if(next-this.tick>1/1024)this.tick+=(next-this.tick)/2;this[name]=value;
      if(name==='rst'&&value===1){this.q=0;this.last='reset';this.assignment='reset';} else this.last='input';this.record();
    }
    half(){this.tick=(Math.floor(this.tick/2)+1)*2;this.clk^=1;
      if(this.clk){this.edges++;if(this.rst){this.q=0;this.last='reset';}else if(this.en){this.q=this.d;this.accepted++;this.last='capture';}else this.last='hold';this.assignment=this.last;}
      else this.last='fall';this.record();
    }
    pulse(){if(this.clk)this.half();this.half();this.half();}
    bandwidth(mhz,requiredMB=0){const capacity=this.width*mhz/8;const duty=this.edges?this.accepted/this.edges:null;return {capacity,duty,effective:duty===null?null:capacity*duty,required:requiredMB,utilisation:requiredMB/capacity,actualBytes:this.accepted*this.width/8};}
  }
  if(typeof module!=='undefined'&&module.exports)module.exports=LabModel;else root.LabModel=LabModel;
})(typeof globalThis!=='undefined'?globalThis:this);
