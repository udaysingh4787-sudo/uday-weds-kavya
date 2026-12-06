
const IM=["haldi","cocktail","wedding","reception"],M="https://maps.app.goo.gl/J7eES8VgXYvHh6ct7?g_st=ic";
const E=[["Haldi","24 January 2027","12:00 PM","Sarovar Portico, Jim Corbett","Yellow / Pink","A morning filled with sunshine, laughter and the warmth of loved ones."],
["Cocktail","24 January 2027","7:00 PM – 4:00 AM","Sarovar Portico, Jim Corbett","Blue / Black","An evening of music, celebration and memories under the stars."],
["The Wedding","25 January 2027","1:00 PM","Sarovar Portico, Jim Corbett","Pastel / White","With blessings, sacred vows and hearts full of joy, we begin forever."],
["Reception","25 January 2027","6:00 PM","Sarovar Portico, Jim Corbett","","Join us as we celebrate the beginning of our new chapter."]];
document.getElementById('ev').innerHTML=E.map((e,i)=>`<article class="ev rv"><div class="im"><img src="assets/${IM[i]}.png" alt="" onerror="this.style.display='none'"></div><div class="n">0${i+1}</div><div class="d">${e[1]}</div><h3>${e[0]}</h3><dl><div><dt>Time</dt><dd>${e[2]}</dd></div><div><dt>Venue</dt><dd>${e[3]}</dd></div>${e[4]?`<div><dt>Attire</dt><dd>${e[4]}</dd></div>`:''}</dl><p>${e[5]}</p><a class="link" target="_blank" rel="noopener" href="${M}">View location</a></article>`).join('');
const io=new IntersectionObserver(x=>x.forEach(i=>i.isIntersecting&&i.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
for(let i=0;i<16;i++){const p=document.createElement('div');p.className='dust';p.style.cssText=`left:${Math.random()*100}%;animation-duration:${10+Math.random()*10}s;animation-delay:${-Math.random()*14}s;opacity:${.3+Math.random()*.5};transform:scale(${.6+Math.random()})`;document.body.appendChild(p)}
document.body.style.overflow='hidden';
$('gate').onclick=function(){this.classList.add('open');document.body.classList.add('go');document.body.style.overflow='';$('au').play().then(()=>$('mu').style.display='block').catch(()=>{});setTimeout(()=>this.remove(),2000)};
$('mu').onclick=()=>{const a=$('au'),t=$('mt');a.paused?(a.play(),t.textContent='Music on'):(a.pause(),t.textContent='Music off')};
$('wa').onclick=function(){this.href='https://wa.me/?text='+encodeURIComponent('You’re invited to Uday & Kavya’s wedding! '+location.href)};

document.querySelectorAll('.split').forEach(h=>{h.innerHTML=h.innerHTML.split(/<br\s*\/?>/).map(l=>`<span class="ln"><i>${l}</i></span>`).join('')});
document.querySelectorAll('.split').forEach(e=>io.observe(e));
const pc=['#e8a317','#d9531e','#b8324a'];
for(let i=0;i<8;i++){const p=document.createElement('div');p.className='pet';p.style.cssText=`left:${Math.random()*100}%;background:${pc[i%3]};animation-duration:${14+Math.random()*10}s;animation-delay:${-Math.random()*20}s`;document.body.appendChild(p)}
const px=[...document.querySelectorAll('[data-px]')];let tick=false;
function par(){px.forEach(i=>{const r=i.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;i.style.transform=`translate3d(0,${(r.top+r.height/2-innerHeight/2)*-parseFloat(i.dataset.px)}px,0)`});tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});par();

(function(){const g=document.getElementById('garden');
const ch=(x)=>`<g transform="translate(${x} 70)"><path d="M-34 120V70h68v50" fill="#e9c08a"/><path d="M-30 70h60M-18 70v50M0 70v50M18 70v50" stroke="#b9792f" stroke-width="2"/><path d="M-40 70Q0 -6 40 70z" fill="#d49a5a"/><path d="M-38 62Q0 -2 38 62" stroke="#f39a1c" stroke-width="7" stroke-dasharray="1 8" stroke-linecap="round" fill="none"/><path d="M0 -2v-14" stroke="#b9792f" stroke-width="2"/><circle cy="-18" r="3" fill="#c39a4e"/></g>`;
const pk=(x,f)=>{let t='';for(let i=-4;i<=4;i++)t+=`<g transform="rotate(${i*13} 0 0)"><path d="M0 0Q-9 -46 0 -88Q9 -46 0 0z" fill="url(#pt)"/><ellipse cy="-70" rx="5" ry="7" fill="#1d6f7a" stroke="#c39a4e"/></g>`;
return `<g transform="translate(${x} 205) scale(${f} 1)"><g class="tail" style="transform-origin:0 0">${t}</g><path d="M-8 0Q-14 -30 4 -50Q10 -60 6 -70" stroke="#1b4f8a" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-6" rx="14" ry="20" fill="#1b4f8a" transform="rotate(-20 -4 -6)"/><circle cx="7" cy="-74" r="5" fill="#1b4f8a"/><path d="M7 -79l-2-8M10 -79l1-8" stroke="#c39a4e"/></g>`};
g.innerHTML=`<defs><linearGradient id="pt" x1="0" y1="0" x2="0" y2="-1"><stop offset="0" stop-color="#2e8b57"/><stop offset="1" stop-color="#0f5a4a"/></linearGradient></defs>${ch(70)}${ch(330)}<path d="M120 205Q200 150 280 205V230H120z" fill="#e9c08a" stroke="#c39a4e"/><path d="M135 205Q200 165 265 205" stroke="#b9792f" stroke-dasharray="3 5" fill="none"/>${pk(125,1)}${pk(275,-1)}<g fill="#f39a1c">${[30,60,100,150,250,300,345,375].map(x=>`<circle cx="${x}" cy="${215+(x%3)*4}" r="7"/>`).join('')}</g><g fill="#2e6b3a">${[10,45,90,310,360,390].map(x=>`<ellipse cx="${x}" cy="222" rx="14" ry="7"/>`).join('')}</g>`;
const d=document.getElementById('door'),st=d.querySelector('.stk');
function dp(){const r=d.getBoundingClientRect(),p=Math.min(1,Math.max(0,(-r.top-innerHeight*.15)/(innerHeight*.9)));st.style.setProperty('--p',p)}
addEventListener('scroll',()=>requestAnimationFrame(dp),{passive:true});dp()})();
