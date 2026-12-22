/* FinHub GX — boneco das Automações e temas de época (22/12/2026, pedido do usuário).
   Só visual: não lê nem altera dados. Usado por portal-financeiro.html; estilos em assets/epocas.css.
   Tema novo: acrescente em TEMAS (período, frase, enfeites, acessório do boneco e cena).
   Teste de um tema: abra o portal com ?epoca=<id> (ex.: ?epoca=junina) ou use "Ver outro tema" (só MATHEUS). */
(function(){
  /* ---------- Boneco ---------- */
  const ACESSORIOS = {
    natal:'<path d="M28 32 L62 2 L92 32Z" fill="#C62828"/><rect x="24" y="27" width="72" height="9" rx="4" fill="#FFF" stroke="#E4E7EC"/><circle cx="62" cy="5" r="6" fill="#FFF" stroke="#E4E7EC"/>',
    anonovo:'<path d="M44 31 L60 0 L76 31Z" fill="#E0A526"/><path d="M50 20h20M54 11h12" stroke="#FFF" stroke-width="3"/><circle cx="60" cy="2" r="4" fill="#FF641C"/>',
    carnaval:'<path d="M32 40q28-10 56 0q2 20-14 20q-10 0-14-9q-4 9-14 9q-16 0-14-20z" fill="#7C3AED"/><rect x="42" y="44" width="7" height="10" fill="#FFF"/><rect x="71" y="44" width="7" height="10" fill="#FFF"/><path d="M86 40q12-14 8-32q-14 10-14 30z" fill="#16A34A"/>',
    pascoa:'<g fill="#FFF" stroke="#D0D5DD"><ellipse cx="44" cy="14" rx="8" ry="18"/><ellipse cx="76" cy="14" rx="8" ry="18"/></g><g fill="#F9A8D4"><ellipse cx="44" cy="15" rx="3.5" ry="12"/><ellipse cx="76" cy="15" rx="3.5" ry="12"/></g>',
    flor:'<g fill="#EC4899"><circle cx="86" cy="20" r="6"/><circle cx="96" cy="27" r="6"/><circle cx="92" cy="38" r="6"/><circle cx="80" cy="38" r="6"/><circle cx="76" cy="27" r="6"/></g><circle cx="86" cy="30" r="5" fill="#FACC15"/>',
    junina:'<ellipse cx="60" cy="30" rx="50" ry="7" fill="#D9A441"/><path d="M38 29q0-22 22-22t22 22z" fill="#E7BC63"/><path d="M38 27q22 6 44 0" stroke="#C62828" stroke-width="5" fill="none"/>',
    gravata:'<path d="M54 62h12l-3 7 5 17-8 8-8-8 5-17z" fill="#1D4ED8"/>',
    brasil:'<path d="M32 31q0-20 28-20t28 20z" fill="#15803D"/><rect x="78" y="25" width="26" height="6" rx="3" fill="#FACC15"/>',
    crianca:'<path d="M34 31q0-22 26-22t26 22z" fill="#2563EB"/><path d="M52 10q8-3 16 0l3 21H49z" fill="#FACC15"/><path d="M60 9V2M53 2h14" stroke="#DC2626" stroke-width="4"/>',
    oculos:'<rect x="34" y="42" width="20" height="13" rx="3" fill="#151820"/><rect x="66" y="42" width="20" height="13" rx="3" fill="#151820"/><path d="M54 46h12" stroke="#151820" stroke-width="4"/>',
    bruxa:'<ellipse cx="60" cy="30" rx="46" ry="6" fill="#3B2A55"/><path d="M40 29L66 0l14 29z" fill="#4C3575"/><path d="M41 26q19 6 38 0" stroke="#FF641C" stroke-width="5" fill="none"/>'
  };
  const FALA_ESTADO = { ok:'feliz', mal:'preocupado', rodando:'trabalhando', off:'dormindo' };
  function boneco(estado, acessorio){
    const olhos = estado === 'off'
      ? '<path d="M37 52h12M71 52h12" stroke="#151820" stroke-width="4"/>'
      : estado === 'mal'
        ? '<g class="bn-olhos"><rect x="40" y="46" width="7" height="11" fill="#151820"/><rect x="73" y="46" width="7" height="11" fill="#151820"/></g><path d="M36 43l12-5M84 43l-12-5" stroke="#151820" stroke-width="3.5"/><path d="M53 68q7-6 14 0" stroke="#151820" stroke-width="3" fill="none"/>'
        : '<g class="bn-olhos"><rect x="40" y="44" width="7" height="12" fill="#151820"/><rect x="73" y="44" width="7" height="12" fill="#151820"/></g>' + (estado === 'ok' ? '<path d="M52 62q8 8 16 0" stroke="#151820" stroke-width="3" fill="none"/>' : '');
    const extra = estado === 'mal' ? '<g class="bn-alerta"><path d="M108 8v14" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/><circle cx="108" cy="32" r="3.5" fill="#DC2626"/></g><path class="bn-gota" d="M22 34q-6 9 0 12q6-3 0-12z" fill="#60A5FA"/>'
      : estado === 'off' ? '<g class="bn-zzz" fill="none" stroke="#98A2B3" stroke-width="3"><path d="M96 26h9l-9 10h9"/><path d="M108 8h8l-8 9h8"/></g>' : '';
    return `<svg class="bn bn-${estado}" viewBox="0 -4 122 110" role="img" aria-label="Boneco ${FALA_ESTADO[estado] || ''}">
      <ellipse class="bn-sombra" cx="60" cy="100" rx="38" ry="4"/>
      <g class="bn-corpo">
        <g fill="#D97757"><rect class="bn-pe p1" x="30" y="76" width="9" height="20"/><rect class="bn-pe p2" x="45" y="76" width="9" height="20"/><rect class="bn-pe p1" x="66" y="76" width="9" height="20"/><rect class="bn-pe p2" x="81" y="76" width="9" height="20"/>
        <rect class="bn-braco e" x="11" y="50" width="16" height="13"/><rect class="bn-braco d" x="93" y="50" width="16" height="13"/><rect x="24" y="30" width="72" height="50"/></g>
        ${olhos}${ACESSORIOS[acessorio] || ''}
      </g>${extra}</svg>`;
  }

  /* ---------- Calendário ---------- */
  const dia = (a, m, d) => new Date(a, m - 1, d);
  const mais = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  function pascoa(a){ // Meeus/Jones/Butcher
    const c=a%19,b=Math.floor(a/100),e=a%100,f=Math.floor(b/4),g=b%4,h=Math.floor((b+8)/25),i=Math.floor((b-h+1)/3),
      k=(19*c+b-f-i+15)%30,l=Math.floor(e/4),m=e%4,n=(32+2*g+2*l-k-m)%7,o=Math.floor((c+11*k+22*n)/451),p=k+n-7*o+114;
    return dia(a, Math.floor(p/31), p%31+1);
  }
  const domingo2 = (a, m) => { const p = dia(a, m, 1); return dia(a, m, 1 + (7 - p.getDay()) % 7 + 7); };      // 2º domingo do mês
  const blackFriday = a => { const p = dia(a, 11, 1); return dia(a, 11, 1 + (4 - p.getDay() + 7) % 7 + 22); }; // sexta após a 4ª quinta
  const falta = (hoje, alvo) => Math.round((alvo - hoje) / 864e5);
  const conta = (hoje, alvo, nome, noDia) => { const n = falta(hoje, alvo); return n > 1 ? `Faltam ${n} dias para ${nome}.` : n === 1 ? `É amanhã: ${nome}!` : n === 0 ? noDia : ''; };

  /* ---------- Desenhos ---------- */
  const s = (vb, c) => `<svg viewBox="${vb}" aria-hidden="true">${c}</svg>`;
  const P = {
    neve: c => s('0 0 24 24', `<g stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/><path d="M9 4l3 3 3-3M9 20l3-3 3 3"/></g>`),
    confete: c => s('0 0 24 24', `<rect x="8" y="4" width="8" height="15" rx="1" fill="${c}"/>`),
    coracao: c => s('0 0 24 24', `<path d="M12 21C2 14 2 4 8 4q3 0 4 3 1-3 4-3c6 0 6 10-4 17z" fill="${c}"/>`),
    balao: c => s('0 0 24 34', `<ellipse cx="12" cy="11" rx="9" ry="11" fill="${c}"/><path d="M12 22v11" stroke="#98A2B3"/>`),
    ovo: c => s('0 0 24 30', `<path d="M12 1c6 0 10 10 10 17s-4 11-10 11S2 25 2 18 6 1 12 1z" fill="${c}"/><path d="M3 17l4-4 5 4 5-4 4 4" stroke="#FFF" stroke-width="2.5" fill="none"/>`),
    estrela: c => s('0 0 24 24', `<path d="M12 1l3 8 8 .5-6.500 5L19 23l-7-5-7 5 2.500-8.500L1 9.500 9 9z" fill="${c}"/>`),
    morcego: c => s('0 0 32 18', `<path d="M16 5l2-3 1 4q6-5 12-2-5 2-5 8-4-2-6 0-2 1-4 5-2-4-4-5-2-2-6 0 0-6-5-8 6-3 12 2l1-4z" fill="${c}"/>`)
  };
  const CENA = {
    natal: s('0 0 150 110', `<rect x="68" y="84" width="14" height="16" fill="#7A4A25"/><g fill="#15803D"><path d="M75 12l24 30H51z"/><path d="M75 30l32 34H43z"/><path d="M75 50l40 38H35z"/></g>
      <path d="M75 2l3 7 7 .5-5.500 4.500 2 7-6.500-4-6.500 4 2-7L65 9.500l7-.5z" fill="#FACC15" class="ep-pisca a"/>
      ${[[66,34,'a'],[84,40,'b'],[60,56,'c'],[78,58,'a'],[94,62,'b'],[50,80,'b'],[68,76,'c'],[86,80,'a'],[102,82,'c']].map((b,i)=>`<circle class="ep-pisca ${b[2]}" cx="${b[0]}" cy="${b[1]}" r="3.600" fill="${['#FACC15','#EF4444','#FF641C'][i%3]}"/>`).join('')}
      <rect x="6" y="78" width="28" height="22" fill="#C62828"/><path d="M20 78v22M6 88h28" stroke="#FACC15" stroke-width="4"/><path d="M20 78q-9-12-12-3zM20 78q9-12 12-3z" fill="#FACC15"/>
      <rect x="118" y="84" width="24" height="16" fill="#FF641C"/><path d="M130 84v16" stroke="#FFF" stroke-width="4"/><path d="M130 84q-8-10-10-2zM130 84q8-10 10-2z" fill="#FFF" stroke="#E4E7EC"/>`),
    fogos: s('0 0 150 110', [[45,42,'#FF641C','a',26],[104,34,'#E0A526','b',30],[78,78,'#2563EB','c',20]].map(f=>`<g class="ep-pisca ${f[3]}" stroke="${f[2]}" stroke-width="3" stroke-linecap="round">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,x=Math.cos(a),y=Math.sin(a);return `<path d="M${(f[0]+x*8).toFixed(1)} ${(f[1]+y*8).toFixed(1)}L${(f[0]+x*f[4]).toFixed(1)} ${(f[1]+y*f[4]).toFixed(1)}"/>`}).join('')}</g>`).join('')),
    junina: s('0 0 150 110', `<path d="M48 98l56-12M46 86l58 12" stroke="#7A4A25" stroke-width="10" stroke-linecap="round"/><g class="ep-chama"><path d="M75 14q32 34 20 60-6 14-20 14t-20-14q-8-22 8-34 2 10 8 10 8-16 4-36z" fill="#FF641C"/><path d="M76 50q16 18 8 30-3 6-9 6t-9-6q-4-10 4-16 6 0 6-14z" fill="#FACC15"/></g>`),
    itens: (t, cs) => s('0 0 150 110', cs.map((c,i)=>`<g transform="translate(${[14,56,98][i]} ${[34,14,34][i]}) scale(1.6)">${P[t](c).replace(/<\/?svg[^>]*>/g,'')}</g>`).join('')),
    abobora: s('0 0 150 110', `<path d="M72 26q0-14 12-16" stroke="#15803D" stroke-width="7" fill="none"/><g fill="#EA6A12"><ellipse cx="50" cy="62" rx="24" ry="34"/><ellipse cx="100" cy="62" rx="24" ry="34"/><ellipse cx="75" cy="62" rx="26" ry="37" fill="#FF7A22"/></g><g fill="#2B1A0E"><path d="M52 58l9-14 9 14zM80 58l9-14 9 14zM46 70q29 22 58 0-6 22-29 22T46 70z"/></g>`),
    sacola: s('0 0 150 110', `<path d="M42 38h66l6 62H36z" fill="#151820" stroke="#667085"/><path d="M58 46V30q17-24 34 0v16" stroke="#FF641C" stroke-width="5" fill="none"/><path d="M90 58L60 90" stroke="#FF641C" stroke-width="6"/><g fill="none" stroke="#FF641C" stroke-width="5"><circle cx="63" cy="63" r="6"/><circle cx="87" cy="85" r="6"/></g>`)
  };

  /* ---------- Temas (primeiro que bater com a data vale) ---------- */
  const TEMAS = [
    { id:'natal', nome:'Natal', de:a=>dia(a,12,1), ate:a=>dia(a,12,26), titulo:'Feliz Natal, equipe do Financeiro!', frase:h=>conta(h,dia(h.getFullYear(),12,25),'o Natal','Hoje é Natal. Boas festas!')||'Que a festa tenha sido ótima!',
      cor:'#C62828', luz:['#EF4444','#FACC15','#22C55E','#FF641C'], forma:'luz', cai:'neve', cores:['#A9C1DE','#BCD0E8'], cena:CENA.natal, ac:'natal' },
    { id:'anonovo', nome:'Ano Novo', de:a=>dia(a,12,27), ate:a=>dia(a,12,31), titulo:'Boas festas, equipe do Financeiro!', frase:h=>conta(h,dia(h.getFullYear()+1,1,1),'o Ano Novo',''),
      cor:'#B7791F', luz:['#E0A526','#F5D37A','#FF641C'], forma:'luz', cai:'confete', cores:['#E0A526','#FF641C','#98A2B3'], cena:CENA.fogos, ac:'anonovo' },
    { id:'anonovo', oculto:true, de:a=>dia(a,1,1), ate:a=>dia(a,1,6), titulo:'Feliz Ano Novo, equipe do Financeiro!', frase:h=>`Que ${h.getFullYear()} venha com tudo no azul.`,
      cor:'#B7791F', luz:['#E0A526','#F5D37A','#FF641C'], forma:'luz', cai:'confete', cores:['#E0A526','#FF641C','#98A2B3'], cena:CENA.fogos, ac:'anonovo' },
    { id:'carnaval', nome:'Carnaval', de:a=>mais(pascoa(a),-52), ate:a=>mais(pascoa(a),-46), titulo:'É Carnaval no FinHub!', frase:()=>'Bom descanso e boa folia.',
      cor:'#7C3AED', luz:['#7C3AED','#16A34A','#FACC15','#EC4899'], forma:'bola', cai:'confete', cores:['#7C3AED','#16A34A','#EAB308','#EC4899'], cena:CENA.itens('estrela',['#7C3AED','#FACC15','#16A34A']), ac:'carnaval' },
    { id:'pascoa', nome:'Páscoa', de:a=>mais(pascoa(a),-7), ate:a=>pascoa(a), titulo:'Feliz Páscoa, equipe do Financeiro!', frase:h=>conta(h,pascoa(h.getFullYear()),'a Páscoa','Hoje é Páscoa!'),
      cor:'#7C5CBF', luz:['#F9A8D4','#A5B4FC','#86EFAC','#FDE68A'], forma:'bola', cai:'ovo', cores:['#F9A8D4','#A5B4FC','#86EFAC'], cena:CENA.itens('ovo',['#F472B6','#818CF8','#4ADE80']), ac:'pascoa' },
    { id:'maes', nome:'Dia das Mães', de:a=>mais(domingo2(a,5),-7), ate:a=>domingo2(a,5), titulo:'Feliz Dia das Mães!', frase:h=>conta(h,domingo2(h.getFullYear(),5),'o Dia das Mães','É hoje. Parabéns a todas as mães!'),
      cor:'#BE185D', luz:['#F472B6','#FDA4AF','#FBCFE8'], forma:'bola', cai:'coracao', cores:['#F9A8D4','#FDA4AF'], cena:CENA.itens('coracao',['#F472B6','#EC4899','#F472B6']), ac:'flor' },
    { id:'junina', nome:'Festa Junina', de:a=>dia(a,6,1), ate:a=>dia(a,6,30), titulo:'Arraiá do Financeiro!', frase:()=>'Olha a guia vencendo! É mentira!',
      cor:'#B45309', luz:['#EF4444','#FACC15','#2563EB','#22C55E','#FF641C'], forma:'bandeira', cai:'estrela', cores:['#FBBF24','#FB923C'], cena:CENA.junina, ac:'junina' },
    { id:'pais', nome:'Dia dos Pais', de:a=>mais(domingo2(a,8),-7), ate:a=>domingo2(a,8), titulo:'Feliz Dia dos Pais!', frase:h=>conta(h,domingo2(h.getFullYear(),8),'o Dia dos Pais','É hoje. Parabéns a todos os pais!'),
      cor:'#1D4ED8', luz:['#1D4ED8','#93C5FD','#FF641C'], forma:'bola', cai:'estrela', cores:['#93C5FD','#BFDBFE'], cena:CENA.itens('estrela',['#60A5FA','#1D4ED8','#60A5FA']), ac:'gravata' },
    { id:'brasil', nome:'Independência', de:a=>dia(a,9,1), ate:a=>dia(a,9,7), titulo:'Semana da Independência', frase:h=>conta(h,dia(h.getFullYear(),9,7),'o 7 de Setembro','Hoje é 7 de Setembro!'),
      cor:'#15803D', luz:['#15803D','#FACC15','#2563EB'], forma:'bandeira', cai:'confete', cores:['#22C55E','#EAB308','#3B82F6'], cena:CENA.itens('estrela',['#15803D','#FACC15','#2563EB']), ac:'brasil' },
    { id:'criancas', nome:'Dia das Crianças', de:a=>dia(a,10,5), ate:a=>dia(a,10,12), titulo:'Semana das Crianças', frase:h=>conta(h,dia(h.getFullYear(),10,12),'o Dia das Crianças','Hoje é Dia das Crianças!'),
      cor:'#2563EB', luz:['#EF4444','#FACC15','#2563EB','#22C55E'], forma:'bola', sobe:true, cai:'balao', cores:['#F87171','#60A5FA','#FBBF24','#4ADE80'], cena:CENA.itens('balao',['#EF4444','#2563EB','#FACC15']), ac:'crianca' },
    { id:'halloween', nome:'Halloween', de:a=>dia(a,10,26), ate:a=>dia(a,10,31), titulo:'Halloween no FinHub', frase:()=>'Assustador mesmo é guia com multa.',
      cor:'#6D28D9', luz:['#FF641C','#7C3AED','#A3E635'], forma:'luz', cai:'morcego', cores:['#8B7BA8','#6B5B8A'], cena:CENA.abobora, ac:'bruxa' },
    { id:'blackfriday', nome:'Black Friday', de:a=>mais(blackFriday(a),-4), ate:a=>mais(blackFriday(a),3), titulo:'Semana da Black Friday', frase:h=>conta(h,blackFriday(h.getFullYear()),'a Black Friday','É hoje! Boas vendas às lojas.')||'Agora é acompanhar o faturamento.',
      cor:'#151820', luz:['#FF641C','#667085','#FFB38A'], forma:'luz', cai:'confete', cores:['#FF641C','#98A2B3'], cena:CENA.sacola, ac:'oculos' }
  ];
  // na prévia mostra quando o tema aparece (próxima vez), no lugar da contagem de dias
  const periodo = t => { const h = hoje0(); let a = h.getFullYear(); if (t.ate(a) < h) a++; const f = d => d.toLocaleDateString('pt-BR', { day:'2-digit', month:'2-digit' }); return `Prévia: este tema aparece de ${f(t.de(a))} a ${f(t.ate(a))}/${a}.`; };
  const hoje0 = () => { const n = new Date(); return dia(n.getFullYear(), n.getMonth() + 1, n.getDate()); };
  const daData = h => TEMAS.find(t => h >= t.de(h.getFullYear()) && h <= t.ate(h.getFullYear())) || null;

  /* ---------- Estado ---------- */
  let previa = null;
  try { previa = new URLSearchParams(location.search).get('epoca'); } catch(e) {}
  const ligado = () => { try { return localStorage.getItem('finhub-enfeites') !== 'nao'; } catch(e) { return true; } };
  const tema = () => previa ? TEMAS.find(t => t.id === previa) || null : daData(hoje0());
  const ativo = () => previa || ligado() ? tema() : null;

  function aplicar(){
    document.querySelectorAll('.ep-varal,.ep-fundo,.ep-login,.ep-saud').forEach(e => e.remove());
    const t = ativo(), raiz = document.documentElement;
    if (t) { raiz.setAttribute('data-epoca', t.id); raiz.style.setProperty('--ep-cor', t.cor); } else { raiz.removeAttribute('data-epoca'); }
    if (t) {
      const varal = n => { const v = document.createElement('div'); v.className = 'ep-varal'; v.setAttribute('aria-hidden', 'true');
        v.innerHTML = [...Array(n)].map((_, i) => `<i class="${t.forma} ${'abc'[i%3]}" style="--c:${t.luz[i % t.luz.length]}"></i>`).join(''); return v; };
      // poucas peças e só transform: este computador tem pouca memória e processador fraco
      const fundo = (n, cores) => { const f = document.createElement('div'); f.className = 'ep-fundo' + (t.sobe ? ' sobe' : ''); f.setAttribute('aria-hidden', 'true');
        f.innerHTML = [...Array(n)].map((_, i) => { const d = 14 + (i * 5) % 11; return `<i style="left:${(i * 37 + 4) % 98}%;width:${12 + (i * 5) % 12}px;animation-duration:${d}s;animation-delay:-${(i * 3.7) % d}s">${P[t.cai](cores[i % cores.length])}</i>`; }).join(''); return f; };
      const n = Math.min(60, Math.ceil(Math.max(screen.width, innerWidth) / 48));
      document.querySelector('header.top').appendChild(varal(n));
      document.body.appendChild(fundo(18, t.cores));
      // tela de entrada da versão online: tudo dentro do painel grafite (o formulário fica limpo)
      const pn = document.querySelector('.ol-marca');
      if (pn) {
        pn.append(varal(Math.ceil(n * .6)), fundo(14, t.cai === 'neve' ? ['#FFFFFF', '#DCE6F2'] : t.cores));
        pn.insertAdjacentHTML('beforeend', `<div class="ep-login">${boneco('ok', t.ac)}<div class="ep-cena">${t.cena}</div></div>`);
        pn.querySelector('.ol-frase').insertAdjacentHTML('beforeend', `<p class="ep-saud"><b>${t.titulo}</b> ${frase(t)}</p>`);
      }
    }
    faixa();
  }
  const frase = t => previa ? periodo(t) : t.frase(hoje0());
  function faixa(){
    const rod = document.getElementById('epRodape'); if (!rod) return;
    const t = ativo(), eu = typeof getUser === 'function' ? getUser() : '';
    // só ao fundo, no espaço vazio ao lado do título (não empurra os módulos)
    document.querySelectorAll('.ep-topo').forEach(e => e.innerHTML = t ? `<span><b>${t.titulo}</b>${frase(t)}</span>${boneco('ok', t.ac)}<div class="ep-cena">${t.cena}</div>` : '');
    const nomes = TEMAS.filter(x => !x.oculto);
    rod.innerHTML = (tema() ? `<button class="btn" type="button" id="epLiga">${ligado() ? 'Desligar enfeites' : 'Ligar enfeites da época'}</button>` : '')
      + (eu === 'MATHEUS' ? `<label for="epVer">Ver outro tema</label><select id="epVer"><option value="">Automático, pela data</option>${nomes.map(x => `<option value="${x.id}" ${previa === x.id ? 'selected' : ''}>${x.nome}</option>`).join('')}</select>` : '');
    const l = document.getElementById('epLiga'), v = document.getElementById('epVer');
    if (l) l.onclick = () => { const on = ligado(); try { localStorage.setItem('finhub-enfeites', on ? 'nao' : 'sim'); } catch(e) {} previa = null; aplicar(); document.getElementById('epLiga')?.focus(); };
    if (v) v.onchange = () => { previa = v.value || null; aplicar(); document.getElementById('epVer')?.focus(); };
  }
  addEventListener('scroll', () => document.documentElement.classList.toggle('ep-rolou', scrollY > 12), { passive:true });

  window.FESTAS = { boneco, aplicar, faixa, acessorio: () => (ativo() || {}).ac || '', temas: TEMAS, daData };
})();
