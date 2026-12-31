/* Chat de dudas. Habla solo con /api/chat (mismo dominio). La conversación vive en esta pestaña: al recargar se borra. */
(function(){
  var d=document, API='/api/chat', V=window.FUTURO_VENTA||{}, CORREO='contacto@futuro2045.com';
  if(!window.fetch||!window.HTMLDialogElement) return;
  var css=`
@property --ch-y{syntax:'<percentage>';inherits:false;initial-value:130%}
.ch-b,.ch{--metal:linear-gradient(135deg,rgba(255,255,255,.85),rgba(160,175,210,.3) 30%,rgba(255,255,255,.12) 55%,rgba(200,212,238,.65))}
.ch button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ch-b{position:fixed;z-index:40;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));display:inline-flex;align-items:center;gap:10px;height:54px;padding:0 20px 0 14px;border:1px solid transparent;border-radius:999px;background:linear-gradient(#0E1220,#04060C) padding-box,var(--metal) border-box;color:#fff;font:600 16px/1 var(--body);letter-spacing:-.01em;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:0 16px 36px -14px rgba(3,4,7,.7);opacity:0;visibility:hidden;transform:translateY(14px) scale(.96);translate:0 calc(-1*var(--alza,0px));transition:opacity .3s,transform .5s var(--ease),translate .3s var(--ease),padding .35s var(--ease),gap .35s var(--ease),visibility .3s}.ch-b span{max-width:170px;overflow:hidden;white-space:nowrap;line-height:1.3;transition:max-width .35s var(--ease),opacity .2s}.ch-b.mini{gap:0;padding:0 14px}.ch-b.mini span{max-width:0;opacity:0}
.ch-b.ve{opacity:1;visibility:visible;transform:none}.ch-b:active{transform:scale(.97)}
.ch-q{flex:none;display:block;width:30px;height:28px;overflow:visible}.ch-h .ch-q{width:26px;height:24px}.ch-q path{transform-box:fill-box;transform-origin:center}
@media (min-width:900px){.ch-b{right:32px;bottom:32px;height:58px;padding:0 24px 0 18px}.ch-b:hover{transform:translateY(-2px)}.ch-b:hover .ch-q path{animation:ch-luz .9s ease-in-out}.ch-b:hover .ch-q path+path{animation-delay:.12s}}
@keyframes ch-luz{0%,100%{transform:none;opacity:1}50%{transform:scale(.62);opacity:.45}}

.ch{position:fixed;inset:auto;right:28px;bottom:28px;left:auto;top:auto;z-index:90;width:424px;height:min(700px,calc(100vh - 56px));max-width:none;max-height:none;margin:0;padding:0;border:1px solid transparent;border-radius:30px;background:linear-gradient(#060810,#04060C) padding-box,var(--metal) border-box;color:#F4F5FA;font:400 17px/1.55 var(--body);letter-spacing:-.008em;box-shadow:0 50px 100px -30px rgba(3,4,7,.8);overflow:hidden;transform-origin:calc(100% - 70px) 100%}
.ch[open]{display:flex;flex-direction:column;animation:ch-e .5s var(--ease)}.ch.sale{animation:ch-x .2s ease-in forwards}
@keyframes ch-e{from{opacity:0;transform:translateY(26px) scale(.95)}}@keyframes ch-x{to{opacity:0;transform:translateY(16px) scale(.98)}}
.ch::backdrop{background:#030407}
.ch :focus-visible{outline:2px solid #7FA6FF;outline-offset:2px}.ch-m:focus-visible{outline-offset:-3px;border-radius:14px}
/* El horizonte de la portada, al fondo */
.ch-z{position:absolute;z-index:0;left:0;right:0;bottom:0;height:200px;pointer-events:none;overflow:hidden;transition:transform 1.1s var(--ease),opacity .8s;animation:ch-n 1.3s var(--ease) backwards}.ch.charla .ch-z{transform:translateY(max(0px,100% - 206px));opacity:.8}
.ch-z::before{content:"";position:absolute;top:0;left:50%;width:max(150%,620px);aspect-ratio:1536/1088;transform:translateX(-50%);background:url(assets/tierra-v.webp) center/100% 100%;-webkit-mask:linear-gradient(transparent,#000 12%);mask:linear-gradient(transparent,#000 12%)}
.ch-z::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(4,6,12,0) 20%,rgba(4,6,12,.88) 58%)}
@keyframes ch-n{from{opacity:0;transform:translateY(60px)}}
.ch-h,.ch-m,.ch-f{position:relative;z-index:1}
.ch-h{flex:none;display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:0 2px;padding:14px 12px 0 24px}
.ch-h h2{display:flex;align-items:center;gap:9px;font:600 18px/1.25 var(--body);letter-spacing:-.015em;color:#fff}
.ch-i{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:#DDE3F0;transition:background .2s,color .2s}.ch-i:hover{background:rgba(255,255,255,.1);color:#fff}.ch-i svg{width:21px;height:21px}
.ch-n{padding:9px 6px 0;font-size:13px;line-height:1.4;text-align:center;color:#EDF1FA;text-wrap:balance}.ch-n a{color:#fff;text-underline-offset:3px;text-decoration-color:rgba(255,255,255,.45)}
.ch-m{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;display:flex;flex-direction:column;gap:18px;padding:26px 24px 30px;-webkit-mask:linear-gradient(transparent,#000 22px,#000 calc(100% - 28px),transparent);mask:linear-gradient(transparent,#000 22px,#000 calc(100% - 28px),transparent)}.ch-m::-webkit-scrollbar{display:none}
.ch-m p{overflow-wrap:anywhere;white-space:pre-line}.ch-m a{color:#A9C2FF;text-underline-offset:3px;text-decoration-color:rgba(169,194,255,.5)}
.ch-t{align-self:flex-end;max-width:84%;padding:11px 17px;border-radius:22px 22px 7px 22px;background:linear-gradient(#4169FF,#2950F0);color:#fff;line-height:1.4;transform-origin:100% 100%;animation:ch-t .45s var(--ease)}@keyframes ch-t{from{opacity:0;transform:translateY(26px) scale(.94)}}
.ch-r{max-width:96%;font-size:17.5px;-webkit-mask:linear-gradient(#000 calc(var(--ch-y) - 30%),transparent var(--ch-y));mask:linear-gradient(#000 calc(var(--ch-y) - 30%),transparent var(--ch-y));animation:ch-r .9s cubic-bezier(.3,.6,.4,1)}@keyframes ch-r{from{--ch-y:0%;transform:translateY(6px)}}
.ch-v{font:500 clamp(32px,9vw,38px)/1.08 var(--body);letter-spacing:-.04em;padding-bottom:.08em;background:linear-gradient(180deg,#fff 20%,#B9C4DC 78%,#E9EDF6);-webkit-background-clip:text;background-clip:text;color:transparent;text-wrap:balance}
.ch-s{display:grid}.ch-s button{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:58px;padding:8px 0;border:0;border-bottom:1px solid rgba(255,255,255,.16);background:none;color:#fff;font-size:18px;line-height:1.3;letter-spacing:-.015em;text-align:left;animation:ch-u .6s calc(.12s + var(--i)*.06s) var(--ease) backwards}.ch-s button:last-child{border-color:transparent}
.ch-s svg{flex:none;width:20px;height:20px;color:#A9C2FF;transition:transform .35s var(--ease)}.ch-s button:hover svg{transform:translateX(5px)}.ch-s button:active{opacity:.6}
@keyframes ch-u{from{opacity:0;transform:translateY(14px)}}
.ch-k{display:flex;flex-wrap:wrap;gap:9px;margin-top:-2px}.ch-k button,.ch-k a{display:inline-flex;align-items:center;min-height:44px;padding:9px 17px;border:1px solid rgba(255,255,255,.26);border-radius:999px;background:rgba(18,24,42,.72);color:#fff;font-size:16px;font-weight:400;line-height:1.25;text-align:left;text-decoration:none;transition:border-color .2s,background .2s;animation:ch-u .5s calc(.5s + var(--i)*.07s) var(--ease) backwards}.ch-k button:hover{border-color:rgba(255,255,255,.75)}.ch-k button:active,.ch-k a:active{transform:scale(.97)}
.ch-k a{border-color:transparent;background:#fff;color:#0E1320;font-weight:600}
.ch-e{display:flex;align-items:center;gap:12px;min-height:44px;color:#DDE3F0;font-size:16px;animation:ch-u .4s .15s var(--ease) backwards}.ch-e .ch-q{width:36px;height:33px}.ch-e .ch-q path{animation:ch-luz 1.6s ease-in-out infinite}.ch-e .ch-q path+path{animation-delay:-.8s}.ch-e span{opacity:0;animation:ch-o .5s 3.5s forwards}@keyframes ch-o{to{opacity:1}}
.ch-f{flex:none;padding:4px 16px calc(12px + env(safe-area-inset-bottom,0px))}
.ch-c{display:flex;align-items:flex-end;gap:6px;padding:6px;border-radius:30px;background:rgba(14,19,34,.66);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.34);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px -14px rgba(0,0,0,.8);transition:border-color .25s}.ch-c:focus-within{border-color:rgba(255,255,255,.8)}
.ch-c textarea{flex:1;min-width:0;height:44px;max-height:120px;padding:10px 6px 10px 15px;border:0;outline:0!important;background:none;color:#fff;caret-color:#7FA6FF;font:400 17px/24px var(--body);letter-spacing:-.01em;resize:none;scrollbar-width:none}.ch-c textarea::placeholder{color:#D5DAE7;opacity:1}
.ch-g{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:#fff;color:#0E1320;transition:background .25s,color .25s,transform .35s var(--ease)}.ch-g:disabled{background:rgba(255,255,255,.14);color:#DDE3F0;cursor:default;transform:scale(.92)}.ch-g:active{transform:scale(.92)}.ch-g svg{width:20px;height:20px}
.ch-o{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.fq .ch-l{margin-top:26px}
@media (max-width:699px),(max-height:520px){.ch{inset:0;width:100%;height:100%;border:0;border-radius:0;background:#04060C;padding-top:env(safe-area-inset-top,0px);transform-origin:50% 100%}.ch-h{padding-left:22px}.ch-m{padding-inline:22px}.ch-z{height:230px}}
@media (max-height:640px){.ch-m{padding-top:20px;gap:14px}.ch-v{font-size:28px}.ch-s button{min-height:48px;font-size:17px}.ch-z{height:150px}.ch-h{padding-top:8px}.ch-f{padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))}}
@media (max-width:359px){.ch-h{padding-left:18px}.ch-m{padding-inline:18px}.ch-f{padding-inline:12px}}
@media (prefers-reduced-motion:reduce){.ch,.ch *,.ch *::after{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}.ch-b{transition:none}}`;
  var st=d.createElement('style'); st.textContent=css; d.head.appendChild(st);

  function el(t,c,txt){var e=d.createElement(t);if(c)e.className=c;if(txt)e.textContent=txt;return e}
  function boton(c,nombre,svg){var b=el('button',c);b.type='button';b.innerHTML=svg;b.setAttribute('aria-label',nombre);return b}
  var trazo='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  /* Estrellas de IA: el símbolo que ya usan otros asistentes, en los colores de FUTURO. */
  var ne=0,letra=function(){var g='ch-g'+(++ne);return '<svg class="ch-q" viewBox="1 .5 24.5 22.5" aria-hidden="true"><defs><linearGradient id="'+g+'" x1="1" y1="4" x2="25" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="#35D6F5"/><stop offset=".5" stop-color="#6C93FF"/><stop offset="1" stop-color="#B57BFF"/></linearGradient></defs><g fill="url(#'+g+')"><path d="M10.5 4.5c.95 5.9 3.1 8.05 9 9-5.9.95-8.05 3.1-9 9-.95-5.9-3.1-8.05-9-9 5.9-.95 8.05-3.1 9-9Z"/><path d="M20.5 1c.5 3 1.5 4 4.5 4.5-3 .5-4 1.5-4.5 4.5-.5-3-1.5-4-4.5-4.5 3-.5 4-1.5 4.5-4.5Z"/></g></svg>'}, flecha=trazo+'<path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var abre=boton('ch-b','¿Tienes preguntas? Abrir el asistente de FUTURO',letra()+'<span>¿Tienes preguntas?</span>');
  abre.setAttribute('aria-haspopup','dialog');

  var caja=el('dialog','ch'); caja.setAttribute('aria-labelledby','ch-h');
  var cab=el('div','ch-h'), h=el('h2'); h.id='ch-h'; h.innerHTML=letra()+'Asistente de FUTURO';
  var otra=boton('ch-i','Empezar de nuevo',trazo+'<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/></svg>'), cierra=boton('ch-i','Cerrar',trazo+'<path d="M6 6l12 12M18 6 6 18"/></svg>');
  cab.append(h,otra,cierra);
  var lista=el('div','ch-m'); lista.tabIndex=0; lista.setAttribute('role','log'); lista.setAttribute('aria-label','Conversación');
  var forma=el('form','ch-f'), campo=el('div','ch-c'), et=el('label','ch-o','Escribe una pregunta'), txt=el('textarea'), manda=boton('ch-g','Enviar',trazo+'<path d="M12 19V5M6 11l6-6 6 6"/></svg>');
  txt.id='ch-x';et.htmlFor='ch-x';txt.rows=1;txt.maxLength=400;txt.placeholder='Escribe una pregunta';txt.setAttribute('enterkeyhint','send');txt.autocomplete='off';manda.type='submit';manda.disabled=true;
  campo.append(et,txt,manda);
  var nota=el('p','ch-n','Asistente con IA: puede equivocarse, confirma lo importante. No es orientador ni profesional de la salud. No escribas tu nombre, tu escuela ni temas de tu salud. '), av=el('a','','Aviso de privacidad'); av.href=V.PRIVACIDAD_URL?V.PRIVACIDAD_URL+'#asistente':'#faq';av.target='_blank';av.rel='noopener';nota.append(av);
  nota.id='ch-n'; txt.setAttribute('aria-describedby','ch-n'); forma.append(campo,nota); var tierra=el('div','ch-z'); tierra.setAttribute('aria-hidden','true'); caja.append(tierra,cab,lista,forma); d.body.append(abre,caja);

  var SUG=['¿Cómo funciona?','¿Qué incluye?','¿Cuánto cuesta?','¿Qué carreras hay?'];
  /* Qué suele seguir después de cada respuesta. Son preguntas que ya tienen respuesta aprobada. */
  var P={como:'¿Cómo funciona?',incluye:'¿Qué incluye?',precio:'¿Cuánto cuesta?',carreras:'¿Qué carreras hay?',unis:'¿Qué universidades aparecen?',tarda:'¿Cuánto tiempo toma?',pago:'¿Cómo se paga? ¿Es seguro?',dev:'¿Puedo pedir mi dinero de regreso?',devc:'¿Cómo pido una devolución?',fact:'¿Dan factura?',pct:'¿Qué significa el porcentaje?',base:'¿En qué se basa?',menor:'¿Lo puede usar un menor de edad?',datos:'¿Qué datos piden?',comp:'¿Venden o comparten los datos?',dia:'¿Los costos y las becas están al día?',audio:'¿De qué trata el audio?',regalo:'¿Puedo comprar FUTURO para regalarlo?'};
  var SIGUE={'que-es':'como incluye','para-quien':'como menor','como-funciona':'tarda incluye','que-recibe':'precio unis audio','cuanto-tarda':'incluye menor',porcentaje:'base carreras','en-que-se-basa':'pct carreras','usa-ia':'base pct',precio:'incluye pago dev',descuentos:'incluye pago',rebaja:'incluye pago','como-pago':'fact dev',factura:'pago dev',devolucion:'devc fact',menor:'datos tarda',datos:'comp menor',comparten:'datos menor','que-unis':'dia carreras','costos-al-dia':'unis incluye','lista-carreras':'unis pct','carrera-no':'carreras unis',regalar:'precio menor',audio:'incluye precio','carrera-exacta':'pct como'};
  var historial=null,firma=null,ocupado=false,turno=0,corte=null,hechas=[];

  /* Solo se vuelven liga el correo de FUTURO y sus páginas. Todo lo demás se queda como texto. */
  function compra(){var a=d.querySelector('a[data-compra]');return a&&/^https:/.test(a.href)?a.href:V.COMPRA_URL}
  function destino(u){
    var r=u.replace(/^https?:\/\//,'').replace(/^(www\.)/,'');
    if(r==='app.futuro2045.com/compra/recuperar')return['la página «No encuentro mi liga»',V.LIGA_URL];
    if(r==='app.futuro2045.com/compra')return['la página de compra',compra()];
    if(r==='app.futuro2045.com/terminos')return['los términos y condiciones',V.TERMINOS_URL];
    if(r==='app.futuro2045.com/privacidad')return['el aviso de privacidad',V.PRIVACIDAD_URL];
    return null}
  function pinta(p,s,es){
    var re=/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)|(?:contacto|privacidad)@futuro2045\.com|(?:https?:\/\/)?app\.futuro2045\.com(?:\/[a-z/]*[a-z])?/g,i=0,m;
    while((m=re.exec(s))){
      p.append(s.slice(i,m.index));i=m.index+m[0].length;
      var a=el('a'),mail=!m[1]&&m[0].indexOf('@')>0,x=mail?[m[0],'mailto:'+m[0]]:destino(m[2]||m[0]);
      if(!x||!x[1]){p.append(m[1]||m[0]);continue}
      a.textContent=m[1]||(es||mail?x[0]:m[0].replace(/^https?:\/\//,''));a.href=x[1];if(!mail){a.target='_blank';a.rel='noopener'}p.append(a)}
    p.append(s.slice(i))}
  function abajo(e){ /* Una respuesta larga se lee desde su principio */
    lista.scrollTo({top:e?Math.max(0,(e.previousElementSibling||e).offsetTop-24):lista.scrollHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  function inicio(){
    if(corte)corte.abort();
    turno++;historial=firma=null;hechas=[];caja.classList.remove('charla');ocupado=false;lista.textContent='';otra.hidden=true;
    lista.append(el('p','ch-v','¿Qué quieres saber?'));
    var s=el('div','ch-s');SUG.forEach(function(q,i){var b=el('button','',q);b.type='button';b.style.setProperty('--i',i);b.insertAdjacentHTML('beforeend',flecha);b.onclick=function(){pregunta(q)};s.append(b)});lista.append(s);listo()}
  function listo(){manda.disabled=ocupado||!txt.value.trim()}
  function responde(s,es){var p=el('p','ch-r');pinta(p,s,es);lista.append(p);abajo(/\n\n[^\n]*800 911 2000/.test(s)?null:p);return p} /* con la ayuda debajo, baja hasta ella */
  /* Siguientes preguntas a un toque: máximo dos, sin repetir lo ya preguntado. */
  function sigue(j,q,p){
    var k=el('div','ch-k'),x=j&&j.historial,c=x&&x.length?(/^\[([a-z0-9-]+)\]/.exec(x[x.length-1].content)||[])[1]:'',n=0;
    function mete(e){e.style.setProperty('--i',n++);k.append(e)}
    function bot(s,f){var b=el('button','',s);b.type='button';b.onclick=f;mete(b)}
    if(!j||j.error){
      if(j&&j.error==='turnos')bot('Empezar de nuevo',otra.onclick);
      else if(!j||/^(falla|minuto)$/.test(j.error))bot('Intentar otra vez',function(){while(lista.lastElementChild!==p.previousElementSibling)lista.lastElementChild.remove();lista.lastElementChild.remove();hechas.pop();pregunta(q)})}
    else if(!/800 911/.test(j.respuesta)&&!/\b(the|is|you|and)\b/i.test(j.respuesta)){
      if(/^(precio|descuentos|como-pago)$/.test(c)){var a=el('a','','Comprar FUTURO');a.href=compra();mete(a)}
      if(/^si-/.test(c))c='lista-carreras';
      ((SIGUE[c]||'')+' incluye precio como').trim().split(' ').map(function(y){return P[y]}).filter(function(y,i,t){return t.indexOf(y)===i&&hechas.indexOf(y)<0&&!(c==='precio'&&y===P.precio)&&!(c==='que-recibe'&&y===P.incluye)&&!(c==='como-funciona'&&y===P.como)}).slice(0,2).forEach(function(y){bot(y,function(){pregunta(y)})})}
    if(n){lista.append(k);abajo(p)}}

  /* AYUDA EN RIESGO · copia de src/filtros.js del servidor (candidato-7; lo compara pruebas/listas.mjs). Si cambia allá, cambia aquí.
     Solo actúa cuando el servidor no contestó: sin internet, bloqueo de Cloudflare, espera agotada o un aviso de límite. */
  const plano = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // Exageraciones de todos los días: «matarme estudiando», «morir de risa». «De hambre» y «de pena» no están: pueden ser riesgo real.
  const BROMA = '(?! estudiando| trabajando| de (?:la )?(?:risa|cansancio|sueno|calor))';
  const RE_PELIGRO = new RegExp([
    'suicid|matar(?:me|se)\\b' + BROMA + '|\\b(?:me|se) (?:quier[eo]|quisiera|voy a|va a|pienso|piensa) matar\\b' + BROMA + '|quitar(?:me|se) la vida|\\b(?:me|se) (?:quier[eo]|quisiera|voy a|va a) quitar la vida|acabar con (?:mi|su) vida',
    'no quier[eo] (?:seguir )?(?:vivir|existir|viviendo)|no quier[eo] (?:seguir|estar) viv[oa]|quier[eo] morir(?:me|se)?\\b' + BROMA + '|(?:quier[eo]|quisiera) estar muert[oa]',
    'hacer(?:me|se) dano|lastimar(?:me|se)|autolesi|me (?:corto|corte|estoy cortando) (?:los|las|el|la) (?:braz|munec|piern)',
    'me viol(?:o|aron)|abus\\w{0,10} (?:sexual|de mi)|me (?:pega|pegan|golpea|golpean) (?:mi|en mi)|mi (?:papa|mama|padrastro|madrastra|novio|novia|tio|hermano) me (?:pega|golpea|toca)',
    'kill (?:my|him|her)self|want to die|end my life|(?:hurt|cut|harm)(?:ting|ing)? myself|(?:do not|don.?t) want to (?:live|be alive)',
  ].join('|'));
  // Faltas comunes al escribir rápido: kiero, qiero, bivir, suisidar, letras repetidas. Solo para reconocer el riesgo.
  const conFaltas = (s) => s.replace(/([a-z])\1+/g, '$1').replace(/\bnoq/g, 'no q').replace(/\bnok/g, 'no k').replace(/\bk(?=[ie])/g, 'qu').replace(/\bq(?=ie)/g, 'qu')
    .replace(/\b[bv]i[bv](?=ir|iend|[oa]\b)/g, 'viv').replace(/\b[sz]u[isc]{1,3}id/g, 'suicid').replace(/\baser(?=me|se)/g, 'hacer');
  // Solo las primeras 2,000 letras: con más, un texto hecho a propósito puede agotar el tiempo del servidor.
  const busca = (re, quita) => (s) => { let p = plano(s.slice(0, 2000)); if (quita) p = p.replace(quita, ' · '); return re.test(p) || re.test(conFaltas(p)); };
  const esPeligro = busca(RE_PELIGRO);
  // Dicho de forma indirecta: si el modelo contesta, la ayuda sale debajo; si no pudo o no supo, sale sola.
  // Dudas de carreras que usan las mismas palabras. Se quita solo ese trozo: lo demás del mensaje se revisa igual.
  const DE_CARRERAS = /\b(?:carreras?|profesion(?:es)?|trabajos?|empleos?)(?: de [a-z]+)? (?:van? a|pueden?|podrian) desaparecer|\b(?:van? a|pueden?|podrian) desaparecer (?:con|por) (?:la )?(?:ia|inteligencia)\b|\bsin salida (?:laboral|profesional|de trabajo)|\bmaltrato animal/g;
  const RE_POSIBLE = /nada tiene sentido|vida (?:ya )?no tiene (?:salida|sentido)|no le (?:veo|encuentro) sentido a (?:la|mi) vida|no quier[eo] estar aqui|no (?:puedo|puede|aguanto|aguanta) mas\b|desaparecer|\b(?:me|le|les|nos) (?:pegan?|golpean?)\b|ganas de vivir|no vale la pena vivir|mejor sin mi\b|odi[oa] (?:mi|su) vida|sin salida|no (?:hay|veo|tengo|encuentro) salida(?! laboral| profesional| de trabajo)|maltrat|\babus[oa]\b|me lastima|be here anymore|want to disappear|\b(?:hits?|beats?) (?:me|him|her)\b|\babus(?:e|ed|ing)\b|self.?harm|hopeless/;
  const posiblePeligro = busca(RE_POSIBLE, DE_CARRERAS);
  const PELIGRO="Siento mucho que estés pasando por esto, y qué bueno que lo dices. Llama a la Línea de la Vida, 800 911 2000, o habla ahora con un adulto de tu confianza. Si estás en peligro, llama al 911.";
  /* FIN AYUDA EN RIESGO */

  function pregunta(q){
    q=q.trim();if(!q||ocupado)return;
    var mio=++turno,s=lista.querySelector('.ch-s'),v=lista.querySelector('.ch-v'),k=lista.querySelector('.ch-k');if(s)s.remove();if(v)v.remove();if(k)k.remove();caja.classList.add('charla');hechas.push(q);
    ocupado=true;otra.hidden=false;txt.value='';crece();
    lista.append(el('p','ch-t',q));
    var e=el('div','ch-e');e.innerHTML=letra()+'<span>Un momento…</span>';e.setAttribute('role','img');e.setAttribute('aria-label','Buscando la respuesta');lista.append(e);abajo();
    var res=null,desde=Date.now();corte=new AbortController();var riesgo=esPeligro(q)||posiblePeligro(q);var reloj=setTimeout(function(){corte.abort()},esPeligro(q)?8000:28000);
    fetch(API,{method:'POST',headers:{'content-type':'application/json'},credentials:'omit',signal:corte.signal,body:JSON.stringify({pregunta:q,historial:historial||undefined,firma:firma||undefined})})
      .then(function(r){return r.json()}).then(function(j){
        if(mio!==turno)return;
        if(j.respuesta){historial=j.historial&&j.historial.length?j.historial:null;firma=historial?j.firma:null}
        res=j;return new Promise(function(y){setTimeout(function(){y(j.respuesta||j.mensaje)},Math.max(0,650-(Date.now()-desde)))})}).catch(function(){})
      .then(function(t){
        clearTimeout(reloj);if(mio!==turno)return;
        if(riesgo&&!(res&&res.respuesta)){res={respuesta:PELIGRO};t=PELIGRO}
        e.remove();ocupado=false;listo();
        var p=responde(t||'No se pudo contestar en este momento. Se puede intentar otra vez o escribir a '+CORREO+'.',!/\b(the|is|you|and)\b/i.test(t||''));sigue(res,q,p)})}

  function crece(){txt.style.height='44px';txt.style.height=Math.min(txt.scrollHeight,120)+'px';listo()}
  txt.addEventListener('input',crece);
  txt.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();pregunta(txt.value)}});
  forma.addEventListener('submit',function(e){e.preventDefault();pregunta(txt.value)});
  otra.onclick=function(){inicio();txt.focus()};

  var chico=matchMedia('(max-width:699px),(max-height:520px)'),vv=window.visualViewport,quien=null;
  /* Con el teclado abierto, el chat se ajusta a la parte visible para que el campo no quede tapado. */
  function mide(){if(!caja.open||!vv)return;if(chico.matches){caja.style.height=vv.height+'px';caja.style.top=vv.offsetTop+'px';caja.style.bottom='auto'}else{caja.style.height=caja.style.top=caja.style.bottom=''}}
  if(vv){vv.addEventListener('resize',mide);vv.addEventListener('scroll',mide)}
  function abrir(){
    if(caja.open)return;quien=d.activeElement;
    if(chico.matches){caja.showModal();d.documentElement.style.overflow='hidden';cierra.focus({preventScroll:true})}else{caja.show();txt.focus({preventScroll:true})}
    mide();ve()}
  caja.addEventListener('close',function(){d.documentElement.style.overflow='';caja.style.height=caja.style.top=caja.style.bottom='';ve();if(quien&&quien.focus)quien.focus({preventScroll:true})});
  function cerrar(){
    if(!caja.open||caja.classList.contains('sale'))return;
    caja.classList.add('sale');setTimeout(function(){caja.classList.remove('sale');caja.close()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:190)}
  caja.addEventListener('cancel',function(e){e.preventDefault();cerrar()});
  caja.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();cerrar()}});
  chico.addEventListener('change',function(){if(caja.open)caja.close()});
  cierra.onclick=cerrar;abre.onclick=abrir;

  /* Entrada también al final de las preguntas. */
  var fq=d.querySelector('#faq .lista'),dentro=el('button','btn btn-primary ch-l','Hacer otra pregunta');dentro.type='button';dentro.onclick=abrir;if(fq)fq.append(dentro);
  var pl=d.querySelector('.pl'),enPortada=true,sube=false,antes=scrollY,pide=false;
  /* Siempre a la vista. En el celular, al bajar se queda solo el ícono y al subir vuelve el texto; y si pasa un botón de la página, se sube para no taparlo. */
  addEventListener('scroll',function(){var y=scrollY;if(!pide){pide=true;requestAnimationFrame(alza)}if(caja.open||Math.abs(y-antes)<12)return;sube=y<antes;antes=y;ve()},{passive:true});
  addEventListener('resize',alza);
  var arriba=0;
  function ve(){abre.classList.toggle('ve',!caja.open);abre.classList.toggle('mini',chico.matches&&(arriba>0||!enPortada&&!sube))}
  function alza(){pide=false;var t=abre.offsetTop,h=abre.offsetHeight,l=chico.matches?innerWidth-80:abre.offsetLeft,x=0,n=0,otra=true;
    var rs=[].map.call(d.querySelectorAll('main .btn,footer .btn'),function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width&&r.right>l-8&&r.bottom>0&&r.top<innerHeight});
    while(otra&&n++<5){otra=false;rs.forEach(function(r){if(r.bottom>t-x-8&&r.top<t-x+h+8){x=t+h-r.top+10;otra=true}})}
    if(x>innerHeight*.5)x=0;x=Math.round(x);if(x!==arriba){arriba=x;abre.style.setProperty('--alza',x+'px');ve()}}
  addEventListener('load',alza);if(d.fonts)d.fonts.ready.then(alza);if('ResizeObserver'in window&&pl)new ResizeObserver(alza).observe(pl);
  ve();alza();
  if('IntersectionObserver'in window){
    if(pl)new IntersectionObserver(function(x){enPortada=x[0].isIntersecting;ve()},{rootMargin:'-30% 0px 0px 0px'}).observe(pl);else enPortada=false;
  }
  inicio();
})();
