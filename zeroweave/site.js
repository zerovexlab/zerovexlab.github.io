(function(){
  const EMAIL=[115,117,112,112,111,114,116,64,122,101,114,111,118,101,120,108,97,98,46,99,111,109].map(c=>String.fromCharCode(c)).join('');
  const zh=document.documentElement.lang.indexOf('zh')===0;
  const mail=document.getElementById('mail');
  if(mail){mail.textContent=EMAIL;mail.href=[109,97,105,108,116,111,58].map(c=>String.fromCharCode(c)).join('')+EMAIL;}
  const copyBtn=document.getElementById('copy');
  if(copyBtn){
    const copyLabel=document.getElementById('copy-label');
    const copyText=copyLabel.textContent;
    let resetTimer=null;
    const showCopied=()=>{clearTimeout(resetTimer);copyLabel.textContent=zh?'已复制 ✓':'Copied ✓';resetTimer=setTimeout(()=>{copyLabel.textContent=copyText},1800)};
    copyBtn.onclick=()=>{
      const fb=()=>{const a=document.createElement('textarea');a.value=EMAIL;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{if(document.execCommand('copy'))showCopied()}catch(e){}a.remove()};
      try{navigator.clipboard.writeText(EMAIL).then(showCopied,fb)}catch(e){fb()}
    };
  }
  const demo=document.getElementById('demo');
  if(demo){
    // demo grid: [text, kind, pathDelay|null]
    const G=[['+5','plus',0],['-8','minus',.25],['-4','minus'],['±','flip'],['×2','times',.5],['+6','plus',.75],['+1','plus'],['#','block'],['-3','minus']];
    demo.innerHTML=G.map(([t,k,d])=>`<div class="press key ${d!=null?'on':''}" style="--f:var(--${k});--b:var(--${k}-base);${d!=null?`--d:${d}s`:''}">${t==='#'?'<svg viewBox="0 0 62 62" width="64" height="64" fill="none" stroke-linecap="round" class="absolute inset-0"><path d="M40 0L34 17L42 27L31 38M34 17L20 24M31 38L35 50M0 44L13 40L19 48" stroke="#2F3236" stroke-width="1.8"/></svg>':t}</div>`).join('');
  }
})();
