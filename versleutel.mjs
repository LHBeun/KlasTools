// Versleutelt alle docentpagina's in docent-bron/ met een wachtwoord.
// Gebruik:  node versleutel.mjs JouwWachtwoord
// docent-bron/economie/x.html  ->  economie/x.html (versleuteld)
// docent-bron/ staat in .gitignore: de onversleutelde versies komen nooit in de repo.
import {readFileSync,writeFileSync,readdirSync,statSync,mkdirSync} from 'node:fs';
import {join,relative,dirname} from 'node:path';
const pw=process.argv[2];
if(!pw){console.error('Gebruik: node versleutel.mjs <wachtwoord>');process.exit(1)}
const ITER=250000,enc=new TextEncoder(),b64=b=>Buffer.from(b).toString('base64');
const walk=d=>readdirSync(d).flatMap(f=>{const p=join(d,f);return statSync(p).isDirectory()?walk(p):p.endsWith('.html')?[p]:[]});
const files=walk('docent-bron');
for(const f of files){
  const plain=readFileSync(f,'utf8');
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const base=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt']);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(plain));
  const title=(plain.match(/<title>(.*?)<\/title>/)||[,'Docentenhandleiding'])[1];
  const out=join(relative('docent-bron',dirname(f)),f.split('/').pop());
  mkdirSync(dirname(out)||'.',{recursive:true});
  writeFileSync(out,lockPage(title,{s:b64(salt),i:b64(iv),c:b64(ct),n:ITER}));
  console.log('versleuteld:',out);
}
function lockPage(title,d){return `<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="robots" content="noindex">
<style>
:root{color-scheme:light dark;--bg:light-dark(#f4f1ea,#161a20);--card:light-dark(#fff,#20252d);--ink:light-dark(#1c2027,#eef0f2);--soft:light-dark(#5d6370,#a9afb8);--line:light-dark(#e2ddd2,#333a45);--acc:#e04a3b}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--ink);font:16px/1.55 "Segoe UI",system-ui,sans-serif;padding:20px}
.card{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:30px;max-width:420px;width:100%}
h1{font:700 26px ui-rounded,"Segoe UI",system-ui,sans-serif;margin:0 0 6px}p{color:var(--soft);margin:0 0 16px}
input{font:600 16px inherit;width:100%;padding:12px 14px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);min-height:48px}
button{margin-top:12px;width:100%;font:800 16px "Segoe UI",system-ui,sans-serif;border:0;border-radius:12px;padding:12px;min-height:48px;background:var(--ink);color:var(--bg);cursor:pointer}
input:focus-visible,button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}#m{color:var(--acc);font-weight:700;min-height:1.5em;margin-top:10px}a{color:inherit}
</style></head><body>
<form class="card" id="f"><h1>🔒 Docentmateriaal</h1><p>${title}. Vul het wachtwoord voor docenten in.</p>
<label for="pw" style="position:absolute;left:-9999px">Wachtwoord</label><input id="pw" type="password" autocomplete="current-password" placeholder="Wachtwoord" autofocus>
<button>Openen</button><div id="m" role="status"></div><p style="margin:14px 0 0;font-size:14px"><a href="./">← Terug naar het overzicht</a></p></form>
<script>
{const D=${JSON.stringify(d)};const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function open(pw,auto){try{const e=new TextEncoder();const b=await crypto.subtle.importKey('raw',e.encode(pw),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:u(D.s),iterations:D.n,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['decrypt']);
 const p=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u(D.i)},k,u(D.c)));
 try{sessionStorage.setItem('klastools-docent',pw)}catch(x){}document.open();document.write(p);document.close()}
 catch(x){if(!auto)document.getElementById('m').textContent=window.crypto&&crypto.subtle?'Dit wachtwoord klopt niet.':'Open deze pagina via de online link (https), niet als los bestand.';try{if(auto)sessionStorage.removeItem('klastools-docent')}catch(y){}}}
document.getElementById('f').onsubmit=e=>{e.preventDefault();document.getElementById('m').textContent='Even geduld…';open(document.getElementById('pw').value,false)};
let s=null;try{s=sessionStorage.getItem('klastools-docent')}catch(x){}if(s)open(s,true);}
</script></body></html>`}
