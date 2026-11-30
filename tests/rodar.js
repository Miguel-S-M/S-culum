// Roda todos os testes (*.test.js) desta pasta e mostra um resumo.
// Uso: node tests/rodar.js            (saída resumida)
//      node tests/rodar.js -v         (mostra a saída completa de cada teste)
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const verbose=process.argv.includes('-v');
const arqs=fs.readdirSync(__dirname).filter(f=>f.endsWith('.test.js')).sort();
let falhas=0,total=0;
arqs.forEach(f=>{
  const r=spawnSync('node',[path.join(__dirname,f)],{encoding:'utf8',timeout:120000});
  const linhas=(r.stdout||'').split('\n'),ok=linhas.filter(l=>l.startsWith('OK')).length,fail=linhas.filter(l=>l.startsWith('FAIL'));
  const quebrou=r.status!==0;total+=ok;falhas+=fail.length+(quebrou?1:0);
  console.log((fail.length||quebrou?'✗':'✓')+' '+f.padEnd(48)+ok+' ok'+(fail.length?'  '+fail.length+' FALHA(S)':'')+(quebrou?'  ERRO DE EXECUÇÃO':''));
  fail.forEach(l=>console.log('     '+l));
  if(quebrou)console.log('     '+((r.stderr||'').split('\n').slice(0,6).join('\n     ')));
  if(verbose)console.log(r.stdout);
});
console.log('\n'+total+' verificações ok, '+falhas+' falha(s).');
process.exit(falhas?1:0);
