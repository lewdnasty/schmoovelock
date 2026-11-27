/* Brief AI notice shown once at the bottom of the screen. Full disclosure lives in the About section. */
{
let seen=false;try{seen=!!localStorage.getItem("schmoove-seen-disclosure")}catch(e){}
if(!seen){
 const n=document.createElement("div");n.className="notice";n.setAttribute("role","region");n.setAttribute("aria-label","AI notice");
 n.innerHTML='<p><b>Made with AI.</b> Built with Claude (by Anthropic), directed and reviewed by charmie. No AI runs here, nothing you enter leaves your browser, and nothing loads from YouTube until you press play on a clip. <a href="#about">Details</a></p><button type="button">Okay</button>';
 n.querySelector("button").onclick=()=>{try{localStorage.setItem("schmoove-seen-disclosure","1")}catch(e){}n.remove();document.body.classList.remove("has-notice")};
 document.body.append(n);document.body.classList.add("has-notice");
}
}
