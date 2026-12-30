/* Minhas tarefas (30/12/2026, pedido do usuário): checklist montado dos e-mails (servidor/tarefas.py). Só MATHEUS. */
const TF = { d:null, aba:'abertas', timer:0 };
const TF_GRUPOS = [['minha','Minhas anotações'],['responder','Responder ou resolver'],['pagar','Pagamentos e cobranças'],['boleto','Boletos pedidos pelas lojas'],['ver','Ler'],['copia','Você está só em cópia']];
const tfEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tfData = s => s ? `${s.slice(8,10)}/${s.slice(5,7)}` : '';
const tfHoje = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset()*60000).toISOString().slice(0,10); };
async function tfPedir(rota, corpo){
  const r = await fetch(`${RECEPTOR}/tarefas${rota}`, corpo ? { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(corpo) } : { cache:'no-store' });
  if (!r.ok) throw new Error(await r.text());
  const d = await r.json(); if (!d || !Array.isArray(d.itens)) throw new Error('resposta inesperada'); return d;
}
async function abrirTarefas(){
  if (getUser() !== 'MATHEUS') return irInicio();
  show('screenTarefas'); window.scrollTo(0,0);
  $('tfLer').onclick = () => tfAcao('/ler', {}); $('tfForm').onsubmit = tfCriar;
  if (!TF.d) $('tfCorpo').innerHTML = '<div class="vazio">Carregando suas tarefas…</div>';
  try { TF.d = await tfPedir(''); tfDesenhar(); }
  catch(e) { if (!TF.d) $('tfCorpo').innerHTML = '<div class="vazio">Não consegui carregar as tarefas agora. Vou tentar de novo em 20 segundos.</div>'; tfDepois(20000); }
}
function tfDepois(ms){ clearTimeout(TF.timer); TF.timer = setTimeout(async () => {
  if (!$('screenTarefas').classList.contains('active')) return;
  try { TF.d = await tfPedir(''); tfDesenhar(); } catch(e) { tfDepois(20000); } }, ms); }
async function tfAcao(rota, corpo){
  $('tfErro').textContent = '';
  try { TF.d = await tfPedir(rota, corpo); } catch(e) { $('tfErro').textContent = 'Não consegui gravar agora. Tente de novo.'; }
  tfDesenhar();
}
function tfCriar(ev){
  ev.preventDefault(); const t = $('tfTexto').value.trim(); if (!t) return $('tfTexto').focus();
  tfAcao('', { acao:'criar', texto:t, venc:$('tfVenc').value }).then(() => { if (!$('tfErro').textContent) { $('tfTexto').value = ''; $('tfVenc').value = ''; } $('tfTexto').focus(); });
}
function tfItem(t){
  const h = tfHoje(), dias = Math.round((new Date(h) - new Date(t.quando.slice(0,10))) / 864e5), id = 'tf-' + t.id;
  const idade = dias <= 0 ? 'hoje' : dias === 1 ? 'ontem' : `há ${dias} dias`;
  const prazo = t.venc && !t.feito ? `<span class="p">${t.venc < h ? 'Venceu em' : t.venc === h ? 'Vence hoje,' : 'Vence em'} ${tfData(t.venc)}</span> · ` : '';
  const feito = t.feito ? (t.como === 'respondido' ? `Você respondeu ou encaminhou em ${tfData(t.em)}` : `Feita em ${tfData(t.em)}`) + ' · ' : '';
  return `<li class="tf-i ${t.feito?'ok':''}"><input type="checkbox" id="${id}" data-id="${t.id}" ${t.feito?'checked':''}>
    <div class="c"><label for="${id}">${tfEsc(t.assunto)}</label>
    <div class="m">${prazo}${feito}${t.de ? tfEsc(t.de) + ' · ' : ''}${tfData(t.quando)} (${idade})${t.anexos ? ` · ${t.anexos} anexo${t.anexos>1?'s':''}` : ''}</div>
    ${t.texto ? `<div class="x">${tfEsc(t.texto)}</div>` : ''}</div>
    ${t.email ? (ONLINE ? '' : `<button class="btn" type="button" data-abrir="${t.id}" aria-label="Abrir e-mail: ${tfEsc(t.assunto)}">Abrir e-mail</button>`) : `<button class="btn" type="button" data-apagar="${t.id}" aria-label="Apagar: ${tfEsc(t.assunto)}">Apagar</button>`}</li>`;
}
function tfDesenhar(){
  const D = TF.d; if (!D) return;
  const foco = document.activeElement && document.activeElement.id, on = D.lendo;
  $('tfLer').disabled = on; $('tfLer').textContent = on ? 'Lendo e-mails…' : 'Ler e-mails agora';
  $('tfAtual').textContent = D.lido ? `E-mails lidos em ${tfData(D.lido)} às ${D.lido.slice(11,16)}` : 'Os e-mails ainda não foram lidos';
  $('tfAviso').textContent = [D.erro, ...(D.suspeitos||[]).map(s => `Cuidado: o e-mail "${s.assunto}" (${tfData(s.quando)}) parece golpe. Não clique nos links dele.`)].filter(Boolean).join(' ');
  const ab = D.itens.filter(t => !t.feito), ft = D.itens.filter(t => t.feito);
  $('tfAbas').innerHTML = [['abertas',`A fazer (${ab.filter(t=>t.grupo!=='copia').length})`],['feitas',`Feitas nos últimos 7 dias (${ft.length})`]].map(([k,n]) =>
    `<button class="btn" type="button" data-aba="${k}" aria-pressed="${TF.aba===k}">${n}</button>`).join('');
  const l = TF.aba === 'abertas' ? ab : ft;
  const ord = (a,b) => (a.venc||'9') < (b.venc||'9') ? -1 : (a.venc||'9') > (b.venc||'9') ? 1 : a.quando < b.quando ? 1 : -1;
  $('tfCorpo').innerHTML = TF_GRUPOS.map(([g,n]) => { const x = l.filter(t => t.grupo === g).sort(ord);
    return x.length ? `<section class="tf-g"><h2>${n} <span>(${x.length})</span></h2><ul class="tf-l">${x.map(tfItem).join('')}</ul></section>` : ''; }).join('')
    || `<div class="vazio">${TF.aba === 'abertas' ? 'Nada pendente. Tudo em dia.' : 'Nenhuma tarefa feita nos últimos 7 dias.'}</div>`;
  $('tfAbas').querySelectorAll('[data-aba]').forEach(b => b.onclick = () => { TF.aba = b.dataset.aba; tfDesenhar(); });
  $('tfCorpo').querySelectorAll('input[data-id]').forEach(c => c.onchange = () => tfAcao('', { acao:'marcar', id:c.dataset.id, ok:c.checked }));
  $('tfCorpo').querySelectorAll('[data-abrir]').forEach(b => b.onclick = () => tfAcao('/abrir', { id:b.dataset.abrir }));
  $('tfCorpo').querySelectorAll('[data-apagar]').forEach(b => b.onclick = () => { if (confirm('Apagar esta anotação?')) tfAcao('', { acao:'apagar', id:b.dataset.apagar }); });
  if (foco && $(foco)) $(foco).focus();
  if (on) tfDepois(6000);
}
/* Número de tarefas abertas no cartão da tela inicial */
async function tfCartao(){
  const c = document.querySelector('.tile[data-id="minhas-tarefas"] .tt'); if (!c || getUser() !== 'MATHEUS') return;
  try { const d = await tfPedir(''); TF.d = d; const x = document.querySelector('.tile[data-id="minhas-tarefas"] .tt'); if (x && d.abertas && !x.parentNode.querySelector('.tf-n')) x.insertAdjacentHTML('afterend', `<span class="tf-n">${d.abertas} a fazer</span>`); } catch(e) {}
}
