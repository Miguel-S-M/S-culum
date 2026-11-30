const fs=require('fs');const V={v:''};
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:k==='value'?V.v:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require('./_carregar.js')();
const S=__('S');global.CARDS=[];__("showCards=function(l){l.forEach(function(c){global.CARDS.push(c);});}");
let m=S.me;m.job='Guarda';m.cn={};m.tc={};m.hp=[];m.it=[{id:'fenix',how:'x',w:0}];m.sts=[];m.wp='Espada';
function go(label,pre){__('foe')('amb');const c=S.cb;c.fi=1;c.env='praca';c.objs=[];c.xs=[];c.e.hp=c.e.mhp=500;c.e.hit=5;c.e.a=[200,200];c.e.dist=0;S.me.h=50;S.me.m=700;S.me.it=pre?[{id:'fenix',how:'x',w:0}]:[];
 const aa=__('moves')().findIndex(x=>/^Atacar|^Soco/.test(x.n));__('cbAct')(aa);
 console.log(label,'| saúde',S.me.h,'| dinheiro',S.me.m,'| fênix?',__('owns')('fenix'),'| combate ativo?',!!S.cb,'| log:',S.log[0]);S.cb=null;}
go('com a pena',true);go('sem a pena',false);
