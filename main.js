{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5551992187024?text="+encodeURIComponent(t),ext=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>ext(a,"Olá! Vi o site da BlueOne Fitness e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Santa Cruz do Sul
const H=d=>d%6?[5,24]:[8,21],D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],hs=h=>h==24?"meia-noite":h+"h",ate=h=>h==24?"até a meia-noite":`até as ${h}h`;
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return [["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
const status=()=>{const [d,h]=agora(),[a,b]=H(d),on=h>=a&&h<b,s=on?ate(b):h<a?`abre hoje às ${a}h`:`abre amanhã às ${H((d+1)%7)[0]}h`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s;$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;
$$(".lin").forEach(l=>{const t=(l.dataset.k=="sem")==!!(d%6);l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t){const i=document.createElement("i");i.className="agora"+(h>18?" dir":"");i.style.left=h/24*100+"%";l.querySelector(".tr").append(i)}})};
status();setInterval(status,6e4);
// a barra: o dia abre ou fecha as anilhas, a estrela escolhe a hora
const rg=$("[data-range]"),ha=$(".halter"),bt=$$("[data-dia]");let dia=agora()[0];
const barra=()=>{const [a,b]=H(dia),v=Math.min(b-1,Math.max(a,+rg.value));rg.value=v;ha.style.setProperty("--ini",(a-5)/19);ha.style.setProperty("--fim",(b-5)/19);
bt.forEach(x=>x.setAttribute("aria-pressed",+x.dataset.dia==dia));$$("[data-m]").forEach(m=>m.classList.toggle("off",+m.dataset.m<a||+m.dataset.m>b));
const q=$("[data-h]");if(q.textContent!=v+"h"){q.textContent=v+"h";q.classList.remove("bate");void q.offsetWidth;q.classList.add("bate")}
rg.setAttribute("aria-valuetext",`${D[dia]}, ${v} horas`);
$("[data-fala]").textContent=v==a?`A porta abre às ${a}h.`:v==12||v==13?"A BlueOne não fecha ao meio-dia.":v==b-1?`Última hora do dia: fecha ${b==24?"à meia-noite":"às 21h"}.`:dia%6?"Aberta das 5h à meia-noite.":"Aberta das 8h às 21h.";
ext($("[data-hora]"),`Olá! Vi o site da BlueOne Fitness e quero começar a treinar ${dia%6?"na":"no"} ${D[dia]}${dia%6?"-feira":""}, às ${v}h. Como funciona?`)};
rg.oninput=barra;bt.forEach(b=>b.onclick=()=>{dia=+b.dataset.dia;barra()});barra();
// a logo do menu aparece quando a grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
