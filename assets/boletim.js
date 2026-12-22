/* FinHub GX — robozinho do boletim (22/12/2026, pedido do usuário): no login do MATHEUS conta o que aconteceu desde o
   último acesso. Dados: GET /boletim no receptor (servidor/boletim.py). Estilos: assets/boletim.css. Só leitura. */
(function(){
  const CHAVE = 'finhub-boletim', LOGIN = 'finhub-boletim-login';
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch(e) { return {}; } };
  const gravar = d => { try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch(e) {} };
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
  const quando = s => { const d = new Date(s), h = new Date(); return `${d.toDateString() === h.toDateString() ? '' : `${p2(d.getDate())}/${p2(d.getMonth()+1)} `}${p2(d.getHours())}:${p2(d.getMinutes())}`; };
  const pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  let serie = 0;

  /* Robô de frente, cérebro à mostra sob a cúpula de vidro. humor: ok | mal | off */
  function robo(humor){
    const k = 'rb' + (++serie), u = n => `url(#${k}${n})`;
    const boca = humor === 'mal' ? '<path class="rb-boca" d="M84 163q16-9 32 0" fill="none" stroke="#1B1E27" stroke-width="5" stroke-linecap="round"/>'
      : humor === 'off' ? '<path d="M88 161h24" stroke="#1B1E27" stroke-width="5" stroke-linecap="round"/>'
      : '<g class="rb-boca"><path d="M80 155h40q-2 17-20 17t-20-17z" fill="#1B1E27"/><path d="M90 168q10-7 20 0-4 4-10 4t-10-4z" fill="#F08A80"/></g>';
    const olho = x => humor === 'off' ? `<path d="M${x-9} 134h18" stroke="#1B1E27" stroke-width="5" stroke-linecap="round"/>`
      : `<rect x="${x-10}" y="117" width="20" height="30" rx="7" fill="#12141B"/><rect x="${x-6}" y="121" width="7" height="9" rx="3" fill="#FFF"/><rect x="${x+2}" y="137" width="4" height="4" rx="2" fill="#FFF" opacity=".6"/>`;
    return `<svg class="rb rb-${humor}" viewBox="0 0 200 250" role="img" aria-label="Robozinho do Claude com o cérebro à mostra">
      <defs>
        <linearGradient id="${k}c" x1="0" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#F2A183"/><stop offset=".42" stop-color="#D97757"/><stop offset="1" stop-color="#9E4A2E"/></linearGradient>
        <linearGradient id="${k}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F8FB"/><stop offset=".45" stop-color="#AEB6C4"/><stop offset="1" stop-color="#5D6675"/></linearGradient>
        <radialGradient id="${k}b" cx=".38" cy=".25" r=".85"><stop offset="0" stop-color="#FFD3D6"/><stop offset=".5" stop-color="#F0979F"/><stop offset="1" stop-color="#B9545F"/></radialGradient>
        <radialGradient id="${k}v" cx=".35" cy=".2" r=".95"><stop offset="0" stop-color="#FFF" stop-opacity=".55"/><stop offset=".45" stop-color="#CFE6F7" stop-opacity=".14"/><stop offset="1" stop-color="#7FB2D6" stop-opacity=".38"/></radialGradient>
        <radialGradient id="${k}s"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse class="rb-sombra" cx="100" cy="238" rx="66" ry="9" fill="${u('s')}"/>
      <g class="rb-corpo">
        <g fill="${u('c')}">
          <rect x="54" y="190" width="18" height="42" rx="6"/><rect x="78" y="190" width="18" height="42" rx="6"/><rect x="104" y="190" width="18" height="42" rx="6"/><rect x="128" y="190" width="18" height="42" rx="6"/>
          <rect class="rb-braco e" x="12" y="138" width="34" height="24" rx="9"/><rect class="rb-braco d" x="154" y="138" width="34" height="24" rx="9"/>
        </g>
        <g class="rb-cerebro">
          <path d="M100 23C89 13 73 17 69 27 55 28 47 41 51 52 43 62 48 78 60 82 66 92 84 95 100 90 116 95 134 92 140 82 152 78 157 62 149 52 153 41 145 28 131 27 127 17 111 13 100 23Z" fill="${u('b')}"/>
          <g fill="none" stroke="#A5434F" stroke-width="3.200" stroke-linecap="round" opacity=".75"><path d="M100 24q-5 16 0 31t0 34"/><path d="M69 28q10 2 10 12M52 52q12-6 19 3t18 2M61 81q2-12 14-12t15-9M86 26q-2 10 6 15M74 88q0-8 9-9"/><path d="M131 28q-10 2-10 12M148 52q-12-6-19 3t-18 2M139 81q-2-12-14-12t-15-9M114 26q2 10-6 15M126 88q0-8-9-9"/></g>
          <g fill="none" stroke="#FFF" stroke-width="2.600" stroke-linecap="round" opacity=".6"><path d="M74 24q6-5 13-2M55 45q1-7 8-10M118 22q5-1 8 3"/></g>
          <g class="rb-sinapse" fill="#FFF3B0"><circle cx="72" cy="56" r="3.200"/><circle cx="122" cy="42" r="3.200"/><circle cx="104" cy="72" r="3.200"/><circle cx="136" cy="66" r="2.600"/><circle cx="88" cy="36" r="2.600"/></g>
        </g>
        <path d="M36 97V66C36 28 64 5 100 5s64 23 64 61v31z" fill="${u('v')}" stroke="#A9C9DF" stroke-opacity=".75" stroke-width="2"/>
        <path d="M49 74C47 44 60 25 80 17" fill="none" stroke="#FFF" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="M151 82c2-9 2-18 0-26" fill="none" stroke="#FFF" stroke-width="3.500" stroke-linecap="round" opacity=".5"/>
        <rect x="36" y="98" width="128" height="98" rx="17" fill="${u('c')}"/>
        <path d="M43 116q0-12 13-12h88" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round" opacity=".32"/>
        <rect x="29" y="87" width="142" height="17" rx="8.500" fill="${u('m')}"/>
        <g fill="#4B5361"><circle cx="42" cy="95.500" r="2.800"/><circle cx="158" cy="95.500" r="2.800"/></g>
        <g class="rb-luz"><circle cx="86" cy="95.500" r="3.400"/><circle cx="100" cy="95.500" r="3.400"/><circle cx="114" cy="95.500" r="3.400"/></g>
        <g class="rb-olhos">${olho(74)}${olho(126)}</g>
        ${humor === 'mal' ? '<path d="M62 109l20-5M138 109l-20-5" stroke="#1B1E27" stroke-width="4.500" stroke-linecap="round"/>' : ''}${boca}
      </g></svg>`;
  }

  const SECOES = [
    ['problemas', 'Precisa de atenção', 'atencao', 'Nada pedindo atenção.'],
    ['pendencias', 'Esperando você', 'atencao', ''],
    ['correcoes', 'O que deu errado e eu corrigi', 'corr', ''],
    ['aconteceu', 'O que rodou certo', 'ok', 'Nenhuma rotina registrou resultado neste período.'],
    ['feitos', 'O que eu fiz', 'ok', ''],
    ['sugestoes', 'Sugestões de melhoria', 'sug', '']];

  function item(i, visto){
    const novo = visto && i.em > visto ? '<span class="bo-novo">Novo</span>' : '';
    const cab = `<small>${i.modulo ? `${esc(i.modulo)} · ` : ''}${quando(i.em)}</small>${novo}`;
    const irPara = i.ir && window.PAINEL_TEM && PAINEL_TEM(i.ir) ? `<button type="button" class="bo-ir" data-ir="${esc(i.ir)}" aria-label="Abrir ${esc(i.modulo)}">Abrir ›</button>` : '';
    return `<li class="${i.tipo === 'erro' ? 'erro' : ''}"><p>${i.tipo === 'erro' ? '<b>Erro:</b> ' : ''}${esc(i.texto)}</p><div>${cab}${irPara}</div></li>`;
  }

  async function abrir(){
    const antes = ler(), agora = new Date(), hoje = iso(agora).slice(0, 10);
    // o boletim cobre o dia inteiro e o que veio desde o último acesso; reabrir no mesmo dia mantém o período
    const desde = antes.dia === hoje && antes.desde ? antes.desde : [antes.visto || `${hoje}T00:00:00`, `${hoje}T00:00:00`].sort()[0];
    let d = null, dlg = document.getElementById('boDlg');
    if (dlg && dlg.open) return;
    if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'boDlg'; dlg.setAttribute('aria-labelledby', 'boFala'); document.body.appendChild(dlg); }
    const tela = (humor, fala, corpo) => {
      dlg.innerHTML = `<div class="bo-robo">${robo(humor)}</div><div class="bo-lado"><div class="bo-balao"><h2 id="boFala" tabindex="-1">${esc(fala[0])}</h2><p>${esc(fala[1])}</p></div>
        <div class="bo-corpo">${corpo}</div><div class="bo-pe"><button type="button" class="btn pri" id="boOk">Entendi</button></div></div>`;
      dlg.querySelector('#boOk').onclick = () => dlg.close();
      dlg.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { dlg.close(); PAINEL_IR(b.dataset.ir); });
    };
    tela('ok', ['Só um instante…', 'Estou juntando as novidades.'], '');
    dlg.showModal();
    try {
      const r = await fetch(`${RECEPTOR}/boletim?desde=${encodeURIComponent(desde)}`, { cache:'no-store' });
      if (!r.ok) throw new Error(await r.text());
      d = await r.json();
    } catch(e) {
      tela('off', ['Não consegui montar o boletim', 'O computador do escritório não respondeu agora. Não sei dizer se está tudo certo.'], '');
      dlg.querySelector('#boOk').textContent = 'Fechar';
      return;                                         // não marca como visto: aparece de novo no próximo acesso
    }
    const h = agora.getHours(), ola = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    const erros = d.problemas.filter(i => i.tipo === 'erro').length, avisos = d.problemas.length - erros;
    const partes = [d.aconteceu.length ? pl(d.aconteceu.length, 'atualização deu certo', 'atualizações deram certo') : '', d.correcoes.length ? `corrigi ${pl(d.correcoes.length, 'erro', 'erros')}` : '',
      avisos ? `tenho ${pl(avisos, 'aviso', 'avisos')}` : '', d.pendencias.length ? `${pl(d.pendencias.length, 'item espera', 'itens esperam')} você` : ''].filter(Boolean);
    const lista = partes.length > 1 ? `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}` : partes[0] || 'nada de novo';
    const email = d.aconteceu.find(i => /^E-mail da GNRE de hoje/.test(i.texto));
    tela(erros ? 'mal' : 'ok', [`${ola}, Matheus! ${erros ? `Achei ${pl(erros, 'problema', 'problemas')}.` : 'Nenhum erro em aberto.'}`,
      `${/T00:00/.test(d.desde) && d.desde.slice(0, 10) === hoje ? 'Hoje' : `Desde ${quando(d.desde)}`}: ${lista}.${email ? ' O e-mail da GNRE de hoje já foi enviado.' : ''}`],
      SECOES.map(([k, tit, cls, vazio]) => d[k].length || vazio ? `<section class="bo-sec ${cls}"><h3>${tit}${d[k].length ? ` <span>${d[k].length}</span>` : ''}</h3>${d[k].length ? `<ul>${d[k].map(i => item(i, antes.visto)).join('')}</ul>` : `<p class="bo-vazio">${vazio}</p>`}</section>` : '').join(''));
    dlg.querySelector('#boFala').focus({ preventScroll:true });
    gravar({ dia:hoje, desde, visto:iso(agora) });
  }

  /* Aparece depois do login e na primeira abertura do dia; o botão no canto da tela inicial reabre. */
  function iniciar(){
    if (!OL.token || getUser() !== 'MATHEUS') return;
    const casa = document.getElementById('screenModules');
    if (casa) { const b = document.createElement('button'); b.type = 'button'; b.className = 'bo-botao'; b.innerHTML = `${robo('ok')}<span>Boletim do dia</span>`; b.onclick = abrir; casa.appendChild(b); }
    let login = false; try { login = !!sessionStorage.getItem(LOGIN); } catch(e) {}
    if (location.hash || !(login || ler().dia !== iso(new Date()).slice(0, 10))) return;   // aberto direto num módulo pelo painel: não interrompe
    try { sessionStorage.removeItem(LOGIN); } catch(e) {}
    const espera = () => document.documentElement.classList.contains('intro') ? setTimeout(espera, 300) : abrir();   // depois da abertura
    setTimeout(espera, 400);
  }
  window.BOLETIM = { abrir, robo };
  document.addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 0));
})();
