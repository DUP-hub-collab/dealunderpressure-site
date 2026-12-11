// BUILT FILE: dealscore-api.js + staging.html (python3 build.py). Edit the sources, not this.
const STAGING_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Deal Score (staging) \u2014 Deal Under Pressure</title>\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<link rel=\"icon\" type=\"image/png\" href=\"https://dealunderpressure.com/favicon.png\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap\">\n<style>\n:root{--blk:#0B0B0B;--gold:#C9A24A;--gold2:#E2C27A;--cream:#F5F2EB;--ink:#141310;--mute:#4A4537;--line:#E2DACB}\n*{box-sizing:border-box;min-width:0}\nbody{margin:0;background:var(--cream);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}\na{color:#8A6A1F}\n.wrap{max-width:1100px;margin:0 auto;padding:0 max(4vw,18px)}\n.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;background:var(--gold);color:var(--blk);font:700 17px/1.2 Inter,sans-serif;padding:15px 26px;border-radius:4px;border:0;text-decoration:none;cursor:pointer}\n.btn:hover{background:var(--gold2)}.btn[disabled]{opacity:.55;cursor:default}\n.btn2{background:transparent;color:#7A5E1E;border:1px solid #C9A24A;font:600 15px Inter,sans-serif;padding:11px 16px;border-radius:4px;cursor:pointer;min-height:44px}\n:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}\n.card{background:#fff;border:1px solid var(--line);border-radius:8px;padding:26px;box-shadow:0 10px 30px rgba(20,19,16,.05)}\nh1{margin:0 0 10px;font-size:clamp(32px,4.4vw,48px);line-height:1.06;font-weight:800;letter-spacing:-.02em;color:var(--blk)}\nh2{margin:0 0 8px;font-size:26px;font-weight:800;color:var(--blk)}\nlabel{display:block;font-weight:600;font-size:15px;margin-bottom:6px}\ninput,select{width:100%;font:16px Inter,sans-serif;padding:12px 14px;border:1px solid #CFC6B4;border-radius:4px;background:#fff;color:var(--ink);min-height:48px}\nsmall{display:block;color:#6B6455;font-size:13px;margin-top:5px}\n.f{margin-bottom:16px}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 22px}\n.msg{margin:12px 0 0;font-size:15px}.msg.err{color:#B5452F;font-weight:600}.msg.ok{color:#3F6B2E;font-weight:600}\n.hide{display:none!important}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n</style>\n</head>\n<body>\n\n<div style=\"background:#B5452F;color:#fff;text-align:center;font-size:14px;padding:8px 14px\">Staging page for testing. Not on dealunderpressure.com. Paid packages can't be bought yet.</div>\n<header style=\"background:var(--blk);border-bottom:1px solid #262218\">\n<nav class=\"wrap\" style=\"display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 20px;padding-top:12px;padding-bottom:12px\">\n<a href=\"https://dealunderpressure.com/\" style=\"display:flex;align-items:center;gap:10px;text-decoration:none;color:#F5F2EB\"><img src=\"https://dealunderpressure.com/images/logo.png\" alt=\"Deal Under Pressure logo\" width=\"40\" height=\"40\" style=\"border-radius:4px\"><span style=\"font-weight:800;letter-spacing:.14em;font-size:13px\">DEAL UNDER PRESSURE</span></a>\n<span id=\"who\" style=\"color:#BDB39A;font-size:14px\"></span>\n</nav>\n</header>\n\n<main class=\"wrap\" style=\"padding-top:44px;padding-bottom:80px\">\n<h1>What's your deal's MARGIN score?</h1>\n<p style=\"margin:0 0 30px;font-size:18px;color:var(--mute);max-width:44em\">Enter 9 numbers and your loan type from the deal you're looking at. You get a score out of 100, the numbers most likely to break it, and the question to ask the seller about each one. Your first three analyses are free.</p>\n\n<!-- Login -->\n<section id=\"login\" class=\"card\" style=\"max-width:560px\">\n<h2>Log in to start your free analyses</h2>\n<p style=\"margin:0 0 16px;color:var(--mute)\">We'll email you a 6-digit code. No password, no payment.</p>\n<div id=\"stepEmail\">\n<div class=\"f\"><label for=\"em\">Email</label><input id=\"em\" type=\"email\" autocomplete=\"email\" inputmode=\"email\" placeholder=\"you@example.com\"></div>\n<button class=\"btn\" id=\"sendCode\" type=\"button\">Email me a code</button>\n</div>\n<div id=\"stepCode\" class=\"hide\">\n<div class=\"f\"><label for=\"code\">6-digit code</label><input id=\"code\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\" placeholder=\"123456\"><small id=\"codeTo\"></small></div>\n<div style=\"display:flex;flex-wrap:wrap;gap:12px;align-items:center\"><button class=\"btn\" id=\"verify\" type=\"button\">Log in</button><button class=\"btn2\" id=\"resend\" type=\"button\">Use a different email</button></div>\n</div>\n<p class=\"msg\" id=\"loginMsg\" role=\"status\"></p>\n</section>\n\n<!-- Trial / balance -->\n<section id=\"trial\" class=\"card hide\" style=\"max-width:640px\">\n<h2 id=\"trialTitle\">Your Free Trial</h2>\n<p style=\"margin:0;font-size:18px;color:var(--mute)\" id=\"trialLine\"><b id=\"left\" style=\"color:var(--blk);font-size:22px\">3</b> of 3 free analyses remaining</p>\n<div id=\"prog\" aria-hidden=\"true\" style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0 18px\"><i></i><i></i><i></i></div>\n<p id=\"paidLine\" class=\"hide\" style=\"margin:0 0 14px;font-weight:600\"></p>\n<p id=\"outMsg\" class=\"hide\" style=\"margin:0 0 18px;padding:14px 16px;border-left:4px solid var(--gold);background:#FBF7EC;font-weight:600;color:var(--blk)\">Your free trial is complete. Choose an access package below to continue.</p>\n<a class=\"btn\" id=\"goAnalyze\" href=\"#analyze\">Analyze a Property \u2192</a>\n<button class=\"btn2\" id=\"logout\" type=\"button\" style=\"margin-left:10px\">Log out</button>\n</section>\n<style>#prog i{height:12px;border-radius:99px;background:var(--gold)}#prog i.used{background:#9E9A93}</style>\n\n<!-- Saved properties -->\n<section id=\"mine\" class=\"hide\" style=\"margin-top:28px;max-width:640px\">\n<h2 style=\"font-size:20px\">Your properties</h2>\n<p style=\"margin:0 0 10px;color:var(--mute);font-size:15px\">Open one to change its numbers. Re-running the same property is free.</p>\n<ul id=\"dealList\" style=\"list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px\"></ul>\n</section>\n\n<!-- Analyze -->\n<section id=\"analyze\" class=\"card hide\" style=\"margin-top:32px\">\n<h2 id=\"formTitle\">Analyze a property</h2>\n<p id=\"editNote\" class=\"hide\" style=\"margin:0 0 14px;color:#3F6B2E;font-weight:600\">Editing a saved property. Running it again won't use an analysis.</p>\n<form id=\"dsf\" novalidate>\n<div class=\"f\" style=\"max-width:560px\"><label for=\"label\">Property name or address</label><input id=\"label\" maxlength=\"120\" placeholder=\"e.g. 10 1st Ave NW\" required><small>So you can find it again. Changing it, or the unit count, makes it a new analysis.</small></div>\n<div class=\"grid\">\n<div class=\"f\"><label for=\"units\">Number of units</label><input id=\"units\" type=\"number\" min=\"1\" step=\"1\" inputmode=\"numeric\" placeholder=\"10\" required></div>\n<div class=\"f\"><label for=\"listed\">Rent on the listing ($ per month, all units)</label><input id=\"listed\" type=\"number\" min=\"1\" step=\"1\" inputmode=\"decimal\" placeholder=\"5200\" required><small>What the seller or rent roll says.</small></div>\n<div class=\"f\"><label for=\"market\">Market rent ($ per month, all units)</label><input id=\"market\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"decimal\" placeholder=\"5000\" required><small>What similar units nearby actually rent for.</small></div>\n<div class=\"f\"><label for=\"collected\">Rent actually collected ($ per month)</label><input id=\"collected\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"decimal\" placeholder=\"Leave blank if you don't know\"><small>Blank counts against the score.</small></div>\n<div class=\"f\"><label for=\"occ\">Occupancy you're assuming (%)</label><input id=\"occ\" type=\"number\" min=\"1\" max=\"100\" step=\"1\" inputmode=\"numeric\" placeholder=\"95\" required><small>95 means 95% of units rented.</small></div>\n<div class=\"f\"><label for=\"taxes\">Property taxes + insurance ($ per year)</label><input id=\"taxes\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"decimal\" placeholder=\"6000\" required></div>\n<div class=\"f\"><label for=\"opex\">Other expenses ($ per month)</label><input id=\"opex\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"decimal\" placeholder=\"1200\" required><small>Utilities you pay, repairs, management, turnover.</small></div>\n<div class=\"f\"><label for=\"debt\">Mortgage payment ($ per month)</label><input id=\"debt\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"decimal\" placeholder=\"2200\" required><small>Enter 0 if paying cash.</small></div>\n<div class=\"f\"><label for=\"loan\">Loan type</label><select id=\"loan\"><option value=\"fixed\">Fixed rate, 10+ years</option><option value=\"arm\">Adjustable rate</option><option value=\"balloon\">Balloon or resets within 5 years</option><option value=\"cash\">No loan (cash)</option></select></div>\n<div class=\"f\"><label for=\"reserves\">Cash reserves for this property ($)</label><input id=\"reserves\" type=\"number\" min=\"0\" step=\"1\" inputmode=\"decimal\" placeholder=\"10000\" required><small>Money set aside after closing.</small></div>\n</div>\n<div style=\"display:flex;flex-wrap:wrap;gap:12px;align-items:center\"><button class=\"btn\" id=\"run\" type=\"submit\">Get my MARGIN score</button><button class=\"btn2 hide\" id=\"newDeal\" type=\"button\">Start a new property instead</button></div>\n<p class=\"msg\" id=\"runMsg\" role=\"status\"></p>\n</form>\n</section>\n\n<!-- Result -->\n<section id=\"result\" class=\"hide\" style=\"margin-top:32px\">\n<div class=\"card\" style=\"text-align:center;background:var(--blk);border-color:#2A261B;color:#F5F2EB\">\n<p id=\"resLabel\" style=\"margin:0;color:#BDB39A\"></p>\n<svg viewBox=\"0 0 300 170\" width=\"100%\" style=\"max-width:360px\" role=\"img\" aria-label=\"Deal Score gauge\">\n<path d=\"M30 150 A120 120 0 0 1 65.1 65.1\" fill=\"none\" stroke=\"#B5452F\" stroke-width=\"22\"/><path d=\"M65.1 65.1 A120 120 0 0 1 150 30\" fill=\"none\" stroke=\"#D08A2E\" stroke-width=\"22\"/><path d=\"M150 30 A120 120 0 0 1 234.9 65.1\" fill=\"none\" stroke=\"#C9A24A\" stroke-width=\"22\"/><path d=\"M234.9 65.1 A120 120 0 0 1 270 150\" fill=\"none\" stroke=\"#5E8C4A\" stroke-width=\"22\"/>\n<g id=\"needle\" style=\"transform-origin:150px 150px;transition:transform 1s\"><path d=\"M146 150 L150 44 L154 150 Z\" fill=\"#F5F2EB\"/></g><circle cx=\"150\" cy=\"150\" r=\"11\" fill=\"#F5F2EB\"/><circle cx=\"150\" cy=\"150\" r=\"4\" fill=\"#0B0B0B\"/></svg>\n<div style=\"display:flex;justify-content:center;align-items:baseline;gap:6px\"><span id=\"score\" style=\"font-size:58px;font-weight:800;line-height:1\">0</span><span style=\"color:#BDB39A;font-size:20px\">/ 100</span></div>\n<p id=\"tier\" style=\"margin:6px 0 0;font-size:22px;font-weight:800\"></p>\n<p id=\"charged\" style=\"margin:8px 0 0;color:#BDB39A;font-size:14px\"></p>\n</div>\n<h2 style=\"margin-top:30px\">Where this deal is weakest</h2>\n<ol id=\"weak\" style=\"padding-left:22px;display:flex;flex-direction:column;gap:12px;font-size:17px\"></ol>\n<div style=\"display:flex;flex-wrap:wrap;gap:12px;margin-top:10px\"><button class=\"btn2\" id=\"editThis\" type=\"button\">Change numbers on this property (free)</button><button class=\"btn2\" id=\"another\" type=\"button\">Analyze another property</button></div>\n</section>\n\n<!-- Packages -->\n<section id=\"packages\" style=\"margin-top:64px\">\n<h2 style=\"font-size:clamp(28px,3.6vw,40px);line-height:1.1\">Invest with greater confidence.</h2>\n<p style=\"margin:0 0 30px;font-size:18px;color:var(--mute);max-width:40em\">One costly mistake could outweigh the price of hundreds of deal analyses. Choose the access that fits your investment goals.</p>\n<div class=\"cards\">\n<div class=\"pc\"><p class=\"tier\">STANDARD</p><p class=\"price\">$97</p><p class=\"qty\">10 deal analyses</p><p class=\"who\">For investors evaluating their next opportunity.</p><ul><li>$9.70 per analysis</li><li>Full Deal Score analysis</li><li>Purchase additional analyses at the same package pricing</li></ul><a class=\"btn buy\" data-p=\"deal-score-10\" href=\"#\">Get 10 Analyses</a></div>\n<div class=\"pc\"><p class=\"tier\">PROFESSIONAL</p><p class=\"price\">$247</p><p class=\"qty\">30 deal analyses</p><p class=\"who\">For active investors evaluating multiple properties.</p><ul><li>$8.23 per analysis</li><li>Full Deal Score analysis</li><li>Purchase additional analyses at the same package pricing</li></ul><a class=\"btn buy\" data-p=\"deal-score-30\" href=\"#\">Get 30 Analyses</a></div>\n<div class=\"pc life\"><p class=\"tier\">LIFETIME</p><p class=\"price\">$997</p><p class=\"qty\">Unlimited Deal Score analyses</p><p class=\"who\">For serious investors who want continued access to this specific tool.</p><ul><li>One-time payment</li><li>Lifetime access to Deal Score</li><li>Standard tool updates included</li></ul><a class=\"btn buy\" data-p=\"deal-score-lifetime\" href=\"#\">Unlock Lifetime Access</a></div>\n</div>\n<p style=\"margin:20px 0 0;font-size:14px;color:#6B6455\">Lifetime access applies exclusively to Deal Score. Future standalone products are sold separately.</p>\n<p style=\"margin:10px 0 0;font-size:14px;color:#6B6455\">Checkout is through Gumroad. Use the same email you log in with here, and your analyses are added automatically.</p>\n<div id=\"redeem\" class=\"card hide\" style=\"max-width:560px;margin-top:24px\">\n<h3 style=\"margin:0 0 6px;font-size:19px\">Already bought? Add it with your license key</h3>\n<p style=\"margin:0 0 12px;color:var(--mute);font-size:15px\">It's in your Gumroad receipt. Only needed if your analyses didn't show up on their own.</p>\n<div style=\"display:flex;flex-wrap:wrap;gap:10px\"><input id=\"lic\" placeholder=\"XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX\" style=\"flex:1 1 260px\"><button class=\"btn\" id=\"addLic\" type=\"button\">Add analyses</button></div>\n<p class=\"msg\" id=\"licMsg\" role=\"status\"></p>\n</div>\n</section>\n<style>\n.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}\n.pc{background:#fff;border:1px solid var(--line);border-radius:8px;padding:28px 24px;display:flex;flex-direction:column;gap:10px}\n.pc p{margin:0}.tier{font-size:14px;font-weight:800;letter-spacing:.12em;color:#8A6A1F}.price{font-size:48px;font-weight:800;line-height:1;color:var(--blk)}\n.qty{font-size:19px;font-weight:700;color:var(--blk)}.who{color:var(--mute)}\n.pc ul{margin:6px 0 14px;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;flex:1}.pc li{display:flex;gap:10px}.pc li::before{content:\"\";flex:none;width:9px;height:9px;margin-top:8px;border-radius:2px;background:var(--gold)}\n.pc .btn{width:100%}.life{background:var(--blk);border-color:var(--gold);color:var(--cream)}.life .tier,.life .price{color:var(--gold)}.life .qty{color:#fff}.life .who,.life li{color:#DDD6C6}\n@media(max-width:860px){.cards{grid-template-columns:minmax(0,1fr)}}\n</style>\n</main>\n\n<footer style=\"background:#080808;color:#A39A82;font-size:14px\"><div class=\"wrap\" style=\"padding-top:30px;padding-bottom:30px\">\u00a9 2026 Deal Under Pressure. For education only, not legal, tax or financial advice. Questions: jksolutions19@gmail.com</div></footer>\n\n<script>\n{\nconst API=/workers\\.dev$/.test(location.hostname)?location.origin:\"https://dealscore-api.jksolutions19.workers.dev\";\nconst $=id=>document.getElementById(id);\nconst store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};\nlet token=store.get('ds_token'),acct=null,dealId=null,email=null;\nconst esc=s=>String(s).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nasync function api(path,body){const r=await fetch(API+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});let j={};try{j=await r.json()}catch(e){}if(r.status===401&&j.login){logout(true)}return {status:r.status,...j};}\nfunction msg(el,t,ok){el.textContent=t||'';el.className='msg '+(t?(ok?'ok':'err'):'');}\nfunction paint(){\n  const on=!!acct;['trial','analyze','mine'].forEach(i=>$(i).classList.toggle('hide',!on));$('login').classList.toggle('hide',on);$('redeem').classList.toggle('hide',!on);\n  if(!on){$('who').textContent='';return;}\n  $('who').textContent=acct.email;\n  $('left').textContent=acct.free_left;[...$('prog').children].forEach((b,i)=>b.classList.toggle('used',i>=acct.free_left));\n  const paid=acct.lifetime?'Lifetime access: unlimited analyses.':(acct.credits>0?acct.credits+' paid '+(acct.credits===1?'analysis':'analyses')+' available.':'');\n  $('paidLine').textContent=paid;$('paidLine').classList.toggle('hide',!paid);\n  const showTrial=!acct.lifetime&&(acct.free_left>0||acct.credits===0);\n  $('trialLine').classList.toggle('hide',!showTrial);$('prog').classList.toggle('hide',!showTrial);\n  const out=!acct.lifetime&&acct.free_left===0&&acct.credits===0;\n  $('outMsg').classList.toggle('hide',!out);$('goAnalyze').classList.toggle('hide',out);\n  $('trialTitle').textContent=acct.lifetime?'Your Deal Score access':(acct.free_left>0?'Your Free Trial':'Your Deal Score access');\n}\nasync function refresh(){if(!token){acct=null;paint();return;}const r=await api('/api/me');if(r.account){acct=r.account;paint();renderDeals(r.deals||[]);}}\nfunction renderDeals(d){$('dealList').innerHTML=d.length?d.map(x=>'<li class=\"card\" style=\"padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px\"><span><b>'+esc(x.label)+'</b> \u00b7 '+esc(x.units)+' units \u00b7 score '+esc(x.score)+'</span><button class=\"btn2\" data-open=\"'+esc(x.id)+'\" type=\"button\">Open</button></li>').join(''):'<li style=\"color:#6B6455\">None yet.</li>';}\nfunction logout(silent){if(token&&!silent)api('/api/logout',{});token=null;store.set('ds_token',null);acct=null;dealId=null;paint();}\n$('sendCode').addEventListener('click',async()=>{email=$('em').value.trim();$('sendCode').disabled=true;const r=await api('/api/auth/start',{email});$('sendCode').disabled=false;if(r.ok){$('stepEmail').classList.add('hide');$('stepCode').classList.remove('hide');$('codeTo').textContent='Sent to '+email+'. Check Promotions or Spam if it isn\\'t there in a minute.';msg($('loginMsg'),'');$('code').focus();}else msg($('loginMsg'),r.error||'Something went wrong.');});\n$('verify').addEventListener('click',async()=>{const r=await api('/api/auth/verify',{email,code:$('code').value});if(r.token){token=r.token;store.set('ds_token',token);acct=r.account;msg($('loginMsg'),'');paint();refresh();}else msg($('loginMsg'),r.error||'Something went wrong.');});\n$('resend').addEventListener('click',()=>{$('stepCode').classList.add('hide');$('stepEmail').classList.remove('hide');});\n$('logout').addEventListener('click',()=>logout(false));\nconst F=['units','listed','market','collected','occ','taxes','opex','debt','reserves'];\nfunction setEdit(id){dealId=id;$('editNote').classList.toggle('hide',!id);$('newDeal').classList.toggle('hide',!id);$('formTitle').textContent=id?'Change this property':'Analyze a property';}\n$('dsf').addEventListener('submit',async e=>{e.preventDefault();\n  const inputs={};F.forEach(k=>inputs[k]=$(k).value===''?null:Number($(k).value));inputs.loan=$('loan').value;\n  if(inputs.loan==='cash'&&inputs.debt>0){msg($('runMsg'),'You picked No loan (cash). Enter 0 for the mortgage, or pick your loan type.');return;}\n  $('run').disabled=true;const r=await api('/api/score',{label:$('label').value,inputs,deal_id:dealId});$('run').disabled=false;\n  if(r.account){acct=r.account;paint();}\n  if(r.status===402){msg($('runMsg'),'You have no analyses left. Choose a package below, then run it again. Your numbers are still here.');$('packages').scrollIntoView({behavior:'smooth'});return;}\n  if(r.error){msg($('runMsg'),r.error);return;}\n  msg($('runMsg'),'');setEdit(r.deal_id);showResult(r);refresh();});\nfunction showResult(r){const s=r.score;$('resLabel').textContent=$('label').value;$('score').textContent=s;\n  const t=s>=80?['Built to hold','#7FAF68']:s>=60?['Solid, with gaps','#C9A24A']:s>=40?['Under pressure','#D08A2E']:['Fragile','#D2604A'];$('tier').textContent=t[0];$('tier').style.color=t[1];\n  $('charged').textContent={free:'Used 1 free analysis.',credit:'Used 1 paid analysis.',lifetime:'Lifetime access.',none:'Same property re-run. No analysis used.'}[r.charged]||'';\n  $('weak').innerHTML=r.letters.slice().sort((a,b)=>a.s-b.s).slice(0,3).map(x=>'<li><strong>'+esc(x.k)+' \u2014 '+esc(x.n)+':</strong> '+esc(x.line)+' <span style=\"color:#8A6A1F\">Ask: '+esc(x.ask)+'</span></li>').join('');\n  $('result').classList.remove('hide');$('needle').style.transform='rotate(-90deg)';$('result').scrollIntoView({behavior:'smooth'});setTimeout(()=>{$('needle').style.transform='rotate('+(s*1.8-90)+'deg)';},400);}\n$('editThis').addEventListener('click',()=>{$('analyze').scrollIntoView({behavior:'smooth'});});\nfunction clearForm(){$('dsf').reset();setEdit(null);$('result').classList.add('hide');}\n$('another').addEventListener('click',()=>{clearForm();$('analyze').scrollIntoView({behavior:'smooth'});});\n$('newDeal').addEventListener('click',()=>{clearForm();});\n$('dealList').addEventListener('click',async e=>{const id=e.target.getAttribute('data-open');if(!id)return;const r=await api('/api/deal?id='+encodeURIComponent(id));if(r.inputs){$('label').value=r.label;F.forEach(k=>$(k).value=r.inputs[k]==null?'':r.inputs[k]);$('loan').value=r.inputs.loan;setEdit(r.id);$('result').classList.add('hide');$('analyze').scrollIntoView({behavior:'smooth'});}});\n$('addLic').addEventListener('click',async()=>{const r=await api('/api/redeem',{license_key:$('lic').value});if(r.account){acct=r.account;paint();}msg($('licMsg'),r.ok?'Added. You\\'re all set.':(r.error||'Something went wrong.'),r.ok);});\ndocument.querySelectorAll('.buy').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const u='https://dealunderpressure.gumroad.com/l/'+a.dataset.p+'?wanted=true'+(acct?'&email='+encodeURIComponent(acct.email):'');location.href=u;}));\nrefresh();paint();\n}\n</script>\n</body>\n</html>\n";
// Deal Score API — Cloudflare Worker (module syntax)
// Bindings: DB (D1 "dealscore")
// Secret: RESEND_KEY (set by the owner). Internal hashing pepper is generated once and kept in D1 (config table).
// Vars: ALLOWED_ORIGINS (comma list), MAIL_FROM,
//       GUMROAD_PRODUCT_10, GUMROAD_PRODUCT_30, GUMROAD_PRODUCT_LIFE (license product IDs)

const FREE_ANALYSES = 3;
const CODE_TTL = 10 * 60;          // seconds
const SESSION_TTL = 90 * 24 * 3600; // 90 days
const MAX_EDITS = 5;               // free re-runs of the same property
const EDIT_WINDOW = 7 * 24 * 3600;
const rerunsLeft = (d, t) => (d.created + EDIT_WINDOW > t ? Math.max(0, MAX_EDITS - d.edits) : 0);

const now = () => Math.floor(Date.now() / 1000);

async function sha(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function randHex(bytes) {
  const a = new Uint8Array(bytes); crypto.getRandomValues(a);
  return [...a].map(b => b.toString(16).padStart(2, '0')).join('');
}
function sixDigits() {
  const a = new Uint32Array(1); crypto.getRandomValues(a);
  return String(a[0] % 1000000).padStart(6, '0');
}
function cleanEmail(e) {
  e = String(e || '').trim().toLowerCase();
  return /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/.test(e) ? e : null;
}

function cors(req, env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || 'https://dealunderpressure.com').split(',').map(s => s.trim());
  const ok = allowed.includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : allowed[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}
function json(req, env, body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors(req, env) } });
}

async function limited(env, key, max, windowSec) {
  const t = now();
  const row = await env.DB.prepare('SELECT n, reset FROM rate WHERE k=?').bind(key).first();
  if (!row || row.reset < t) {
    await env.DB.prepare('INSERT OR REPLACE INTO rate (k, n, reset) VALUES (?, 1, ?)').bind(key, t + windowSec).run();
    return false;
  }
  if (row.n >= max) return true;
  await env.DB.prepare('UPDATE rate SET n = n + 1 WHERE k=?').bind(key).run();
  return false;
}

async function userFromAuth(req, env) {
  const h = req.headers.get('Authorization') || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  if (!/^[0-9a-f]{64}$/.test(tok)) return null;
  const th = await sha(env.PEPPER + ':s:' + tok);
  const s = await env.DB.prepare('SELECT user_id FROM sessions WHERE token_hash=? AND expires>?').bind(th, now()).first();
  if (!s) return null;
  return env.DB.prepare('SELECT * FROM users WHERE id=?').bind(s.user_id).first();
}

async function getOrCreateUser(env, email) {
  await env.DB.prepare('INSERT OR IGNORE INTO users (email, free_left, created) VALUES (?, ?, ?)').bind(email, FREE_ANALYSES, now()).run();
  return env.DB.prepare('SELECT * FROM users WHERE email=?').bind(email).first();
}

function account(u) {
  return { email: u.email, free_left: u.free_left, free_total: FREE_ANALYSES, credits: u.credits, lifetime: !!u.lifetime };
}

// ---------- scoring (same rules as the public calculator) ----------
function clamp(x) { return Math.max(0, Math.min(1, x)); }
function lin(x, good, bad) { return clamp((bad - x) / (bad - good)); }
function num(v) { if (v === null || v === undefined || v === '') return null; const n = Number(v); return Number.isFinite(n) ? n : NaN; }

function validate(i) {
  const f = {
    units: num(i.units), listed: num(i.listed), market: num(i.market), collected: num(i.collected),
    occ: num(i.occ), taxes: num(i.taxes), opex: num(i.opex), debt: num(i.debt), reserves: num(i.reserves),
    loan: String(i.loan || ''),
  };
  const errs = [];
  if (!(f.units >= 1 && f.units <= 10000 && Number.isInteger(f.units))) errs.push('units');
  if (!(f.listed > 0)) errs.push('listed');
  for (const k of ['market', 'taxes', 'opex', 'debt', 'reserves']) if (!(f[k] >= 0)) errs.push(k);
  if (f.collected !== null && !(f.collected >= 0)) errs.push('collected');
  if (!(f.occ >= 1 && f.occ <= 100)) errs.push('occ');
  if (!['fixed', 'arm', 'balloon', 'cash'].includes(f.loan)) errs.push('loan');
  if (f.loan === 'cash' && f.debt > 0) errs.push('debt');
  return { f, errs };
}

function score(f) {
  const units = f.units, listed = f.listed, market = f.market, col = f.collected, occ = f.occ / 100,
    tax = f.taxes / 12, opex = f.opex, debt = f.debt, loan = f.loan, res = f.reserves;
  const L = []; const SF = units === 1; const B = SF ? 'home' : 'building';
  const over = (listed - market) / Math.max(market, 1);
  L.push({ k: 'M', n: 'Market rent ceiling', s: lin(over, 0, 0.15), line: over > 0.005 ? ('Listing rent is ' + Math.round(over * 100) + '% above market rent.') : 'Listing rent is at or below market. Good.', ask: 'Can the rents on the listing actually be achieved here today?' });
  const noi2 = listed * occ - opex - tax * 2; const dscr2 = debt > 0 ? noi2 / debt : (noi2 > 0 ? 2 : 0);
  L.push({ k: 'A', n: 'Assessed taxes & insurance', s: lin(dscr2, 1.2, 0.9), line: 'If taxes and insurance double, the ' + B + ' covers its mortgage ' + (debt > 0 ? dscr2.toFixed(2) + ' times over.' : (noi2 > 0 ? 'with room to spare.' : "— it doesn't cover expenses.")), ask: 'What will the tax bill be after the sale is reassessed?' });
  let r, rl;
  if (col === null) { r = 0.25; rl = "You don't know real collections yet. That's the most common blind spot."; }
  else { const cr = col / listed; r = lin(cr, 0.97, 0.75); rl = 'Collected rent is ' + Math.round(cr * 100) + '% of listed rent.'; }
  L.push({ k: 'R', n: 'Real collections', s: r, line: rl, ask: 'What did this ' + B + ' actually deposit each month for the last 12 months?' });
  const be = (opex + tax + debt) / listed;
  L.push({ k: 'G', n: 'Gaps in occupancy', s: lin(be, 0.70, 0.95), line: SF ? ('The home has to be rented ' + Math.round(be * 100) + "% of the year just to break even. You're assuming " + Math.round(occ * 100) + '%.') : ('The building has to be ' + Math.round(be * 100) + "% full just to break even. You're assuming " + Math.round(occ * 100) + '%.'), ask: SF ? 'Could you carry it empty for 3 months?' : 'Does the deal survive half full for 6 months?' });
  const base = { fixed: 1, cash: 1, arm: 0.5, balloon: 0.25 }[loan];
  const noi = listed * occ - opex - tax; const dscr = debt > 0 ? noi / debt : 2;
  L.push({ k: 'I', n: 'Interest & financing', s: Math.min(base, lin(dscr, 1.3, 1.0) * 0.5 + base * 0.5), line: (loan === 'cash' ? 'No loan.' : 'Income covers the mortgage ' + dscr.toFixed(2) + ' times at your occupancy. ') + ({ fixed: 'Fixed rate.', arm: 'Adjustable rate can raise the payment.', balloon: 'A balloon or reset is coming.', cash: '' }[loan]), ask: 'What happens to the payment if the rate resets?' });
  const months = res / Math.max(opex + tax + debt, 1);
  L.push({ k: 'N', n: 'Necessary reserves', s: lin(months, 6, 0), line: 'Reserves cover about ' + months.toFixed(1) + ' months of all bills with no rent coming in.', ask: 'How many months could you carry this ' + B + ' empty?' });
  const total = Math.round(L.reduce((t, x) => t + x.s, 0) / 6 * 100);
  return { score: total, letters: L };
}

// ---------- email ----------
async function sendCode(env, email, code) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.RESEND_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'Deal Under Pressure <codes@mail.dealunderpressure.com>',
      to: [email],
      subject: 'Your Deal Score login code: ' + code,
      text: 'Your Deal Under Pressure login code is ' + code + '.\n\nIt works for 10 minutes. If you didn\'t ask for it, you can ignore this email.\n\nDeal Under Pressure\nhttps://dealunderpressure.com/deal-score.html',
      html: '<p>Your Deal Under Pressure login code is</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">' + code + '</p><p>It works for 10 minutes. If you didn\'t ask for it, you can ignore this email.</p><p>Deal Under Pressure<br><a href="https://dealunderpressure.com/deal-score.html">dealunderpressure.com/deal-score.html</a></p>',
    }),
  });
  return r.ok;
}

// ---------- Gumroad ----------
function products(env) {
  return [
    { id: env.GUMROAD_PRODUCT_10, name: 'deal-score-10', credits: 10, lifetime: 0 },
    { id: env.GUMROAD_PRODUCT_30, name: 'deal-score-30', credits: 30, lifetime: 0 },
    { id: env.GUMROAD_PRODUCT_LIFE, name: 'deal-score-lifetime', credits: 0, lifetime: 1 },
  ].filter(p => p.id);
}
async function verifyLicense(env, key, onlyProductId) {
  for (const p of products(env)) {
    if (onlyProductId && p.id !== onlyProductId) continue;
    const body = new URLSearchParams({ product_id: p.id, license_key: key, increment_uses_count: 'false' });
    const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', body });
    if (!r.ok) continue;
    const j = await r.json().catch(() => null);
    if (j && j.success && j.purchase) return { product: p, purchase: j.purchase, key };
  }
  return null;
}
async function grantSale(env, user, v) {
  const pu = v.purchase;
  if (pu.refunded || pu.disputed || pu.chargebacked) return { ok: false, error: 'This purchase was refunded or disputed.' };
  const saleId = String(pu.sale_id || pu.id || '');
  if (!saleId) return { ok: false, error: 'Purchase not found.' };
  const ins = await env.DB.prepare('INSERT OR IGNORE INTO sales (sale_id, user_id, product, credits, created) VALUES (?, ?, ?, ?, ?)')
    .bind(saleId, user.id, v.product.name, v.product.lifetime ? -1 : v.product.credits, now()).run();
  if (!ins.meta.changes) {
    if (v.key) await env.DB.prepare('UPDATE sales SET license_key=? WHERE sale_id=? AND license_key IS NULL').bind(v.key, saleId).run();
    return { ok: false, already: true, error: 'This purchase has already been added to an account.' };
  }
  if (v.key) await env.DB.prepare('UPDATE sales SET license_key=?, checked=? WHERE sale_id=?').bind(v.key, now(), saleId).run();
  if (v.product.lifetime) {
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET lifetime=1 WHERE id=?').bind(user.id),
      env.DB.prepare('INSERT INTO ledger (user_id, reason, ref, created) VALUES (?, ?, ?, ?)').bind(user.id, 'lifetime', saleId, now()),
    ]);
  } else {
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET credits=credits+? WHERE id=?').bind(v.product.credits, user.id),
      env.DB.prepare('INSERT INTO ledger (user_id, delta_credits, reason, ref, created) VALUES (?, ?, ?, ?, ?)').bind(user.id, v.product.credits, 'purchase', saleId, now()),
    ]);
  }
  return { ok: true, product: v.product.name };
}

// Refund/chargeback check: re-verify recent sales with Gumroad (at most hourly per sale, for 120 days)
const RECHECK_EVERY = 3600, RECHECK_FOR = 120 * 24 * 3600;
async function recheckRefunds(env, user) {
  const t = now();
  const rows = await env.DB.prepare('SELECT sale_id, product, credits, license_key FROM sales WHERE user_id=? AND refunded=0 AND license_key IS NOT NULL AND created>? AND (checked IS NULL OR checked<?) LIMIT 5')
    .bind(user.id, t - RECHECK_FOR, t - RECHECK_EVERY).all();
  let changed = false;
  for (const s of rows.results || []) {
    const prod = products(env).find(p => p.name === s.product);
    if (!prod) continue;
    let v = null;
    try { v = await verifyLicense(env, s.license_key, prod.id); } catch (e) { continue; }
    if (!v) continue; // Gumroad unreachable or key not found: try again later
    const pu = v.purchase;
    if (pu.refunded || pu.chargebacked || pu.disputed) {
      const stmts = [env.DB.prepare('UPDATE sales SET refunded=1, checked=? WHERE sale_id=?').bind(t, s.sale_id)];
      if (prod.lifetime) {
        stmts.push(env.DB.prepare("UPDATE users SET lifetime=CASE WHEN EXISTS (SELECT 1 FROM sales WHERE user_id=? AND product='deal-score-lifetime' AND refunded=0 AND sale_id<>?) THEN 1 ELSE 0 END WHERE id=?").bind(user.id, s.sale_id, user.id));
        stmts.push(env.DB.prepare('INSERT INTO ledger (user_id, reason, ref, created) VALUES (?, ?, ?, ?)').bind(user.id, 'refund-lifetime', s.sale_id, t));
      } else {
        stmts.push(env.DB.prepare('UPDATE users SET credits=MAX(0, credits-?) WHERE id=?').bind(s.credits, user.id));
        stmts.push(env.DB.prepare('INSERT INTO ledger (user_id, delta_credits, reason, ref, created) VALUES (?, ?, ?, ?, ?)').bind(user.id, -s.credits, 'refund', s.sale_id, t));
      }
      await env.DB.batch(stmts);
      changed = true;
    } else {
      await env.DB.prepare('UPDATE sales SET checked=? WHERE sale_id=?').bind(t, s.sale_id).run();
    }
  }
  return changed ? await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first() : user;
}

// ---------- routes ----------
let PEPPER_CACHE = null;
async function pepper(env) {
  if (PEPPER_CACHE) return PEPPER_CACHE;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS config (k TEXT PRIMARY KEY, v TEXT NOT NULL)').run();
  await env.DB.prepare('INSERT OR IGNORE INTO config (k, v) VALUES (?, ?)').bind('pepper', randHex(32)).run();
  for (const sql of ['ALTER TABLE sales ADD COLUMN license_key TEXT', 'ALTER TABLE sales ADD COLUMN checked INTEGER']) {
    try { await env.DB.prepare(sql).run(); } catch (e) { /* column already exists */ }
  }
  const r = await env.DB.prepare('SELECT v FROM config WHERE k=?').bind('pepper').first();
  PEPPER_CACHE = r.v; return PEPPER_CACHE;
}

async function route(req, env) {
  env = { ...env, PEPPER: await pepper(env) };
  const url = new URL(req.url);
  const p = url.pathname;
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req, env) });
  const ip = req.headers.get('CF-Connecting-IP') || 'x';

  if (p === '/staging' || p === '/staging/') return new Response(STAGING_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } });
  if (p === '/api/health') return json(req, env, { ok: true });

  if (p === '/api/auth/start' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const email = cleanEmail(b.email);
    if (!email) return json(req, env, { error: 'Enter a valid email address.' }, 400);
    if (await limited(env, 'ip:' + ip, 20, 3600) || await limited(env, 'em:' + email, 5, 3600))
      return json(req, env, { error: 'Too many codes requested. Try again in an hour.' }, 429);
    const code = sixDigits();
    await env.DB.prepare('INSERT OR REPLACE INTO codes (email, code_hash, expires, tries, sent) VALUES (?, ?, ?, 0, ?)')
      .bind(email, await sha(env.PEPPER + ':c:' + email + ':' + code), now() + CODE_TTL, now()).run();
    const sent = await sendCode(env, email, code);
    if (!sent) return json(req, env, { error: "We couldn't send the email. Try again in a minute." }, 502);
    return json(req, env, { ok: true });
  }

  if (p === '/api/auth/verify' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const email = cleanEmail(b.email); const code = String(b.code || '').replace(/\D/g, '');
    if (!email || code.length !== 6) return json(req, env, { error: 'Enter the 6-digit code from the email.' }, 400);
    const row = await env.DB.prepare('SELECT * FROM codes WHERE email=?').bind(email).first();
    if (!row || row.expires < now()) return json(req, env, { error: 'That code has expired. Send a new one.' }, 400);
    if (row.tries >= 5) return json(req, env, { error: 'Too many tries. Send a new code.' }, 429);
    if (row.code_hash !== await sha(env.PEPPER + ':c:' + email + ':' + code)) {
      await env.DB.prepare('UPDATE codes SET tries=tries+1 WHERE email=?').bind(email).run();
      return json(req, env, { error: "That code doesn't match. Check the email and try again." }, 400);
    }
    await env.DB.prepare('DELETE FROM codes WHERE email=?').bind(email).run();
    const user = await getOrCreateUser(env, email);
    const tok = randHex(32);
    await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires) VALUES (?, ?, ?)').bind(await sha(env.PEPPER + ':s:' + tok), user.id, now() + SESSION_TTL).run();
    return json(req, env, { token: tok, account: account(user) });
  }

  // Gumroad Ping (Settings > Advanced > Ping endpoint). Not trusted on its own:
  // every ping is re-verified against Gumroad's license API before anything is granted.
  if (p === '/api/gumroad-ping' && req.method === 'POST') {
    const form = await req.formData().catch(() => null);
    if (!form) return new Response('ok');
    const key = form.get('license_key'); const email = cleanEmail(form.get('email')); const pid = form.get('product_id');
    if (!key || !email) return new Response('ok');
    const v = await verifyLicense(env, String(key), pid ? String(pid) : null);
    if (!v) return new Response('ok');
    const buyer = cleanEmail(v.purchase.email) || email;
    const user = await getOrCreateUser(env, buyer);
    await grantSale(env, user, v);
    return new Response('ok');
  }

  // everything below needs a login
  let user = await userFromAuth(req, env);
  if (!user) return json(req, env, { error: 'Please log in again.', login: true }, 401);
  if (p === '/api/me' || p === '/api/score') user = await recheckRefunds(env, user);

  if (p === '/api/me') {
    const deals = await env.DB.prepare('SELECT id, label, units, score, edits, created, updated FROM deals WHERE user_id=? ORDER BY updated DESC LIMIT 50').bind(user.id).all();
    const t = now();
    return json(req, env, { account: account(user), deals: deals.results.map(d => ({ ...d, reruns_left: rerunsLeft(d, t) })) });
  }

  if (p === '/api/logout' && req.method === 'POST') {
    const tok = (req.headers.get('Authorization') || '').slice(7).trim();
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha(env.PEPPER + ':s:' + tok)).run();
    return json(req, env, { ok: true });
  }

  if (p === '/api/redeem' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const key = String(b.license_key || '').trim();
    if (!/^[A-Za-z0-9-]{8,64}$/.test(key)) return json(req, env, { error: 'Enter the license key from your Gumroad receipt.' }, 400);
    if (await limited(env, 'rd:' + user.id, 10, 3600)) return json(req, env, { error: 'Too many tries. Try again in an hour.' }, 429);
    const v = await verifyLicense(env, key, null);
    if (!v) return json(req, env, { error: "That license key wasn't found. Copy it from your Gumroad receipt." }, 400);
    const g = await grantSale(env, user, v);
    const fresh = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first();
    return json(req, env, { ...g, account: account(fresh) }, g.ok || g.already ? 200 : 400);
  }

  if (p === '/api/score' && req.method === 'POST') {
    const b = await req.json().catch(() => ({}));
    const label = String(b.label || '').trim().slice(0, 120);
    if (label.length < 3) return json(req, env, { error: 'Give the property a name or address so you can come back to it.' }, 400);
    const { f, errs } = validate(b.inputs || {});
    if (errs.length) return json(req, env, { error: 'Check these numbers: ' + errs.join(', '), fields: errs }, 400);
    const res = score(f); const t = now();
    // Re-run of a saved property: free while label and units stay the same
    if (b.deal_id) {
      const d = await env.DB.prepare('SELECT * FROM deals WHERE id=? AND user_id=?').bind(String(b.deal_id), user.id).first();
      if (d && d.label.toLowerCase() === label.toLowerCase() && d.units === f.units && d.edits < MAX_EDITS && d.created + EDIT_WINDOW > t) {
        await env.DB.prepare('UPDATE deals SET inputs=?, score=?, edits=edits+1, updated=? WHERE id=?').bind(JSON.stringify(f), res.score, t, d.id).run();
        return json(req, env, { deal_id: d.id, charged: 'none', edit: true, reruns_left: rerunsLeft({ created: d.created, edits: d.edits + 1 }, t), ...res, account: account(user) });
      }
    }
    // New analysis: lifetime, then free, then paid credits
    let paid = null;
    if (user.lifetime) paid = 'lifetime';
    else {
      const a = await env.DB.prepare('UPDATE users SET free_left=free_left-1 WHERE id=? AND free_left>0').bind(user.id).run();
      if (a.meta.changes) paid = 'free';
      else {
        const c = await env.DB.prepare('UPDATE users SET credits=credits-1 WHERE id=? AND credits>0').bind(user.id).run();
        if (c.meta.changes) paid = 'credit';
      }
    }
    if (!paid) return json(req, env, { error: 'No analyses left.', out: true, account: account(user) }, 402);
    const id = randHex(12);
    await env.DB.batch([
      env.DB.prepare('INSERT INTO deals (id, user_id, label, units, inputs, score, paid_with, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id, user.id, label, f.units, JSON.stringify(f), res.score, paid, t, t),
      env.DB.prepare('INSERT INTO ledger (user_id, delta_free, delta_credits, reason, ref, created) VALUES (?, ?, ?, ?, ?, ?)').bind(user.id, paid === 'free' ? -1 : 0, paid === 'credit' ? -1 : 0, 'analysis', id, t),
    ]);
    const fresh = await env.DB.prepare('SELECT * FROM users WHERE id=?').bind(user.id).first();
    return json(req, env, { deal_id: id, charged: paid, edit: false, reruns_left: MAX_EDITS, ...res, account: account(fresh) });
  }

  if (p === '/api/deal' && req.method === 'GET') {
    const d = await env.DB.prepare('SELECT id, label, units, inputs, score, edits, created FROM deals WHERE id=? AND user_id=?').bind(url.searchParams.get('id') || '', user.id).first();
    if (!d) return json(req, env, { error: 'Not found.' }, 404);
    return json(req, env, { ...d, reruns_left: rerunsLeft(d, now()), inputs: JSON.parse(d.inputs) });
  }

  return json(req, env, { error: 'Not found.' }, 404);
}

export default {
  async fetch(req, env) {
    try { return await route(req, env); }
    catch (e) { return json(req, env, { error: 'Something went wrong. Try again.' }, 500); }
  },
};
