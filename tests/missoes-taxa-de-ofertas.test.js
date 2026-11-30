const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S');let made=0,types={},givers={},tiers={};
__("var _qn0=qnew;qnew=function(){var n=S.qs.length;_qn0();if(S.qs.length>n){var q=S.qs[S.qs.length-1];global.__log.push(q);}}");
global.__log=[];
for(let i=0;i<400;i++){S.week++;__('pend=null');__('XP=null');S.cb=null;S.me.h=100;__('tick')();}
global.__log.forEach(q=>{types[q.t]=(types[q.t]||0)+1;givers[q.g]=(givers[q.g]||0)+1;tiers[q.tr]=(tiers[q.tr]||0)+1;});
console.log('ofertas em 400 semanas:',global.__log.length,JSON.stringify(types),JSON.stringify(givers),'níveis',JSON.stringify(tiers));
