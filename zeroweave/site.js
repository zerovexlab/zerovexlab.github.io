const D={
n_home:["首页","Home"],n_support:["技术支持","Support"],n_privacy:["隐私政策","Privacy"],
h_t:["归零织线","ZeroWeave"],h_sub:["把数字织成一条线，一笔归零。","Weave the numbers into one thread — and land on zero."],
b_top:["下载于","Download on the"],b_soon:["即将上架","Coming Soon"],h_note:["极简益智解谜 · iOS 13.0+ · 离线单机","Minimalist puzzle · iOS 13.0+ · Fully offline"],
c1t:["8 方向一笔归零","One Stroke, Eight Directions"],c1b:["上下左右与四个斜向，自由织线，让总和回到 0。连满 8 格，额外奖励 +1 步。","Weave through up, down, left, right and all four diagonals until the sum returns to 0. Connect 8 tiles to earn +1 move."],
c2t:["5 种战术方块","5 Tactical Tiles"],c2b:["正数、负数、倍增、反转，以及会受重力影响的裂纹石块——五种方块，五种走向与结局。","Positive, negative, multiply, flip, and the gravity-bound Cracked Stone — five tiles, five ways a thread can end."],
c3t:["五声音阶与触感心流","Pentatonic Sound & Tactile Flow"],c3b:["每一次连线都是一个柔和的五声音阶音符，配合轻盈触感。30 个关卡，100% 有解。","Every link rings a soft pentatonic note with light haptics. 30 levels, every one 100% solvable."],
s_t:["技术支持","Support"],s_sub:["遇到问题或有建议？欢迎来信，我会尽快回复。","Questions or feedback? Write to me and I'll reply as soon as I can."],
m_l:["开发者邮箱","DEVELOPER EMAIL"],copy:["复制","Copy"],copied:["已复制 ✓","Copied ✓"],faq:["常见问题","FAQ"],
q1:["为什么倍增 / 反转方块不能作为起手？","Why can't ×2 / ± tiles start a thread?"],a1:["×2 与 ± 需要作用于已有的数值，因此每条线必须从数字方块（+n 或 -n）开始。","×2 and ± act on a running value, so every thread must start from a number tile (+n or −n)."],
q2:["裂纹石块如何消除？","How do cracked stones get cleared?"],a2:["裂纹石块无法被连线穿过，且会受重力影响向下掉落。当它上、下、左、右（四邻格）中的任意方块成功连线归零并消除时，相邻的裂纹石块会受到冲击，同步震碎消失。","Cracked Stone tiles cannot be woven through and are affected by gravity. Whenever any orthogonally adjacent tile (up, down, left, or right) is cleared by a zero-sum chain, the neighboring stone tile shatters and disappears along with it."],
q3:["我的进度保存在哪里？","Where is my progress saved?"],a3:["进度仅保存在你的设备本地，不会上传。删除 App 后，本地进度也会一并清除。","Progress is stored only on your device and is never uploaded. Deleting the app also removes the local progress."],
q4:["支持哪些系统版本？","Which iOS versions are supported?"],a4:["需要 iOS 13.0 或更高版本。","Requires iOS 13.0 or later."],
p_t:["隐私政策","Privacy Policy"],p_date:["生效日期：2026 年 12 月 17 日","Effective date: December 17, 2026"],p_badge:["零数据收集 · Data Not Collected","Data Not Collected"],
p1t:["纯离线单机","Fully offline"],p1:["《归零织线》完全离线运行，无需联网，也无需注册账号。","ZeroWeave runs entirely offline — no internet connection and no account required."],
p2t:["不收集任何数据","No data collection"],p2:["我们不会收集、存储或传输你的任何个人信息或使用数据。","We do not collect, store or transmit any of your personal information or usage data."],
p3t:["无广告与追踪","No ads, no tracking"],p3:["App 不含第三方广告，也不包含任何第三方分析或追踪 SDK。","The app contains no third-party ads and no third-party analytics or tracking SDKs."],
p4t:["进度仅存本地","Progress stays on your device"],p4:["关卡进度仅保存在你的设备本地。","Level progress is saved only on your device."],
p5t:["全年龄适用","Suitable for all ages"],p5:["游戏不含不适宜内容，适合所有年龄段的玩家。","The game contains no objectionable content and is suitable for players of all ages."],
p6t:["联系我们","Contact"],p6:["对本政策有任何疑问，请发送邮件至","Questions about this policy? Email"],
foot:["© 2026 ZeroVex Lab · 保留所有权利","© 2026 ZeroVex Lab · All rights reserved"]};

let lang=(()=>{try{const v=localStorage.getItem('zw-lang');if(v==='zh'||v==='en')return v}catch(e){}return 'en'})(),copied=false;
const $=(q)=>[...document.querySelectorAll(q)];
function render(){
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  $('[data-i]').forEach(n=>n.textContent=D[n.dataset.i][lang==='zh'?0:1]);
  const cb=document.querySelector('#copy [data-i]');if(cb)cb.textContent=D[copied?'copied':'copy'][lang==='zh'?0:1];
  $('[data-l]').forEach(x=>{const on=x.dataset.l===lang;x.style.background=on?'var(--surface)':'transparent';x.style.boxShadow=on?'0 1px 4px rgba(0,0,0,.18)':'none'});
}
document.getElementById('lang').onclick=()=>{lang=lang==='zh'?'en':'zh';try{localStorage.setItem('zw-lang',lang)}catch(e){}render()};
const EMAIL=[115,117,112,112,111,114,116,64,122,101,114,111,118,101,120,108,97,98,46,99,111,109].map(c=>String.fromCharCode(c)).join('');
const mail=document.getElementById('mail');
if(mail){mail.textContent=EMAIL;mail.href=[109,97,105,108,116,111,58].map(c=>String.fromCharCode(c)).join('')+EMAIL;}
const copyBtn=document.getElementById('copy');
if(copyBtn){
  copyBtn.onclick=()=>{
    const ok=()=>{copied=true;render();setTimeout(()=>{copied=false;render()},1800)};
    const fb=()=>{const a=document.createElement('textarea');a.value=EMAIL;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{if(document.execCommand('copy'))ok()}catch(e){}a.remove()};
    try{navigator.clipboard.writeText(EMAIL).then(ok,fb)}catch(e){fb()}
  };
}
render();
const demo=document.getElementById('demo');
if(demo){
  // demo grid: [text, kind, pathDelay|null]
  const G=[['+5','plus',0],['-8','minus',.25],['-4','minus'],['±','flip'],['×2','times',.5],['+6','plus',.75],['+1','plus'],['#','block'],['-3','minus']];
  demo.innerHTML=G.map(([t,k,d])=>`<div class="press key ${d!=null?'on':''}" style="--f:var(--${k});--b:var(--${k}-base);${d!=null?`--d:${d}s`:''}">${t==='#'?'<svg viewBox="0 0 62 62" width="64" height="64" fill="none" stroke-linecap="round" class="absolute inset-0"><path d="M40 0L34 17L42 27L31 38M34 17L20 24M31 38L35 50M0 44L13 40L19 48" stroke="#2F3236" stroke-width="1.8"/></svg>':t}</div>`).join('');
}
