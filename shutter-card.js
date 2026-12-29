/* Shutter Card — animated roller shutter card with styles: futuristic, industrial, sport, glass, cyber */
const SHC_VERSION = "0.1.2";
const SHC_ESC = v => String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const SHC_HAS = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
(()=>{ if(!document.getElementById('apc-font')){ const l=document.createElement('link'); l.id='apc-font'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&display=swap'; document.head.appendChild(l); } })();
const SHC_T = {
  it:{open:'Aperta',closed:'Chiusa',opening:'In apertura',closing:'In chiusura',partial:'Aperta al',unavailable:'Non disponibile',up:'Apri',stop:'Stop',down:'Chiudi'},
  en:{open:'Open',closed:'Closed',opening:'Opening',closing:'Closing',partial:'Open at',unavailable:'Unavailable',up:'Open',stop:'Stop',down:'Close'}
};
const SHC_STYLES = {
  futuristic:{acc:'#00E5FF',acc2:'#C77DFF',txt:'#dff8ff',font:'Orbitron,monospace',num:'Orbitron,monospace',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    border:'1px solid #00E5FF66',radius:'18px',frame:'#00E5FF',slat:'#0b2a4a',slatLine:'#00E5FF',slatOp:.9,btn:'neon'},
  industrial:{acc:'#E0A800',acc2:'#c0161c',txt:'#f3e7c4',font:'"Arial Black",Arial,sans-serif',num:'"Courier New",monospace',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:'background:radial-gradient(circle at 14px 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) 14px,#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at 14px calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),radial-gradient(circle at calc(100% - 14px) calc(100% - 14px),#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px),repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    border:'3px solid #6b6e74',radius:'10px',frame:'#b8a06a',slat:'#8a8f98',slatLine:'#5b6068',slatOp:1,btn:'metal'},
  sport:{acc:'#FF2A2A',acc2:'#FF6A00',txt:'#ffffff',font:'Rajdhani,Inter,sans-serif',num:'Orbitron,monospace',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'background:repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    border:'1px solid #FF2A2A88',radius:'14px',frame:'#d9d9d9',slat:'#1d1d1d',slatLine:'#FF2A2A',slatOp:1,btn:'sport'},
  glass:{acc:'#ffffff',acc2:'#9fd6ff',txt:'#ffffff',font:'Inter,-apple-system,sans-serif',num:'Inter,-apple-system,sans-serif',
    bg:'rgba(255,255,255,.14)',deco:'background:linear-gradient(135deg,#ffffff30,transparent 40%)',
    border:'1px solid rgba(255,255,255,.4)',radius:'22px',frame:'#ffffff',slat:'#ffffffcc',slatLine:'#c7d2e0',slatOp:.95,btn:'glass'},
  cyber:{acc:'#FF2BD6',acc2:'#7B2BFF',txt:'#ffe6fb',font:'Orbitron,monospace',num:'Orbitron,monospace',
    bg:'linear-gradient(170deg,#1a0633,#2b0a4a 55%,#3d0a3a)',
    deco:'background:linear-gradient(transparent 62%,#FF2BD622 62%),repeating-linear-gradient(90deg,#FF2BD622 0 1px,transparent 1px 24px)',
    border:'1px solid #FF2BD688',radius:'16px',frame:'#FF2BD6',slat:'#2b0a4a',slatLine:'#FF2BD6',slatOp:.92,btn:'neon'}
};
class ShutterCard extends HTMLElement {
  setConfig(c){
    if(!c||!c.entity) throw new Error('entity is required');
    this.c=Object.assign({lang:'it',style:'futuristic'},c);
    if(!this.shadowRoot){ this.attachShadow({mode:'open'});
      this.shadowRoot.addEventListener('click',e=>{ const b=e.target.closest('[data-a]'); if(!b) { if(e.target.closest('.art,.nm')){ const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:this.c.entity}; this.dispatchEvent(ev);} return; }
        e.stopPropagation(); const a=b.dataset.a; if(!this._h) return;
        if(a==='up') this._h.callService('cover','open_cover',{entity_id:this.c.entity});
        else if(a==='stop') this._h.callService('cover','stop_cover',{entity_id:this.c.entity});
        else if(a==='down') this._h.callService('cover','close_cover',{entity_id:this.c.entity}); });
      this.shadowRoot.addEventListener('change',e=>{ if(e.target.matches('input[type=range]')&&this._h){ this._h.callService('cover','set_cover_position',{entity_id:this.c.entity,position:Number(e.target.value)}); } });
      this.shadowRoot.addEventListener('input',e=>{ if(e.target.matches('input[type=range]')){ const o=this.shadowRoot.getElementById('pv'); if(o) o.textContent=e.target.value; } });
    }
    this._k=null;
  }
  getCardSize(){ return 3; }
  getGridOptions(){ return {columns:6, rows:'auto'}; }
  set hass(h){
    this._h=h; const c=this.c, st=h.states[c.entity]; if(!st) return;
    const T=SHC_HAS(SHC_T,c.lang)?SHC_T[c.lang]:SHC_T.it, S=SHC_HAS(SHC_STYLES,c.style)?SHC_STYLES[c.style]:SHC_STYLES.futuristic;
    const state=st.state, pos=st.attributes.current_position!=null?Number(st.attributes.current_position):(state==='closed'?0:100);
    const night=h.states['sun.sun']&&h.states['sun.sun'].state==='below_horizon';
    const moving=state==='opening'||state==='closing';
    const name=c.name||st.attributes.friendly_name;
    const k=[state,pos,night,name,c.style].join('|'); if(k===this._k) return; this._k=k;
    const label=state==='unavailable'?T.unavailable:moving?T[state]:pos<=0?T.closed:pos>=100?T.open:T.partial;
    const acc=S.acc;
    const btnCss={
      neon:`border:1.5px solid ${acc};color:${acc};background:${acc}14;box-shadow:0 0 10px ${acc}55,inset 0 0 10px ${acc}22;border-radius:10px`,
      metal:`border:2px solid #1a1a1a;color:#1a1a1a;background:linear-gradient(#f0d27a,#b88a2a);box-shadow:inset 0 1px 0 #fff8,0 2px 0 #000a;border-radius:6px`,
      sport:`border:none;color:#fff;background:linear-gradient(135deg,${acc},${S.acc2});transform:skewX(-12deg);border-radius:4px;box-shadow:0 0 12px ${acc}66`,
      glass:`border:1px solid #ffffff66;color:#fff;background:#ffffff26;backdrop-filter:blur(8px);border-radius:14px`
    }[S.btn];
    this.shadowRoot.innerHTML=`<style>
      ha-card{display:block;position:relative;overflow:hidden;padding:14px;color:${S.txt};font-family:${S.font};background:${S.bg};border:${S.border};border-radius:${S.radius};
        ${c.style==='glass'?'backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);':''}box-shadow:0 0 ${moving?24:14}px ${acc}${moving?'66':'2a'}}
      ha-card::before{content:'';position:absolute;inset:0;${S.deco};pointer-events:none}
      ${c.style==='futuristic'||c.style==='cyber'?`ha-card::after{content:'';position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,${acc}14,transparent);animation:scan 4s linear infinite;pointer-events:none}`:''}
      ${c.style==='industrial'&&moving?`.hz{position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);animation:hz 1s linear infinite;background-size:28px 7px}`:'.hz{display:none}'}
      .row{display:flex;gap:12px;align-items:center;position:relative;z-index:1}
      .art{flex:0 0 40%;max-width:150px;cursor:pointer} .art svg{width:100%;height:auto;display:block}
      .info{flex:1;min-width:0}
      .nm{font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:.75;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}
      .pc{font:900 40px/1 ${S.num};margin:6px 0 2px;color:${c.style==='glass'?'#fff':acc};${c.style==='sport'?'font-style:italic;':''}text-shadow:0 0 ${c.style==='industrial'||c.style==='glass'?0:12}px ${acc}}
      .pc small{font-size:16px;opacity:.7;margin-left:2px}
      .lb{font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:.85;min-height:15px;font-weight:700}
      .lb.mv{color:${acc};animation:bl 1s infinite}
      .bts{display:flex;gap:6px;margin-top:10px}
      .b{all:unset;cursor:pointer;flex:1;text-align:center;padding:7px 0;font:700 15px ${S.font};${btnCss}}
      .b:active{filter:brightness(1.3)}
      input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;margin:12px 0 2px;outline:none;
        background:linear-gradient(90deg,${acc} 0 ${pos}%,${c.style==='industrial'?'#1a1a1a':'#ffffff22'} ${pos}% 100%)}
      input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:${c.style==='industrial'?'3px':'50%'};background:${c.style==='industrial'?'linear-gradient(#f0d27a,#b88a2a)':'#fff'};border:2px solid ${acc};box-shadow:0 0 8px ${acc};cursor:pointer}
      input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#fff;border:2px solid ${acc}}
      @keyframes scan{to{top:110%}} @keyframes bl{50%{opacity:.35}} @keyframes hz{to{background-position:28px 0}}
      @keyframes sh{0%,100%{transform:translateY(0)}50%{transform:translateY(${state==='opening'?-1.5:1.5}px)}}
      @keyframes ar{0%{opacity:0;transform:translateY(${state==='opening'?6:-6}px)}50%{opacity:1}100%{opacity:0;transform:translateY(${state==='opening'?-6:6}px)}}
      .mvg{animation:sh .5s ease-in-out infinite} .arw{animation:ar 1s linear infinite}
      @keyframes tw{50%{opacity:.2}} .star{animation:tw 2.5s ease-in-out infinite}
    </style><ha-card><span class="hz"></span>
      <div class="row"><div class="art">${this.win(S,pos,night,moving,state)}</div>
      <div class="info"><div class="nm">${SHC_ESC(name)}</div><div class="pc"><span id="pv">${Math.round(pos)}</span><small>%</small></div><div class="lb ${moving?'mv':''}">${label}${!moving&&pos>0&&pos<100?' '+Math.round(pos)+'%':''}</div>
        <div class="bts"><button class="b" data-a="up" title="${T.up}">▲</button><button class="b" data-a="stop" title="${T.stop}">■</button><button class="b" data-a="down" title="${T.down}">▼</button></div></div></div>
      <input type="range" min="0" max="100" step="1" value="${Math.round(pos)}">
    </ha-card>`;
  }
  win(S,pos,night,moving,state){
    const gx=16, gy=18, gw=88, gh=106, cover=gh*(1-pos/100);
    const sky=night?['#0b1030','#26305e']:['#4aa3ff','#bfe3ff'];
    let stars=''; if(night) [[30,30],[52,24],[80,36],[94,28],[40,50],[70,46]].forEach(([x,y],i)=>stars+=`<circle cx="${x}" cy="${y}" r=".9" fill="#fff" class="star" style="animation-delay:-${i*.4}s"/>`);
    const n=Math.ceil(cover/6); let slats='';
    for(let i=0;i<n;i++){ const y=gy+cover-(i+1)*6; slats+=`<rect x="${gx}" y="${y.toFixed(1)}" width="${gw}" height="6" fill="${S.slat}" opacity="${S.slatOp}"/><line x1="${gx}" y1="${(y+5.4).toFixed(1)}" x2="${gx+gw}" y2="${(y+5.4).toFixed(1)}" stroke="${S.slatLine}" stroke-width="${S.btn==='neon'?.9:.7}" ${S.btn==='neon'?`style="filter:drop-shadow(0 0 2px ${S.slatLine})"`:''}/>`; }
    const arrow=moving?`<g class="arw"><path d="${state==='opening'?'M60 64 l-7 8 h14 Z':'M60 80 l-7 -8 h14 Z'}" fill="${S.acc}" style="filter:drop-shadow(0 0 4px ${S.acc})"/></g>`:'';
    return `<svg viewBox="0 0 120 140"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><clipPath id="gl"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}"/></clipPath></defs>
      <rect x="8" y="4" width="104" height="132" rx="${S.btn==='glass'?10:4}" fill="none" stroke="${S.frame}" stroke-width="3" ${S.btn==='neon'?`style="filter:drop-shadow(0 0 4px ${S.frame})"`:''}/>
      <g clip-path="url(#gl)">
        <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#sk)"/>${stars}
        ${night?`<circle cx="84" cy="40" r="9" fill="#f1f3ff"/><circle cx="88" cy="37" r="8" fill="${sky[0]}"/>`:`<circle cx="84" cy="42" r="10" fill="#FFD84A" style="filter:drop-shadow(0 0 6px #FFC93C)"/>`}
        <path d="M16 112 q22 -16 44 -4 q22 -14 44 0 V124 H16 Z" fill="${night?'#16224a':'#3d9a4a'}"/>
        <line x1="60" y1="${gy}" x2="60" y2="${gy+gh}" stroke="${S.frame}" stroke-width="1.5" opacity=".6"/>
        <g class="${moving?'mvg':''}">${slats}<rect x="${gx}" y="${(gy+cover-3).toFixed(1)}" width="${gw}" height="3" fill="${S.slatLine}" opacity="${cover>1?1:0}"/></g>
        ${arrow}
      </g>
      <rect x="6" y="4" width="108" height="14" rx="3" fill="${S.btn==='glass'?'#ffffff55':S.slat}" stroke="${S.frame}" stroke-width="1.5"/>
      <rect x="4" y="124" width="112" height="6" rx="2" fill="${S.frame}" opacity=".8"/></svg>`;
  }
}
if(!customElements.get('shutter-card')) customElements.define('shutter-card',ShutterCard);
window.customCards=window.customCards||[];
window.customCards.push({type:'shutter-card',name:'Shutter Card',description:'Animated roller shutter card with styles: futuristic, industrial, sport, glass, cyber'});
console.info(`%c SHUTTER-CARD %c v${SHC_VERSION} `,'color:#020814;background:#00E5FF;font-weight:700','color:#00E5FF;background:#020814');
