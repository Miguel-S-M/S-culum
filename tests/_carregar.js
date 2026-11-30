// Carrega o jogo como o navegador: cada <script src> do index.html, na ordem, como script separado.
// Uso nos testes: require('./_carregar.js')();  (depois de definir o document/localStorage falsos)
const fs=require('fs'),path=require('path');
module.exports=function carregar(raiz){
  raiz=raiz||path.join(__dirname,'..');
  const html=fs.readFileSync(path.join(raiz,'index.html'),'utf8');
  const arquivos=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
  if(!arquivos.length)throw new Error('nenhum <script src> encontrado no index.html');
  arquivos.forEach(f=>{(0,eval)(fs.readFileSync(path.join(raiz,f),'utf8')+'\n//# sourceURL='+f);});
  (0,eval)("global.__=function(n){return eval(n)};");
  return arquivos;
};
