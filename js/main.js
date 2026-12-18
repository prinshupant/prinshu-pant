/* ===== PRINSHU PANT Portfolio - shared JavaScript ===== */
// 1. Shared navbar + footer (injected so every page stays consistent)
const pages=[['index.html#about','About Us'],['index.html','Home'],['fullstack.html','Full Stack'],['html.html','HTML'],['css.html','CSS'],['bootstrap.html','Bootstrap'],['javascript.html','JavaScript']];
const current=location.pathname.split('/').pop()||'index.html';
document.getElementById('site-nav').innerHTML=`
<nav class="navbar navbar-expand-lg sticky-top"><div class="container">
 <a class="navbar-brand brand" href="index.html">PRINSHU<span>.dev</span></a>
 <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>
 <div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">
 ${pages.map(([u,n])=>`<li class="nav-item"><a class="nav-link ${(u==='index.html#about'&&current==='index.html')||(u===current&&u!=='index.html#about')?'active':''}" href="${u}">${n}</a></li>`).join('')}
 </ul></div></div></nav>`;
document.getElementById('site-footer').innerHTML=`
<footer><div class="container text-center">
 <div class="mb-2">${pages.map(([u,n])=>`<a href="${u}">${n}</a>`).join('')}</div>
 <p class="muted mb-0 small">&copy; ${new Date().getFullYear()} PRINSHU PANT. Copyright Reserved. All rights reserved.</p></div></footer>`;

// 2. Splash screen (shown once per browser session on the home page)
const splash=document.getElementById('splash');
if(splash){
  if(sessionStorage.getItem('splashSeen')){splash.remove()}
  else{setTimeout(()=>{splash.classList.add('hide');sessionStorage.setItem('splashSeen','1');setTimeout(()=>splash.remove(),900)},2400)}
}
// 3. Typing effect for the tagline
const typed=document.getElementById('typed');
if(typed){const words=['clean, responsive websites.','full stack web apps.','ideas that work end to end.'];let w=0,c=0,del=false;
 (function tick(){const t=words[w];typed.textContent=t.slice(0,c);c+=del?-1:1;
  if(!del&&c>t.length){del=true;return setTimeout(tick,1400)}
  if(del&&c<0){del=false;w=(w+1)%words.length;c=0}
  setTimeout(tick,del?35:70)})();}
// 4. Syntax highlighting + scroll reveal
if(window.hljs)hljs.highlightAll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
