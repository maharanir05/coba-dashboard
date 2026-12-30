const $=s=>document.querySelector(s),f=(v,d=2)=>v.toLocaleString("id-ID",{minimumFractionDigits:d,maximumFractionDigits:d}),NAT=8.07;
function dots(name,p){const n=Math.round(p);$("#dots").innerHTML=Array.from({length:100},(_,i)=>`<i${i<n?' style="background:var(--hot)"':''}></i>`).join("");$("#cap").textContent=`${name}: sekitar ${n} dari 100 orang tergolong miskin (${f(p)}%).`}
function trend(m){const v=TREND.map(d=>d[m]),lo=Math.floor(Math.min(...v)-1),hi=Math.ceil(Math.max(...v)),
/* sumbu x proporsional waktu: Sep 2023 tidak ada */
t=d=>+d.slice(4)+(d[0]=="S"?.5:0),x=d=>45+(t(d)-2019)/7*575,y=a=>240-(a-lo)/(hi-lo)*220;
let s="";for(let i=0;i<=4;i++){const a=lo+(hi-lo)*i/4;s+=`<line x1="45" x2="620" y1="${y(a)}" y2="${y(a)}" stroke="var(--line)"/><text x="0" y="${y(a)+4}">${f(a,1)}</text>`}
for(let k=2019;k<=2026;k++)s+=`<text x="${x("Mar "+k)-14}" y="265">${k}</text>`;
s+=`<polygon fill="var(--hot)" opacity=".18" points="${x(TREND[0][0])},240 ${TREND.map(d=>x(d[0])+","+y(d[m]))} ${x(TREND.at(-1)[0])},240"/>`;
s+=`<polyline fill="none" stroke="var(--hot)" stroke-width="3" points="${TREND.map(d=>x(d[0])+","+y(d[m]))}"/>`;
s+=TREND.map(d=>`<circle cx="${x(d[0])}" cy="${y(d[m])}" r="6" fill="var(--hot)" tabindex="0" data-t="${d[0]}: ${f(d[1])} juta orang (${f(d[2])}%)"/>`).join("");
$("#trend").innerHTML=s}
["pointerover","focusin","click"].forEach(e=>$("#trend").addEventListener(e,ev=>{const t=ev.target.dataset.t;if(t)$("#read").textContent=t}));
document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-m]").forEach(o=>o.setAttribute("aria-pressed",o===b));trend(+b.dataset.m)});
let desc=true,rows=[];
function list(){const q=$("#q").value.toLowerCase(),r=$("#reg").value;rows=PROV.filter(d=>d.n.toLowerCase().includes(q)&&(!r||d.r===r)).sort((a,b)=>desc?b.p-a.p:a.p-b.p);
$("#list").style.setProperty("--nat",NAT/31*100+"%");
$("#list").innerHTML=rows.map(d=>`<li class="${d.p>NAT?"hi":""}"><button data-n="${d.n}"><span>${d.n}</span><span class="bar"><i style="width:${d.p/31*100}%"></i></span><b>${f(d.p)}%</b></button></li>`).join("")||"<li>Tidak ada provinsi yang cocok. Ubah kata kunci atau wilayah.</li>"}
$("#list").onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=PROV.find(p=>p.n===b.dataset.n);dots(d.n,d.p);$("#dots").scrollIntoView({behavior:"smooth"})};
[...new Set(PROV.map(d=>d.r))].sort().forEach(r=>$("#reg").add(new Option(r,r)));
$("#q").oninput=$("#reg").onchange=list;
$("#sort").onclick=e=>{desc=!desc;e.target.textContent="Urutkan: "+(desc?"tertinggi":"terendah");list()};
$("#csv").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["provinsi,wilayah,persen_miskin\n"+rows.map(d=>[d.n,d.r,d.p].join()).join("\n")],{type:"text/csv"}));a.download="kemiskinan-maret-2026.csv";a.click()};
dots("Indonesia",NAT);trend(1);list();
