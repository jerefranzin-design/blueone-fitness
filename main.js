{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5551992187024?text="+encodeURIComponent(t),ext=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>ext(a,"Olá! Vi o site da BlueOne Fitness e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Santa Cruz do Sul
const H=d=>d%6?[5,24]:[8,21],ate=h=>h==24?"até a meia-noite":`até as ${h}h`;
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return [["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
const status=()=>{const [d,h]=agora(),[a,b]=H(d),on=h>=a&&h<b,s=on?ate(b):h<a?`abre hoje às ${a}h`:`abre amanhã às ${H((d+1)%7)[0]}h`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s;$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;
$$(".lin").forEach(l=>{const t=(l.dataset.k=="sem")==!!(d%6);l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t){const i=document.createElement("i");i.className="agora"+(h>18?" dir":"");i.style.left=h/24*100+"%";l.querySelector(".tr").append(i)}})};
status();setInterval(status,6e4);
// a logo do menu aparece quando a grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
