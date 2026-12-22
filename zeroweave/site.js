const D={
n_home:["首页","Home"],n_support:["技术支持","Support"],n_privacy:["隐私政策","Privacy"],
h_t:["归零织线","ZeroWeave"],h_sub:["把数字织成一条线，一笔归零。","Weave the numbers into one thread — and land on zero."],
b_top:["下载于","Download on the"],h_note:["极简益智解谜 · iOS 13.0+ · 离线优先","Minimalist puzzle · iOS 13.0+ · Offline-first gameplay"],
c1t:["8 方向一笔归零","One Stroke, Eight Directions"],c1b:["上下左右与四个斜向，自由织线，让总和回到 0。连满 8 格，额外奖励 +1 步。","Weave through up, down, left, right and all four diagonals until the sum returns to 0. Connect 8 tiles to earn +1 move."],
c2t:["5 种战术方块","5 Tactical Tiles"],c2b:["正数、负数、倍增、反转，以及会受重力影响的裂纹石块——五种方块，五种走向与结局。","Positive, negative, multiply, flip, and the gravity-bound Cracked Stone — five tiles, five ways a thread can end."],
c3t:["五声音阶与感官主题","Pentatonic Sound & Sensory Themes"],c3b:["每一次连线都是一个柔和的五声音阶音符，配合轻盈触感。90 道手工关卡（含终极大师试炼），100% 有解，支持多套几何主题与音画自由混搭。","90 handcrafted, 100% solvable levels including Master Encore trials. Pair mixable pentatonic soundscapes with unlockable visual themes and light haptics."],
s_t:["技术支持","Support"],s_sub:["遇到问题或有建议？欢迎来信，我会尽快回复。","Questions or feedback? Write to me and I'll reply as soon as I can."],
m_l:["开发者邮箱","DEVELOPER EMAIL"],copy:["复制","Copy"],copied:["已复制 ✓","Copied ✓"],faq:["常见问题","FAQ"],
q1:["为什么倍增 / 反转方块不能作为起手？","Why can't ×2 / ± tiles start a thread?"],a1:["×2 与 ± 需要作用于已有的数值，因此每条线必须从数字方块（+n 或 -n）开始。","×2 and ± act on a running value, so every thread must start from a number tile (+n or −n)."],
q2:["裂纹石块如何消除？","How do cracked stones get cleared?"],a2:["裂纹石块无法被连线穿过，且会受重力影响向下掉落。当它上、下、左、右（四邻格）中的任意方块成功连线归零并消除时，相邻的裂纹石块会受到冲击，同步震碎消失。","Cracked Stone tiles cannot be woven through and are affected by gravity. Whenever any orthogonally adjacent tile (up, down, left, or right) is cleared by a zero-sum chain, the neighboring stone tile shatters and disappears along with it."],
q3:["我的进度保存在哪里？","Where is my progress saved?"],a3:["进度仅保存在你的设备本地，不会上传。删除 App 后，本地进度也会一并清除。","Progress is stored only on your device and is never uploaded. Deleting the app also removes the local progress."],
q4:["支持哪些系统版本？","Which iOS versions are supported?"],a4:["需要 iOS 13.0 或更高版本。","Requires iOS 13.0 or later."],
q5:["如何恢复已购买的内购项目？","How do I restore my In-App Purchases?"],a5:["所有内购项目（移除广告、视觉主题与组合包）均为绑定您 Apple ID 的一次性非消耗型买断项目。若您重新安装应用或更换设备，只需在《归零织线》内打开「设置」，点击「恢复购买」即可免费恢复全部已购权益。","All In-App Purchases (Remove Ads, visual themes, and packs) are one-time, non-consumable unlocks tied to your Apple ID. If you reinstall the app or switch devices, open Settings inside ZeroWeave and tap \"Restore Purchases\" to unlock your content at no extra charge."],
p_t:["隐私政策","Privacy Policy"],p_badge:["不关联个人身份 · 不跨应用追踪","No Identity Linked · No Cross-App Tracking"],
p1t:["离线优先的核心玩法","Offline-first core gameplay"],p1:["《归零织线》的全部 90 关核心玩法完全在您的设备本地离线运行——无需联网，也无需注册账号。仅在加载可选广告、处理内购或恢复购买时才会产生网络连接。","ZeroWeave's core 90-level gameplay runs entirely offline on your device — no internet connection and no account required to play. A network connection is used only when loading optional ads, processing In-App Purchases, or restoring purchases."],
p2t:["不收集个人身份信息","No personal identity information"],p2:["我们不设立自有服务器，不收集姓名、邮箱、电话号码等可识别个人身份的信息。游戏进度与已解锁权益仅保存在您的本地设备及您的 Apple ID 账户体系中。","We do not operate our own servers and do not collect personally identifiable information such as your name, email address or phone number. Game progress and unlocked entitlements are stored only on your device and within your Apple ID account system."],
p3t:["非个性化广告与诊断数据","Non-personalized ads & diagnostics"],p3:["《归零织线》集成 Google AdMob 以展示可选的激励视频广告与插屏广告。购买「移除广告」或「创始人尊享包」后不再展示插屏广告；激励视频广告仅在您主动点击观看时播放。所有广告均强制配置为非个性化广告（Non-Personalized Ads），不读取广告标识符（IDFA），不进行任何跨应用或跨网站追踪。仅由系统及广告 SDK 处理 Device ID（设备 ID）、Advertising Data（广告数据）、Crash Data（崩溃数据）与 Performance Data（性能数据），且全部不关联您的个人身份（Data Not Linked to You），不用于追踪您。","ZeroWeave integrates Google AdMob to display optional rewarded video ads and interstitial ads. After purchasing Remove Ads or the Founder Pack, interstitial ads are no longer shown; rewarded video ads are only played when you actively tap to watch one. All ads are configured as Non-Personalized Ads — the advertising identifier (IDFA) is never read, and there is no cross-app or cross-website tracking. Only Device ID, Advertising Data, Crash Data and Performance Data are processed by the system and the advertising SDK; this data is Data Not Linked to You and is not used to track you."],p3_gp:["Google 隐私政策","Google Privacy Policy"],p3_gs:["Google 如何使用应用中的信息","How Google uses information from sites or apps that use our services"],
p4t:["应用内购买（StoreKit）","In-App Purchases (StoreKit)"],p4:["所有内购项目——移除广告、视觉主题与组合包（含主题合集与创始人尊享包）——均通过 Apple App Store 原生 StoreKit 处理。我们不会获取或存储您的信用卡或支付账单信息。","All In-App Purchases — Remove Ads, visual themes and packs (including the Theme Bundle and Founder Pack) — are processed natively by Apple's App Store via StoreKit. We never receive or store your credit card or billing information."],
p5t:["进度仅存本地","Progress stays on your device"],p5:["关卡进度仅保存在你的设备本地。","Level progress is saved only on your device."],
p6t:["全年龄适用","Suitable for all ages"],p6:["游戏不含不适宜内容，适合所有年龄段的玩家。","The game contains no objectionable content and is suitable for players of all ages."],
p7t:["联系我们","Contact"],p7:["对本政策有任何疑问，请发送邮件至","Questions about this policy? Email"],
foot:["© 2026 ZeroVex Lab · 保留所有权利","© 2026 ZeroVex Lab · All rights reserved"]};

let lang=(()=>{try{const v=localStorage.getItem('zw-lang');if(v==='zh'||v==='en')return v}catch(e){}return 'en'})(),copied=false;
const $=(q)=>[...document.querySelectorAll(q)];
function render(){
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  const lb=document.getElementById('lang');
  if(lb)lb.setAttribute('aria-pressed',lang==='zh'?'true':'false');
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
