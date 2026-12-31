// Envia os formulários do site direto para o CRM do ITT. Cada campo com "name" vai com esse nome:
// campo novo precisa ser incluído também em netlify/lib/formularios.js, no repositório crm-teste.
{
const DESTINO='https://crm-teste-c686.netlify.app/site/entrada';
const f=document.getElementById('formulario'),geral=document.getElementById('erro-geral'),botao=f.querySelector('button');
const aberto=Date.now();
let envio=null;
const novoEnvio=()=>{const b=crypto.getRandomValues(new Uint8Array(16)),h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')};
const campos=n=>[...f.querySelectorAll('[name="'+n+'"]')];
const nomes=[...new Set([...f.querySelectorAll('[name]')].map(c=>c.name))];

// Um endereço pode abrir o formulário com uma opção já marcada, como /quero-ser-mentor.
for(const [n,v] of new URLSearchParams(location.search))for(const c of campos(n))if((c.type==='checkbox'||c.type==='radio')&&c.value===v)c.checked=true;

const valor=n=>{const cs=campos(n);
if(cs[0].type==='checkbox'){const m=cs.filter(c=>c.checked).map(c=>c.value);return n==='aceite'?m.length>0:m}
if(cs[0].type==='radio')return cs.find(c=>c.checked)?.value??'';
return cs[0].value.trim()};
function mostrar(n,texto){const e=document.getElementById('erro-'+n);if(!e)return;e.textContent=texto;const g=e.closest('.campo');
for(const c of campos(n))c.setAttribute('aria-invalid',String(!!texto));g.classList.toggle('com-erro',!!texto)}
const vazio=v=>v===false||v.length===0;
function conferir(){const erros={};
for(const g of f.querySelectorAll('.campo[data-obrigatorio]')){const n=g.dataset.campo;if(vazio(valor(n)))erros[n]=n==='aceite'?'Para enviar, é preciso autorizar o uso dos dados.':'Responda a esta pergunta.'}
if(!erros.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor('email')))erros.email='Confira o e-mail: falta o @ ou o domínio.';
const tel=valor('telefone');if(tel&&tel.replace(/\D/g,'').length<10)erros.telefone='Confira o número, com o DDD.';
return erros}
function apontar(erros){for(const n of nomes)mostrar(n,erros[n]??'');const p=nomes.find(n=>erros[n]);if(p)campos(p)[0].focus();return p}

f.addEventListener('input',e=>{if(e.target.name)mostrar(e.target.name,'')});
f.addEventListener('submit',async e=>{e.preventDefault();geral.textContent='';
if(apontar(conferir())){geral.textContent='Confira os campos indicados.';return}
// Se a pessoa tentar de novo após uma falha, o CRM reconhece o mesmo envio e não duplica.
envio??=novoEnvio();botao.disabled=true;botao.textContent='Enviando…';
const corpo={formulario:f.dataset.formulario,envio,segundos:Math.round((Date.now()-aberto)/1000)};
for(const n of nomes)corpo[n]=valor(n);
try{
const r=await fetch(DESTINO,{method:'POST',body:JSON.stringify(corpo)});// texto simples: dispensa a consulta prévia do navegador
const d=await r.json().catch(()=>({}));
if(!r.ok){apontar(d.erros??{});throw new Error(d.erro)}
document.getElementById('protocolo').textContent=d.protocolo??'';
document.getElementById('com-protocolo').hidden=!d.protocolo;
document.getElementById('prazo').hidden=!!d.semPrazo;
f.hidden=true;const s=document.getElementById('enviado');s.hidden=false;s.querySelector('h2').focus();s.scrollIntoView({block:'center'});
}catch(erro){geral.textContent=(erro instanceof TypeError||!erro.message)?'Não foi possível enviar agora. Espere um minuto e tente de novo, ou escreva para contato@institutotadao-itt.org.br.':erro.message}
finally{botao.disabled=false;botao.textContent='Enviar'}});
}
