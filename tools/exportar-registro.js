// Exporta do jogo (REG, materiais, consumíveis, conjuntos, mascotes...) para JSON.
// Uso: node tools/exportar-registro.js <pasta de saída>
const fs=require('fs'),path=require('path');
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='dataset'?{}:k==='style'?{}:k==='classList'?{add(){},remove(){},toggle(){}}:(typeof k==='symbol'?undefined:el()),set:()=>true,apply:()=>el()});
global.document={getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),head:el()};
global.window=global;global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.addEventListener=()=>{};global.setInterval=()=>0;global.setTimeout=()=>0;global.alert=()=>{};global.confirm=()=>true;
require(path.join(__dirname,'..','tests','_carregar.js'))();
const saida=process.argv[2]||'.',R=__('REG'),o={};
Object.keys(R).forEach(k=>{o[k]=Object.assign({id:k},R[k],{fxt:__('fxTxt')(R[k].fx)});});
fs.writeFileSync(path.join(saida,'reg.json'),JSON.stringify(o));
fs.writeFileSync(path.join(saida,'aux.json'),JSON.stringify({MATS:__('MATS'),DROP:__('DROP'),CSM:__('CSM'),SETS:__('SETS'),PETM:__('PETM'),BOMB:__('BOMB'),PETMAT:__('PETMAT')}));
console.log('registro exportado:',Object.keys(o).length,'entradas');
