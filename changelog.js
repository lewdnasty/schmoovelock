/* Version badge + patch notes panel (bottom right). */
{
const VERSION="1.0.0",BUILD="__BUILD__";
const LOG=[
 {v:"1.0.0",d:"2026-11-27",t:"Launch",n:["Site goes live."]}
];
const short=BUILD.startsWith("__")?"dev":BUILD;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wrap=document.createElement("div");wrap.className="ver";
wrap.innerHTML=`<div class="ver-panel" id="verPanel" role="dialog" aria-modal="false" aria-labelledby="verH" hidden>
<div class="ver-head"><div><div class="ver-kicker">Patch notes</div><h2 id="verH">Schmoovelock ${esc(VERSION)}</h2></div><button type="button" class="ver-x" aria-label="Close patch notes">×</button></div>
<div class="ver-body">${LOG.map((e,i)=>`<article class="ver-entry${i?"":" now"}"><div class="ver-meta"><b>${esc(e.v)}</b> · ${esc(e.t)}<time datetime="${esc(e.d)}">${esc(new Date(e.d+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"}))}</time></div><ul>${e.n.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></article>`).join("")}</div>
<nav class="ver-links" aria-label="Project links"><a href="https://github.com/lewdnasty/schmoovelock">GitHub</a><a href="https://ko-fi.com/charmie_lewdnasty">Ko-fi</a><a href="#submit" data-kind="tip">Submit a clip</a><a href="#submit" data-kind="server">Suggest a server</a></nav>
</div>
<button type="button" class="ver-btn" aria-expanded="false" aria-controls="verPanel"><i aria-hidden="true"></i>v${esc(VERSION)} <span>${esc(short)}</span></button>`;
document.body.append(wrap);
const btn=wrap.querySelector(".ver-btn"),panel=wrap.querySelector(".ver-panel");
const set=o=>{panel.hidden=!o;btn.setAttribute("aria-expanded",o);wrap.classList.toggle("open",o);if(o)panel.querySelector(".ver-x").focus()};
btn.onclick=()=>set(panel.hidden);
wrap.querySelector(".ver-x").onclick=()=>{set(false);btn.focus()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){set(false);btn.focus()}});
document.addEventListener("click",e=>{if(!panel.hidden&&!wrap.contains(e.target))set(false)});
wrap.querySelectorAll(".ver-links a[data-kind]").forEach(a=>a.addEventListener("click",()=>{set(false);const r=document.querySelector(`input[name=kind][value=${a.dataset.kind}]`);if(r){r.checked=true;r.dispatchEvent(new Event("change",{bubbles:true}))}}));
}
