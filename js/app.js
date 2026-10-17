const $=s=>document.querySelector(s);
let cat="ทั้งหมด";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tags=a=>a.map(t=>`<span class="tag">${esc(t)}</span>`).join("");
const safe=u=>/^https?:\/\//.test(u)?esc(u):"";

function render(){
 document.title=P.name+" | Web Portfolio";
 $("#navName").textContent=P.name;$("#name").textContent=P.name;$("#role").textContent=P.role;$("#bio").textContent=P.bio;
 $("#mail").href="mailto:"+P.email;
 $("#stats").innerHTML=P.stats.map(s=>`<div class="glass stat"><small>${esc(s[0])}</small><strong>${esc(s[1])}</strong></div>`).join("")+`<div class="glass stat"><small>ติดต่อ</small><strong style="font-size:1rem">${esc(P.email)}<br>${esc(P.phone)}</strong></div>`;
 $("#photo").firstElementChild.outerHTML=P.photo?`<img src="${esc(P.photo)}" alt="${esc(P.name)}">`:`<span id="initial">👤</span>`;
 $("#eduList").innerHTML=P.edu.map(e=>`<div class="glass"><span class="tag hl">${esc(e.b)}</span><h3>${esc(e.h)}</h3><div class="muted">${esc(e.s)}</div>${e.d.length?`<p>วิชาเรียนสำคัญ:</p>${tags(e.d)}`:""}</div>`).join("");
 $("#skillList").innerHTML=P.skills.map(s=>`<div class="glass"><h3>${esc(s.h)}</h3><div class="muted">ระดับ ${esc(s.lv)}</div><div>${tags(s.t)}</div></div>`).join("");
 $("#expList").innerHTML=P.exp.map(e=>`<div class="glass"><div class="muted">${esc(e.y)} · ${esc(e.o)}</div><h3>${esc(e.h)}</h3><p>${esc(e.d)}</p>${tags(e.t)}</div>`).join("");
 renderProjects();renderCerts();
 $("#foot").textContent=`© ${new Date().getFullYear()} ${P.name} สงวนลิขสิทธิ์`;
}
function renderProjects(){
 const all=P.projects,cats=["ทั้งหมด",...new Set(all.map(p=>p.cat))];
 $("#filters").innerHTML=cats.map(c=>`<button class="btn ${c===cat?"on":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
 const list=all.map((p,i)=>({p,i})).filter(x=>cat==="ทั้งหมด"||x.p.cat===cat);
 $("#projList").innerHTML=list.length?list.map(({p,i})=>{
  return `<article class="glass proj">${p.img?`<img src="${p.img}" alt="">`:`<div class="ph"></div>`}<span class="tag hl">${esc(p.cat)}</span><h3>${esc(p.title)}</h3><p class="muted">${esc(p.desc)}</p><div>${tags(p.tech||[])}</div><div class="row">${safe(p.demo)?`<a class="btn" target="_blank" rel="noopener" href="${safe(p.demo)}">Live Demo</a>`:""}${safe(p.git)?`<a class="btn" target="_blank" rel="noopener" href="${safe(p.git)}">GitHub</a>`:""}</div></article>`}).join(""):`<p class="empty">ยังไม่มีผลงานในหมวดนี้</p>`;
}
function renderCerts(){
 const all=P.certs;
 $("#certList").innerHTML=all.length?all.map((c,i)=>{
  return `<div class="glass">${c.img?`<button class="thumb" data-prevc="${i}" aria-label="ดูรูปใบรับรองขนาดเต็ม"><img src="${c.img}" alt="${esc(c.title)}"></button>`:""}<span class="tag hl">${esc(c.year)}</span><h3>${esc(c.title)}</h3><div class="muted">${esc(c.org)}</div>${safe(c.link)?`<div class="row"><a class="btn" target="_blank" rel="noopener" href="${safe(c.link)}">ดูใบรับรอง</a></div>`:""}</div>`}).join(""):`<p class="empty">ยังไม่มีใบรับรอง</p>`;
}

document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.hasAttribute("data-close"))t.closest("dialog").close();
 if(t.dataset.cat){cat=t.dataset.cat;renderProjects()}
 if(t.dataset.prevc!==undefined){const c=P.certs[+t.dataset.prevc];$("#prevBox").innerHTML=`<img src="${c.img}" alt="${esc(c.title)}">`;$("#prevDlg").showModal()}
});
$("#themeBtn").onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=d?"light":"dark"};
render();
