"use strict";
(function(){
var SEED={school:{name:'S.S Giants Public School',address:'Mathiyapur Chowk, Bhojpur',director:'Avinash Kumar',phones:'7079866794 | 9693103141'},plans:{'__cur':{ym:11,tm:12,
classes:[{n:'Play Group',reg:400,monthly:400,books:null},{n:'Nursery',reg:400,monthly:400,books:null},{n:'LKG',reg:400,monthly:400,books:null},{n:'UKG',reg:400,monthly:400,books:null},{n:'Class 1',reg:500,monthly:500,books:null},{n:'Class 2',reg:500,monthly:500,books:null},{n:'Class 3',reg:500,monthly:500,books:null},{n:'Class 4',reg:500,monthly:700,books:null},{n:'Class 5',reg:500,monthly:700,books:null},{n:'Class 6',reg:600,monthly:700,books:null},{n:'Class 7',reg:600,monthly:800,books:null},{n:'Class 8',reg:600,monthly:800,books:null}],
dress:[{id:'d1',name:'School Dress Single Dress',amount:900},{id:'d2',name:'Tie + Belt',amount:200},{id:'d3',name:'Lower + T-Shirt Sports Dress',amount:700},{id:'d4',name:'I-Card',amount:200}],
transport:[{id:'v1',name:'Devuwar',amount:500},{id:'v2',name:'Kushre',amount:500},{id:'v3',name:'Bardiha',amount:500},{id:'v4',name:'Kholpur',amount:400},{id:'v5',name:'Dihri',amount:500},{id:'v6',name:'Jamuaoo',amount:600},{id:'v7',name:'Jogta',amount:400},{id:'v8',name:'Jahanpur',amount:500},{id:'v9',name:'Ramdihal Tola',amount:400},{id:'v10',name:'Salempur',amount:500},{id:'v11',name:'Partapur',amount:300},{id:'v12',name:'Mathiyapur',amount:300},{id:'v13',name:'Cheta Tola',amount:400},{id:'v14',name:'Akhgaon Ban',amount:500},{id:'v15',name:'Jalpura',amount:500}]}}};
"use strict";
var $=function(s){return document.querySelector(s)};
function h(tag,attrs){
  var e=document.createElement(tag);attrs=attrs||{};
  Object.keys(attrs).forEach(function(k){
    var v=attrs[k];
    if(k==='class')e.className=v;
    else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
    else if(k==='value'){e.value=v}
    else if(v===true)e.setAttribute(k,'');
    else if(v!==false&&v!=null)e.setAttribute(k,v);
  });
  for(var i=2;i<arguments.length;i++){
    var c=arguments[i];if(c==null||c===false)continue;
    if(Array.isArray(c))c.forEach(function(x){if(x!=null)e.append(x.nodeType?x:document.createTextNode(String(x)))});
    else e.append(c.nodeType?c:document.createTextNode(String(c)));
  }
  return e;
}
function num(x){var n=Number(x);return isFinite(n)?n:0}
function money(n){return '₹'+num(n).toLocaleString('en-IN')}
function pad(n,w){return String(n).padStart(w||2,'0')}
/* ---- trusted clock: the server's time, not the phone's ---- */
var clockOff=0,clockWrong=false,clockSynced=false;
function nowMs(){return Date.now()+clockOff}
function nowD(){return new Date(nowMs())}
function syncClock(){
  var t0=Date.now();
  return fetch(location.href.split('#')[0].split('?')[0],{method:'HEAD',cache:'no-store'}).then(function(r){
    var t1=Date.now(),sv=Date.parse(r.headers.get('Date')||'');
    if(!isFinite(sv))throw new Error('nodate');
    clockOff=sv+500-(t0+t1)/2;clockSynced=true;clockWrong=Math.abs(clockOff)>120000;window.dispatchEvent(new Event('clocksync'));
    try{localStorage.setItem('fd-off',String(clockOff))}catch(e){}
  }).catch(function(){try{var o=Number(localStorage.getItem('fd-off'));if(isFinite(o)&&!clockSynced)clockOff=o}catch(e){}});
}
var clockReady=Promise.race([syncClock(),new Promise(function(r){setTimeout(r,1200)})]);
setInterval(function(){syncClock().then(showClockWarn)},300000);
function showClockWarn(){var w=document.getElementById('clockwarn');
  if(!clockWrong){if(w)w.remove();return}
  if(!w){w=document.createElement('div');w.id='clockwarn';w.className='msg bad';w.setAttribute('role','alert');document.body.insertBefore(w,document.body.firstChild)}
  w.textContent='Your phone\'s date or time is wrong. The app is using the correct time from the server. Please turn on Automatic date & time in your phone Settings.'}
function today(){var d=nowD();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function fmtDate(s){if(!s)return '';var p=String(s).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:s}
function fmtTime(iso){try{var d=new Date(iso);return pad(d.getHours())+':'+pad(d.getMinutes())}catch(e){return ''}}
function clone(o){return JSON.parse(JSON.stringify(o==null?null:o))}
function newCode(){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(6);crypto.getRandomValues(b);return Array.prototype.map.call(b,function(x){return a[x%a.length]}).join('')}
function newId(){var a='abcdefghijkmnpqrstuvwxyz23456789',b=new Uint8Array(10);crypto.getRandomValues(b);return Array.prototype.map.call(b,function(x){return a[x%a.length]}).join('')}
function norm(s){return String(s==null?'':s).toLowerCase().replace(/\s+/g,' ').trim()}
var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function curSession(){return String(nowD().getFullYear())}
function nextSession(s){return String(parseInt(s.slice(0,4),10)+1)}
function mkeys(s){var y=parseInt(s.slice(0,4),10),a=[],st=String(s).length>4?3:0;for(var i=0;i<12;i++){var m=(st+i)%12;a.push((y+(st+i>=12?1:0))+'-'+pad(m+1))}return a}
function curMonthKey(){var d=nowD();return d.getFullYear()+'-'+pad(d.getMonth()+1)}
function mname(k){return MN[parseInt(k.slice(5),10)-1]}
function elapsed(s){var y=parseInt(s.slice(0,4),10),d=nowD(),st=String(s).length>4?3:0;var n=(d.getFullYear()-y)*12+(d.getMonth()-st)+1;return Math.max(0,Math.min(12,n))}
function normEmail(x){var e=String(x||'').trim().toLowerCase();return /^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(e)?e:''}
function normPhone(x){var d=String(x||'').replace(/[^\d+]/g,'');if(!d)return '';var p=d.charAt(0)==='+';d=d.replace(/\D/g,'');if(!p){if(d.length===10)d='91'+d;else if(d.length===11&&d[0]==='0')d='91'+d.slice(1)}if(d.length<11||d.length>15)return '';return '+'+d}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function copyText(text,btn){var old=btn.textContent;function done(){btn.textContent='Copied';setTimeout(function(){btn.textContent=old},1500)}
  try{navigator.clipboard.writeText(text).then(done,function(){btn.textContent='Copy failed'})}catch(e){btn.textContent='Copy failed'}}
function sure(btn,label,fn){if(btn.dataset.sure!=='1'){btn.dataset.sure='1';btn.dataset.old=btn.textContent;btn.textContent=label;setTimeout(function(){if(btn.dataset.sure==='1'){btn.dataset.sure='';btn.textContent=btn.dataset.old}},5000);return}fn()}

/* ---------- fee maths (shared by teacher and parent views) ---------- */
function calc(cfg,sess){
  cfg=cfg||{};var L=cfg.lines||{};var mode=cfg.mode==='yearly'?'yearly':'monthly';
  var ym=num(L.ym)||11,tm=num(L.tm)||12;
  var reg=num(L.reg),books=num(L.books),monthly=num(L.monthly),tr=num(L.transport);
  var dress=(L.dress||[]).reduce(function(a,d){return a+num(d.amount)},0);
  var mk0=mkeys(sess),si=Math.max(mk0.indexOf(cfg.startMonth),0),nm=12-si,tmEff=Math.max(tm-si,0);
  var full=cfg.kind==='old'&&mode==='monthly'&&!cfg.admitted,earlier=0;
  if(full){earlier=(monthly+tr)*si;nm=12;tmEff=tm}
  var tuition=mode==='yearly'?monthly*ym:monthly*nm,transport=tr*tmEff,disc=num(cfg.discount);
  var total=Math.max(reg+books+dress+tuition+transport-disc,0);
  var pays=(cfg.payments||[]).filter(function(p){return !p.void});
  var paid=pays.reduce(function(a,p){return a+num(p.amount)},0);
  var md=(mode==='monthly'?monthly:0)+tr,mpaid={};
  pays.forEach(function(p){if(p.alloc){Object.keys(p.alloc).forEach(function(m){mpaid[m]=(mpaid[m]||0)+num(p.alloc[m])})}else{(p.months||[]).forEach(function(m){mpaid[m]=Math.max(mpaid[m]||0,md||1)})}});
  var months={};Object.keys(mpaid).forEach(function(m){if(md>0?mpaid[m]>=md:mpaid[m]>0)months[m]=1});
  var el=elapsed(sess),dueNow=0;
  if(el>0){var must=reg+books+dress-disc+(mode==='yearly'?tuition:monthly*Math.max(el-si,0))+tr*Math.min(Math.max(el-si,0),tmEff);dueNow=Math.max(must-paid,0)}
  return {configured:!!cfg.lines,mode:mode,reg:reg,books:books,dress:dress,monthly:monthly,tr:tr,tuition:tuition,transport:transport,disc:disc,total:total,paid:paid+earlier,due:total-paid-earlier,earlier:earlier,earlyTxt:si>0?mname(mk0[0])+(si>1?' to '+mname(mk0[si-1]):''):'',months:months,mpaid:mpaid,md:md,kind:cfg.kind||'',admitted:!!cfg.admitted,start:mk0[si],si:si,nm:nm,tmEff:tmEff,dueNow:dueNow,pays:pays,ym:ym,tm:tm,L:L}
}
function statusOf(c){
  if(!c.configured)return ['Fee not set','p-warn'];
  if(c.due<=0)return ['Fully paid','p-ok'];
  if(c.dueNow>0)return ['Due now '+money(c.dueNow),'p-bad'];
  return ['Payment done this month ✓','p-ok'];
}
function tileSet(c){return h('div',{class:'tiles'},h('div',{class:'tile t0'},h('b',{},money(c.total)),h('span',{},'Total fee')),h('div',{class:'tile t1'},h('b',{},money(c.paid)),h('span',{},'Paid')),h('div',{class:'tile '+(c.dueNow>0?'t2':'t1')},h('b',{},money(c.dueNow)),h('span',{},'Due now')))}
function laterNote(c){var later=Math.max(c.due-c.dueNow,0);return c.configured&&later>0?h('div',{class:'sub',style:'margin:-2px 0 8px'},'Rest of the session (not due yet): '+money(later)):h('span')}
function lineTable(c){
  var L=c.L,rows=[];
  if(c.reg)rows.push(['Registration (one time)',c.reg]);
  if(c.books)rows.push(['Books',c.books]);
  (L.dress||[]).forEach(function(d){rows.push(['Dress: '+d.name,num(d.amount)])});
  if(c.monthly)rows.push([c.mode==='yearly'?'Yearly fee ('+c.ym+' months × '+money(c.monthly)+')':'Monthly fee ('+c.nm+' months × '+money(c.monthly)+')',c.tuition]);
  if(c.tr)rows.push(['Transport'+(L.village?' – '+L.village:'')+' ('+c.tmEff+' months × '+money(c.tr)+')',c.transport]);
  if(c.disc)rows.push(['Discount',-c.disc]);
  var tb=h('tbody');
  rows.forEach(function(r){tb.append(h('tr',{},h('td',{},r[0]),h('td',{class:'num'},r[1]<0?'− '+money(-r[1]):money(r[1]))))});
  tb.append(h('tr',{class:'tot'},h('td',{},'Total fee'),h('td',{class:'num'},money(c.total))));
  return h('div',{class:'scroll'},h('table',{},tb));
}
function monthGrid(sess,c){
  if(!c.configured)return null;
  if(c.mode==='yearly'&&!c.tr)return h('div',{class:'sub'},'Yearly payment: '+(c.due<=0?'Fully paid.':'Pending '+money(c.due)));
  var cur=curMonthKey(),g=h('div',{class:'mgrid'});
  mkeys(sess).forEach(function(k){
    var cls,txt;
    var mp=num(c.mpaid[k]),left=Math.max(c.md-mp,0);
    if(k<c.start&&!mp){cls='m-na';txt=c.kind==='old'&&!c.admitted?'Paid earlier':'Before admission'}
    else if(c.months[k]){cls='m-ok';txt='Paid ✓'}
    else if(mp>0){cls='m-part';txt=money(mp)+' paid · '+money(left)+' pending'}
    else if(k<cur){cls='m-bad';txt=c.md?money(c.md)+' pending':'Pending'}
    else if(k===cur){cls='m-now';txt='This month'}
    else{cls='m-future';txt='Upcoming'}
    g.append(h('div',{class:'mchip '+cls},h('small',{},mname(k)),h('span',{},txt)));
  });
  return h('div',{},h('div',{class:'sub'},'Month-wise status'),g);
}
function admissionInfo(c,pays){
  var yearly=c.mode==='yearly',one=Math.max(c.reg+c.books+c.dress+(yearly?c.tuition:0)-c.disc,0),op=0,items=[];
  function monthPart(p){return p.alloc?Object.keys(p.alloc).reduce(function(s,k){return s+num(p.alloc[k])},0):(p.months||[]).length*c.md}
  (pays||[]).forEach(function(p){var x=Math.max(num(p.amount)-monthPart(p),0);if(x>0){op+=x;items.push({date:p.date,mode:p.mode,amt:x})}});
  return {one:one,paid:Math.min(op,one),left:Math.max(one-op,0),items:items};
}
function monthCards(sess,c){
  if(!c.configured)return null;
  var cur=curMonthKey(),box=h('div',{class:'mlist'}),pays=c.pays||[],yearly=c.mode==='yearly';
  function monthPart(p){return p.alloc?Object.keys(p.alloc).reduce(function(s,k){return s+num(p.alloc[k])},0):(p.months||[]).length*c.md}
  function lines(items){return items.map(function(x){return h('div',{class:'mp'},h('span',{},fmtDate(x.date)),h('span',{},x.mode||''),h('b',{},money(x.amt)))})}
  function card(title,state,pill,fee,paid,due,items,tag){
    return h('div',{class:'mcard '+state},h('div',{class:'mh'},h('b',{},title),tag?h('i',{},tag):null,h('span',{class:'mpill'},pill)),
      h('div',{class:'mnums'},h('span',{},'Fee ',h('b',{},money(fee))),h('span',{},'Paid ',h('b',{class:'g'},money(paid))),h('span',{},'Due ',h('b',{class:due>0?'r':'g'},money(due)))),
      items.length?h('div',{class:'mpl'},lines(items)):null)}
  var ai=admissionInfo(c,pays),one=ai.one,op=ai.paid,ol=ai.left,admBox=null;
  if(one>0){
    var pn={};pays.forEach(function(p){(p.heads||[]).forEach(function(n){pn[n]=1})});
    var hd=[['Registration',c.reg],['Books',c.books]];((c.L||{}).dress||[]).forEach(function(d){if(num(d.amount)>0)hd.push(['Dress: '+d.name,num(d.amount)])});
    if(yearly)hd.push(['Yearly fee ('+c.ym+' months)',c.tuition]);
    var rows=hd.filter(function(x){return x[1]>0}).map(function(x){var nm0=x[0].indexOf('Yearly fee')===0?'Yearly fee':x[0];var ok=ol<=0||pn[nm0]||(/^Dress: /.test(nm0)&&pn['Dress']);
      return h('div',{class:'hrow '+(ok?'hok':'hdue')},h('span',{class:'htick'},ok?'✓':'•'),h('span',{class:'hname'},x[0]),h('b',{},money(x[1])),h('span',{class:'hst'},ok?'Paid':'Due'))});
    if(c.disc>0)rows.push(h('div',{class:'hrow'},h('span',{class:'htick'},'–'),h('span',{class:'hname'},'Discount'),h('b',{},'- '+money(c.disc)),h('span',{class:'hst'})));
    admBox=h('div',{class:'mcard admfull one '+(ol<=0?'ok':op>0?'part':'bad')},
      h('div',{class:'mh'},h('b',{},yearly?'Admission fee + yearly fee':'Admission fee'),h('span',{class:'mpill'},ol<=0?'All paid ✓':'Due '+money(ol))),
      h('div',{class:'hlist'},rows),
      h('div',{class:'mnums'},h('span',{},'Total ',h('b',{},money(one))),h('span',{},'Paid ',h('b',{class:'g'},money(op))),h('span',{},'Due ',h('b',{class:ol>0?'r':'g'},money(ol)))),
      ai.items.length?h('div',{class:'mpl'},lines(ai.items)):null);
  }
  if(!(yearly&&!c.tr)){
    var early=[];
    mkeys(sess).forEach(function(k){
      var mp=num(c.mpaid[k]),left=Math.max(c.md-mp,0);
      if(k<c.start&&!mp){early.push(k);return}
      var items=pays.filter(function(p){return p.alloc?num(p.alloc[k])>0:(p.months||[]).indexOf(k)>=0}).map(function(p){return {date:p.date,mode:p.mode,amt:p.alloc?num(p.alloc[k]):c.md}});
      var isCur=k===cur,state,pill;
      if(c.months[k]){state='ok';pill='Payment done ✓'}
      else if(mp>0){state='part';pill='Due '+money(left)}
      else if(k<=cur){state='bad';pill='Due '+money(left)}
      else return;
      box.append(card(mname(k)+' '+k.slice(0,4),state+(isCur?' cur':''),pill,c.md,mp,left,items,isCur?'This month':''));
    });
    if(early.length&&!(c.kind==='old'&&!c.admitted))box.insertBefore(h('div',{class:'mearly'},mname(early[0])+(early.length>1?' to '+mname(early[early.length-1]):'')+': '+(c.kind==='old'&&!c.admitted?'paid earlier (before this app)':'before admission')),box.firstChild);
  }
  return h('div',{},admBox?h('div',{class:'sub',style:'margin-top:10px'},'Admission fee (paid at admission time)'):null,admBox,h('div',{class:'sub',style:'margin-top:12px'},'Month-wise fee'),box);
}
function paymentsTable(c,extra){
  if(!c.L||!(c.pays.length||(c.allPays&&c.allPays.length)))return h('div',{class:'empty'},'No fee has been paid in this session yet.');
  var tb=h('tbody');
  (c.allPays||c.pays).slice().sort(function(a,b){return (a.date||'').localeCompare(b.date||'')||(a.ts||'').localeCompare(b.ts||'')}).forEach(function(p){
    var cl=p.void?'void':'';
    var heads=(p.heads||[]).join(', ');
    var ms=(p.months||[]).map(mname).join(', ');
    tb.append(h('tr',{},
      h('td',{class:cl},fmtDate(p.date)+(p.ts?' '+fmtTime(p.ts):'')),
      h('td',{class:'num '+cl},money(p.amount)),
      h('td',{class:cl},[heads,ms].filter(Boolean).join(' · ')+(p.mode?' · '+p.mode:'')+(p.note?' · '+p.note:'')),
      h('td',{class:cl},p.receipt||''),
      extra?h('td',{},extra(p)):null));
  });
  return h('div',{class:'scroll'},h('table',{},h('thead',{},h('tr',{},['Date','Amount','Details','Receipt',extra?'':null].filter(function(x){return x!=null}).map(function(x,i){return h('th',{class:i===1?'num':''},x)}))),tb));
}

/* ---------- look: icons, colours ---------- */
var ICONS={list:'<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
 plan:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
 kids:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'};
function ico(k){var s=document.createElement('span');s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[k]||'')+'</svg>';return s.firstChild}
var AVC=['#4338ca','#0e8fa6','#e0475b','#d97706','#7c3aed','#059669','#db2777','#2563eb'];
function avColor(n){var x=0,s=String(n||'?');for(var i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))>>>0;return AVC[x%AVC.length]}
var pdfLoading=null;
function ensurePdf(){if(window.jspdf)return Promise.resolve();if(pdfLoading)return pdfLoading;
  pdfLoading=new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=function(){pdfLoading=null;no(new Error('pdf-lib'))};document.head.appendChild(s)});return pdfLoading}

/* ---------- receipt as PDF ---------- */
function wrapText(ctx,text,maxW){var words=String(text).split(' '),lines=[],cur='';words.forEach(function(w){var t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t});if(cur)lines.push(cur);return lines}
async function receiptPdf(st,sess,p,school,cfg){
  await ensurePdf();if(!window.jspdf)throw new Error('pdf-lib');
  try{await document.fonts.load('700 30px Mukta');await document.fonts.load('400 24px Mukta')}catch(e){}
  var W=1260,H=888,cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);
  x.strokeStyle='#2b4acb';x.lineWidth=6;x.strokeRect(14,14,W-28,H-28);
  x.fillStyle='#2b4acb';x.fillRect(14,14,W-28,120);
  x.fillStyle='#fff';x.textAlign='center';x.font='700 44px Mukta, sans-serif';x.fillText(school.name||'School',W/2,70);
  x.font='400 24px Mukta, sans-serif';x.fillText([school.address,school.phones].filter(Boolean).join('  |  '),W/2,112);
  x.fillStyle='#1d2540';x.textAlign='left';x.font='700 32px Mukta, sans-serif';x.fillText('Fee Receipt',50,185);
  x.font='400 26px Mukta, sans-serif';x.textAlign='right';
  x.fillText('Receipt no: '+(p.receipt||'-'),W-50,180);
  x.fillText('Date: '+fmtDate(p.date)+(p.ts?'   Time: '+fmtTime(p.ts):''),W-50,215);
  x.textAlign='left';
  var y=260,lh=44;
  function row(k,v){x.fillStyle='#5d6580';x.font='400 24px Mukta, sans-serif';x.fillText(k,50,y);x.fillStyle='#1d2540';x.font='700 28px Mukta, sans-serif';
    var ls=wrapText(x,v,W-420);ls.forEach(function(t,i){x.fillText(t,330,y+i*34)});y+=lh+(ls.length-1)*34}
  row('Student',st.name);row('Father\'s name',st.father||'-');row('Class / Roll',''+(st.cls||'-')+'  / Roll '+(st.roll||'-'));row('Session',sess);
  var det=[(p.heads||[]).join(', '),(p.months||[]).map(mname).join(', ')].filter(Boolean).join(' – ');
  if(det)row('For',det);
  row('Payment mode',p.mode||'-');
  x.fillStyle='#e8edff';x.fillRect(50,y-8,W-100,76);x.fillStyle='#1d2540';x.font='700 40px Mukta, sans-serif';x.fillText('Amount paid:  ₹'+num(p.amount).toLocaleString('en-IN'),70,y+44);
  y+=110;
  x.font='400 26px Mukta, sans-serif';x.fillStyle='#1d2540';
  if(p.total!=null)x.fillText('Total fee for session: ₹'+num(p.total).toLocaleString('en-IN')+'      Paid so far: ₹'+num(num(p.total)-num(p.balance)).toLocaleString('en-IN')+'      Pending: ₹'+Math.max(num(p.balance),0).toLocaleString('en-IN'),50,y);
  x.fillStyle='#5d6580';x.font='400 22px Mukta, sans-serif';x.textAlign='center';x.fillText('Thank you · This receipt was generated by Fee Diary',W/2,H-40);
  var doc=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a5'});
  doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,148);
  return doc.output('arraybuffer');
}
function feeCardText(st,sess,school,p){
  var sch=school||{},cfg=(st.sessions||{})[sess]||null,c=calc(cfg,sess),LN='━━━━━━━━━━━━━━━━';
  var L=[LN,'*'+(sch.name||'School')+'*'];
  if(sch.address)L.push(sch.address);
  if(sch.director)L.push('Director: '+sch.director);
  if(sch.phones)L.push('Phone: '+sch.phones);
  L.push(LN,p?'*FEE RECEIPT '+(p.receipt||'')+'*':'*FEE CARD*','Session '+sess+' · '+fmtDate(today()),LN,
    '*Student:* '+(st.name||''));
  if(st.father)L.push('*Father:* '+st.father);
  L.push('*Class:* '+(st.cls||'-')+(st.roll?'  |  *Roll:* '+st.roll:''));
  if(p){L.push(LN,'*Payment received*','Date: '+fmtDate(p.date),'Mode: '+(p.mode||'-'));
    var det=[(p.heads||[]).join(', '),(p.months||[]).map(mname).join(', ')].filter(Boolean).join(' – ');if(det)L.push('For: '+det);
    L.push('*Amount paid: '+money(p.amount)+'*')}
  if(!c.configured){L.push(LN,'Fee details are not set yet.',LN,'Thank you');return L.join('\n')}
  L.push(LN,'*Fee details*');
  var yearly=c.mode==='yearly',ai=admissionInfo(c,c.pays),one=ai.one;
  if(one>0){
    var pn={};c.pays.forEach(function(q){(q.heads||[]).forEach(function(n){pn[n]=1})});
    L.push('_Admission fee_');
    var hd=[['Registration',c.reg],['Books',c.books]];((c.L||{}).dress||[]).forEach(function(d){if(num(d.amount)>0)hd.push(['Dress: '+d.name,num(d.amount)])});
    if(yearly)hd.push(['Yearly fee',c.tuition]);
    hd.filter(function(x){return x[1]>0}).forEach(function(x){var ok=ai.left<=0||pn[x[0]]||(/^Dress: /.test(x[0])&&pn['Dress']);L.push((ok?'✅ ':'🔴 ')+x[0]+': '+money(x[1])+(ok?' – Paid':' – Due'))});
    if(c.disc>0)L.push('Discount: -'+money(c.disc));
    L.push(ai.left<=0?'✅ Admission fee: *All paid*':'🔴 Admission fee due: *'+money(ai.left)+'*')}
  if(!(yearly&&!c.tr)){
    var cur=curMonthKey(),ml=[];
    mkeys(sess).forEach(function(k){
      var mp=num(c.mpaid[k]),left=Math.max(c.md-mp,0);
      if(k<c.start&&!mp)return;
      var nm=mname(k)+' '+k.slice(0,4);
      if(c.months[k])ml.push('✅ '+nm+': Paid '+money(mp));
      else if(mp>0&&k<=cur)ml.push('🟠 '+nm+': Paid '+money(mp)+', *Due '+money(left)+'*');
      else if(k<=cur)ml.push('🔴 '+nm+': *Due '+money(left)+'*');
    });
    if(ml.length)L.push('_Monthly fee_'),ml.forEach(function(x){L.push(x)})}
  L.push(LN,'Total fee: '+money(c.total),'Paid: '+money(c.paid),(c.dueNow>0?'🔴 *Due now: '+money(c.dueNow)+'*':'✅ *Due now: ₹0 – all clear*'),LN,'See the colourful fee card anytime (login with your Gmail):',location.origin+location.pathname,'Thank you');
  return L.join('\n');
}
function waText(st,sess,p,school){return feeCardText(st,sess,school,p)}
/* colourful fee card as a picture (PNG) */
function feeCardCanvas(st,sess,school,p){
  var sch=school||{},cfg=(st.sessions||{})[sess]||null,c=calc(cfg,sess),W=900,F='Inter, Mukta, sans-serif';
  var G='#16a34a',GB='#dcfce7',R='#dc2626',RB='#fee2e2',O='#d97706',OB='#fef3c7',IN='#1e1b4b',MU='#64748b';
  var yearly=c.mode==='yearly',adm=[],ml=[],ai=null;
  if(c.configured){ai=admissionInfo(c,c.pays);
    if(ai.one>0){var pn={};c.pays.forEach(function(q){(q.heads||[]).forEach(function(n){pn[n]=1})});
      var hd=[['Registration',c.reg],['Books',c.books]];((c.L||{}).dress||[]).forEach(function(d){if(num(d.amount)>0)hd.push(['Dress: '+d.name,num(d.amount)])});if(yearly)hd.push(['Yearly fee',c.tuition]);
      hd.filter(function(x){return x[1]>0}).forEach(function(x){var ok=ai.left<=0||pn[x[0]]||(/^Dress: /.test(x[0])&&pn['Dress']);adm.push([x[0],money(x[1]),ok?'Paid':'Due',ok?0:2])})}
    if(!(yearly&&!c.tr)){var cur=curMonthKey();mkeys(sess).forEach(function(k){var mp=num(c.mpaid[k]),left=Math.max(c.md-mp,0);if(k<c.start&&!mp)return;var nm=mname(k)+' '+k.slice(0,4);
      if(c.months[k])ml.push([nm,'Fee '+money(c.md),'Paid ✓',0]);else if(mp>0&&k<=cur)ml.push([nm,'Paid '+money(mp),'Due '+money(left),1]);else if(k<=cur)ml.push([nm,'Fee '+money(c.md),'Due '+money(left),2])})}}
  var cv=document.createElement('canvas'),x=cv.getContext('2d');
  function rr(a,b,w,h2,r,f){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h2,r);x.arcTo(a+w,b+h2,a,b+h2,r);x.arcTo(a,b+h2,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();x.fillStyle=f;x.fill()}
  function T(t,a,b,sz,wt,col,al){x.font=wt+' '+sz+'px '+F;x.fillStyle=col;x.textAlign=al||'left';x.fillText(t,a,b)}
  function draw(dry){
    var y=0;
    if(!dry){var g=x.createLinearGradient(0,0,W,260);g.addColorStop(0,'#4338ca');g.addColorStop(1,'#7c3aed');x.fillStyle=g;x.fillRect(0,0,W,250)}
    if(!dry){T(sch.name||'School',W/2,78,46,700,'#fff','center');
      if(sch.address)T(sch.address,W/2,118,25,400,'#e0e7ff','center');
      if(sch.director)T('Director: '+sch.director,W/2,166,27,600,'#fff','center');
      if(sch.phones)T('Phone: '+sch.phones,W/2,206,25,400,'#e0e7ff','center')}
    y=250+34;
    if(!dry){rr(40,y,820,64,32,p?'#0ea5e9':'#f59e0b');T((p?'FEE RECEIPT '+(p.receipt||''):'FEE CARD')+'   ·   Session '+sess+'   ·   '+fmtDate(today()),W/2,y+42,26,700,'#fff','center')}
    y+=64+24;
    if(!dry){rr(40,y,820,138,22,'#eef2ff');T(st.name||'',64,y+52,40,700,IN);T((st.father?'Father: '+st.father+'     ':'')+(st.cls||'-')+(st.roll?'     Roll: '+st.roll:''),64,y+100,26,400,MU)}
    y+=138+24;
    if(p){if(!dry){rr(40,y,820,120,22,'#e0f2fe');T('Payment received',64,y+42,24,600,MU);T(money(p.amount),64,y+96,50,700,'#0369a1');
        T(fmtDate(p.date)+' · '+(p.mode||'-'),W-64,y+96,26,600,IN,'right')}y+=120+24}
    if(!c.configured){if(!dry)T('Fee details are not set yet.',W/2,y+40,28,600,MU,'center');y+=90}
    else{
      function section(title,rows,col){
        if(!rows.length)return;if(!dry)T(title,48,y+30,28,700,IN);y+=48;
        rows.forEach(function(r){var st2=r[3]===0?[GB,G]:r[3]===1?[OB,O]:[RB,R];
          if(!dry){rr(40,y,820,78,18,st2[0]);T(r[0],64,y+36,28,700,IN);T(r[1],64,y+64,22,400,MU);T(r[2],W-64,y+50,30,700,st2[1],'right')}y+=78+12});y+=12}
      section('Admission fee',adm.concat(c.disc>0?[['Discount','','- '+money(c.disc),0]]:[]),0);
      if(ai&&ai.one>0&&!dry){}
      section('Monthly fee',ml,0);
      var bw=262,gap=17,tt=[['Total fee',money(c.total),'#e0e7ff','#3730a3'],['Paid',money(c.paid),GB,G],['Due now',money(c.dueNow),c.dueNow>0?RB:GB,c.dueNow>0?R:G]];
      if(!dry)tt.forEach(function(b,i){var bx=40+i*(bw+gap);rr(bx,y,bw,120,20,b[2]);T(b[0],bx+bw/2,y+40,24,600,MU,'center');T(b[1],bx+bw/2,y+90,38,700,b[3],'center')});
      y+=120+24}
    if(!dry)T('Thank you · '+(sch.name||''),W/2,y+30,24,600,MU,'center');y+=70;return y}
  var H=draw(true);cv.width=W;cv.height=H;x.fillStyle='#f8fafc';x.fillRect(0,0,W,H);draw(false);return cv;
}
function feeCardSend(st,sess,school,btn,say,p){
  var old=btn.textContent;btn.disabled=true;btn.textContent='Making card…';
  function done(){btn.disabled=false;btn.textContent=old}
  try{var cv=feeCardCanvas(st,sess,school,p);
    cv.toBlob(function(b){
      var name='fee-card-'+String(st.name||'student').replace(/[^A-Za-z0-9]/g,'')+'.png',f=null;
      try{f=new File([b],name,{type:'image/png'})}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){
        navigator.share({files:[f],title:'Fee card',text:(st.name||'')+' · Fee card'}).then(function(){say('Card shared.')},function(e){if(e&&e.name!=='AbortError')say('Could not share the card.')}).then(done)}
      else{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);say('Card picture saved. Open WhatsApp and attach it from your gallery.');done()}
    },'image/png')}catch(e){say('Could not make the card.');done()}
}
function waLink(phone,text){var d=String(phone||'').replace(/\D/g,'');if(d.length===10)d='91'+d;if(d.length<11)return null;return 'https://wa.me/'+d+'?text='+encodeURIComponent(text)}

var db=null,app=$('#app'),sheetRoot=$('#sheet-root'),tickers=[];
function setRole(t){$('#role-sub').textContent=t.sub;var c=$('#role-chip');if(t.chip){c.hidden=false;c.textContent=t.chip}else c.hidden=true}
function setSchool(n){if(n){$('#school-name').textContent=n;try{document.title=n+' – Fee Diary'}catch(e){}}}
var STD=['Play Group','Nursery','LKG','UKG'].concat([1,2,3,4,5,6,7,8,9,10,11,12].map(function(n){return 'Class '+n}));
function clsRank(n){var i=STD.indexOf(n);return i<0?100:i}
function sortCls(l){return l.map(function(x,i){return [x,i]}).sort(function(p,q){var a=clsRank(typeof p[0]==='string'?p[0]:p[0].n),b=clsRank(typeof q[0]==='string'?q[0]:q[0].n);return a-b||p[1]-q[1]}).map(function(p){return p[0]})}
function todayLine(){var d=nowD(),t='';try{t=d.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}catch(e){t=today().slice(0,7)}
  var vb=h('button',{class:'small',style:'margin-left:8px;padding:2px 8px;font-size:.72rem',title:'Tap to reload the newest version',onclick:function(){vb.textContent='Updating...';var done=function(){location.reload()};try{(navigator.serviceWorker?navigator.serviceWorker.getRegistrations():Promise.resolve([])).then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}).then(function(){return window.caches?caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}):0}).then(done,done)}catch(e){done()}}},'v10 · Update');
  return h('div',{class:'todaybar'},h('b',{},'Today: '+t),h('span',{},'Current session '+curSession()),vb)}
function downloadFile(name,data){var t=/\.pdf$/.test(name)?'application/pdf':/\.json$/.test(name)?'application/json':'text/csv';var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:t}));a.download=name;document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
function receiptDownload(st,sess,p,school,cfg,btn,say){
  var old=btn.textContent;btn.disabled=true;btn.textContent='Preparing…';
  receiptPdf(st,sess,p,school,cfg).then(function(buf){downloadFile('receipt-'+String(p.receipt||'x').replace(/[^A-Za-z0-9-]/g,'')+'-'+(st.roll||'x')+'.pdf',buf);say('Receipt downloaded.')},
    function(e){say('Could not create the receipt'+(e&&e.message==='pdf-lib'?' (PDF tool did not load, check internet)':'')+'.')}).then(function(){btn.disabled=false;btn.textContent=old});
}
/* live clock: server-corrected, not the phone's own clock */
(function(){
  var el=$('#clock'),lastDay=today();
  function tick(){
    var d=nowD(),ds='',ts='';
    try{ds=d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});ts=d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}
    catch(e){ds=today();ts=pad(d.getHours())+':'+pad(d.getMinutes())}
    el.textContent='';el.append(h('b',{},ts),ds);
    if(today()!==lastDay){lastDay=today();tickers.forEach(function(f){try{f()}catch(e){}})}
  }
  tick();setInterval(tick,5000);window.addEventListener('clocksync',tick);
})();

/* ================= TEACHER ================= */
function teacherView(myId,u){
  setRole({sub:'Teacher view: collect fees, list, accounts and receipts',chip:'Teacher'});
  var S={settings:{},pub:{},students:{},archive:{},links:{},claims:{},pv:{}};
  var tab='list',filter={q:'',cls:'',roll:'',session:curSession()},openId=null,openSess=null,sheetEls={},planDraft=null,planSess=null;
  var msg=h('div',{class:'msg',hidden:true}),nav=h('div',{class:'bnav'}),main=h('div'),loaded={};
  app.append(msg,main);document.body.append(nav);
  var TABS=[['list','Students'],['plan','Fee list'],['more','More']];
  function renderNav(){
    nav.textContent='';
    var last=S.settings.lastBackup,bkDue=loaded.settings&&(!last||String(last).slice(0,7)!==today().slice(0,7));
    TABS.forEach(function(t){
      var n=(t[0]==='more'&&bkDue)?'!':0;
      var on=tab===t[0]||(t[0]==='more'&&['arc','log','bk'].indexOf(tab)>=0);
      nav.append(h('button',{class:on?'on':'',onclick:function(){tab=t[0];renderNav();renderTab(true)}},ico(t[0]),h('span',{},t[1]),n?h('span',{class:'badge'},n):null));
    });
  }
  function note(t,bad){msg.hidden=false;msg.className='msg'+(bad?' bad':'');msg.textContent=t;clearTimeout(note.t);note.t=setTimeout(function(){msg.hidden=true},6000)}
  var timer=setTimeout(function(){if(!(loaded.students))note('Data has not arrived yet. Check internet and keep the page open.',true)},10000);
  function plans(){return S.pub.plans||{}}
  function school(){return S.pub.school||{}}
  function sessionList(){var s={};s[curSession()]=1;Object.keys(plans()).forEach(function(k){s[k]=1});Object.keys(S.students).forEach(function(id){Object.keys(S.students[id].sessions||{}).forEach(function(k){s[k]=1})});return Object.keys(s).sort().reverse()}
  function classList(){var l=[],seen={};var ks=Object.keys(plans()).sort().reverse();ks.forEach(function(k){(plans()[k].classes||[]).forEach(function(c){if(!seen[c.n]){seen[c.n]=1;l.push(c.n)}})});Object.keys(S.students).forEach(function(id){var c=S.students[id].cls;if(c&&!seen[c]){seen[c]=1;l.push(c)}});return sortCls(l)}
  function planFor(s){return plans()[s]||null}
  function classRow(plan,cls){return plan&&(plan.classes||[]).filter(function(c){return c.n===cls})[0]||null}

  function watchDoc(path,key,after){db.doc(path).onSnapshot(function(s){S[key]=s.exists?s.data():{};loaded[key]=1;after()},function(e){note('Could not open data ('+e.code+')',true)})}
  function watchCol(path,key,after){db.collection(path).onSnapshot(function(snap){var o={};snap.docs.forEach(function(d){o[d.id]=d.data()});S[key]=o;loaded[key]=1;if(key==='students')clearTimeout(timer);after()},function(e){note('Could not open data ('+e.code+')',true)})}
  watchDoc('settings/main','settings',function(){renderTab()});
  watchDoc('pub/main','pub',function(){setSchool(school().name);renderTab(tab==='plan')});
  watchCol('students','students',function(){renderTab();if(openId)refreshSheet()});
  setTimeout(function(){watchCol('archive','archive',function(){if(tab==='arc')renderTab()})},3000);
  tickers.push(function(){renderTab()});

  function renderTab(force){
    var focused=main.contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if(!force&&focused&&(tab==='plan'||tab==='bk'))return;
    renderNav();
    if(tab==='list'&&!force&&main.contains(listBox)){drawChips();drawList();return}
    if(tab==='list')renderList();else if(tab==='plan')renderPlan();else if(tab==='due')renderDue();else if(tab==='arc')renderArchive();else if(tab==='log')renderLog();else if(tab==='bk')renderBackup();else renderMore();
    if(['arc','log','bk','due'].indexOf(tab)>=0)main.prepend(h('button',{class:'small',style:'margin-bottom:10px',onclick:function(){tab='more';renderTab(true)}},'← Back'));
  }
  /* --- writing helpers --- */
  function logAct(action,text){return db.collection('log').add(Object.assign({at:nowD().toISOString(),by:myId,action:action,text:text},db.serverTs?{sat:db.serverTs()}:{})).catch(function(){})}
  function upsert(path,patch){var r=db.doc(path);return r.get().then(function(s){return s.exists?r.update(patch):r.set(patch)})}
  function syncStudent(){return Promise.resolve()}
  function saveSessCfg(sid,sess,cfg){var o={};o[sess]=cfg;return db.doc('students/'+sid).update({sessions:o}).then(function(){var st=clone(S.students[sid]);st.sessions=st.sessions||{};st.sessions[sess]=Object.assign({},st.sessions[sess],cfg);S.students[sid]=st;return syncStudent(sid)})}

  /* --- fee setup component --- */
  function feeSetup(getCls,sess,cfg,idp,kind0){
    cfg=cfg||{};var L=cfg.lines||{};var _pk=Object.keys(plans()).sort(),plan=planFor(sess)||(_pk.length?plans()[_pk[_pk.length-1]]:null)||{},usedOther=!planFor(sess)&&_pk.length?_pk[_pk.length-1]:'';
    var kind=cfg.kind||kind0||(cfg.lines?(num(L.reg)>0?'new':'old'):'new');
    var sel={reg:cfg.sel?cfg.sel.reg:kind==='new',books:cfg.sel?cfg.sel.books:true,dress:(cfg.sel&&cfg.sel.dress)||[],village:(cfg.sel&&cfg.sel.village)||''};
    var startSel=h('select',{id:idp+'start'},mkeys(sess).map(function(k,ix){return h('option',{value:k},mname(k)+' '+k.slice(0,4))}));startSel.value=mkeys(sess).indexOf(cfg.startMonth)>=0?cfg.startMonth:(mkeys(sess).indexOf(today().slice(0,7))>=0?today().slice(0,7):mkeys(sess)[0]);
    var kindSel=h('select',{id:idp+'kind'},h('option',{value:'new'},'New admission (registration + total fee)'),h('option',{value:'old'},'Existing student (already admitted, monthly fee only)'));kindSel.value=kind;
    var kindInfo=h('div',{class:'sub'});
    var mode=h('select',{id:idp+'mode'},h('option',{value:'monthly'},'Monthly payment (12 months)'),h('option',{value:'yearly'},'Yearly payment ('+(num(plan.ym)||11)+' months\' fee)'));mode.value=cfg.mode==='yearly'?'yearly':'monthly';
    var ckReg=h('input',{type:'checkbox',id:idp+'cr'});ckReg.checked=!!sel.reg;
    var ckBooks=h('input',{type:'checkbox',id:idp+'cb'});ckBooks.checked=!!sel.books;
    var ckDress=(plan.dress||[]).map(function(d){var c=h('input',{type:'checkbox',id:idp+'d'+d.id});c.checked=sel.dress.indexOf(d.id)>=0;c.dataset.did=d.id;return c});
    var vil=h('select',{id:idp+'vil'},h('option',{value:''},'No transport'),(plan.transport||[]).map(function(v){return h('option',{value:v.id},v.name+' – '+money(v.amount)+'/month')}));vil.value=sel.village||'';
    var iReg=h('input',{type:'number',min:'0',id:idp+'reg',value:L.reg!=null?L.reg:''}),iBooks=h('input',{type:'number',min:'0',id:idp+'books',value:L.books!=null?L.books:''}),
        iMon=h('input',{type:'number',min:'0',id:idp+'mon',value:L.monthly!=null?L.monthly:''}),iTr=h('input',{type:'number',min:'0',id:idp+'tr',value:L.transport!=null?L.transport:''}),
        iDisc=h('input',{type:'number',min:'0',id:idp+'disc',value:cfg.discount||''});
    function fill(){
      var cr=classRow(plan,getCls());
      iReg.value=sel.reg&&cr?num(cr.reg):0;iBooks.value=cfg.lines?num(L.books):0;iMon.value=cr?num(cr.monthly):0;
      var v=(plan.transport||[]).filter(function(x){return x.id===sel.village})[0];iTr.value=v?num(v.amount):0;
    }
    function onTick(){sel.reg=ckReg.checked;sel.books=false;sel.village=vil.value;sel.dress=ckDress.filter(function(c){return c.checked}).map(function(c){return c.dataset.did});fill()}
    [ckReg,ckBooks,vil].concat(ckDress).forEach(function(c){c.addEventListener('change',onTick)});
    var regChecks=h('div',{class:'checks'},h('label',{class:'ck'},ckReg,'Registration'),ckDress.map(function(c,i){return h('label',{class:'ck'},c,'Dress: '+plan.dress[i].name+' ('+money(plan.dress[i].amount)+')')}));
    var modeField=h('div',{class:'field'},h('label',{for:idp+'mode'},'Payment method'),mode),regField=h('div',{class:'field'},h('label',{for:idp+'reg'},'Registration ₹'),iReg);
    function applyKind(init){kind=kindSel.value;var old=kind==='old',keep=init&&cfg.lines;
      if(keep){}else if(old){sel.reg=false;ckReg.checked=false;sel.dress=[];ckDress.forEach(function(c){c.checked=false});mode.value='monthly'}else if(!cfg.lines){sel.reg=true;ckReg.checked=true;sel.dress=(plan.dress||[]).map(function(d){return d.id});ckDress.forEach(function(c){c.checked=true})}
      regChecks.hidden=old;modeField.hidden=old;regField.hidden=old;
      kindInfo.textContent=old?'This child was admitted earlier and paid before on paper. Only the monthly fee (and transport) counts from the month you choose below. Earlier months will not show as pending.':'New admission: registration, optional dress, and the total fee for the session. Choose monthly or yearly payment.';
      if(!keep)fill()}
    kindSel.addEventListener('change',function(){applyKind(false)});
    applyKind(true);
    var el=h('div',{},
      h('div',{class:'field'},h('label',{for:idp+'kind'},'Student type'),kindSel),kindInfo,
      usedOther?h('div',{class:'sub'},'Rates are taken from the latest fee list (session '+usedOther+'). Change any amount by hand if needed.'):null,
      !planFor(sess)&&!usedOther?h('div',{class:'msg'},'Session '+sess+' fee list is not ready yet. Create it in the "Fee list" tab and the rates will fill in automatically. Until then you can type amounts by hand.'):null,
      h('div',{class:'grid'},modeField,h('div',{class:'field'},h('label',{for:idp+'vil'},'Transport (village)'),vil)),
      regChecks,
      h('div',{class:'grid'},
        regField,
        h('div',{class:'field'},h('label',{for:idp+'mon'},'Monthly fee ₹'),iMon),h('div',{class:'field'},h('label',{for:idp+'tr'},'Transport ₹/month'),iTr),
        h('div',{class:'field'},h('label',{for:idp+'disc'},'Discount ₹ (deducted from total)'),iDisc),h('div',{class:'field'},h('label',{for:idp+'start'},'Fee starts from month'),startSel)),
      h('div',{class:'sub'},'Choose the first month this child pays through this app. Fee for earlier months will not show as pending.'),
      h('div',{class:'sub'},'Rates fill in from the fee list. You can change any amount by hand.'));
    return {el:el,refill:function(){onTick()},read:function(){
      onTick();var dr=(plan.dress||[]).filter(function(d){return sel.dress.indexOf(d.id)>=0}).map(function(d){return {id:d.id,name:d.name,amount:num(d.amount)}});
      var v=(plan.transport||[]).filter(function(x){return x.id===sel.village})[0];
      return {kind:kind,mode:mode.value,startMonth:startSel.value,discount:num(iDisc.value),sel:{reg:sel.reg,books:sel.books,dress:sel.dress.slice(),village:sel.village},
        lines:{reg:num(iReg.value),books:num(iBooks.value),monthly:num(iMon.value),transport:num(iTr.value),village:v?v.name:'',dress:dr,ym:num(plan.ym)||11,tm:num(plan.tm)||12}};
    }};
  }
  function field(id,label,attrs){return h('div',{class:'field'},h('label',{for:id},label),h('input',Object.assign({id:id},attrs||{})))}
  function clsSelect(id,val){var s=h('select',{id:id},h('option',{value:''},'Choose class'),classList().map(function(c){return h('option',{value:c},c)}));s.value=val||'';return s}

  /* --- list tab --- */
  function matches(st){var words=norm(filter.q).split(' ').filter(Boolean);if(!words.length)return true;var hay=norm([st.name,st.father,st.cls,st.roll,st.phone,st.email,''+st.cls,'Roll '+st.roll].join(' '));return words.every(function(w){return hay.indexOf(w)>=0})}
  function visible(){
    return Object.keys(S.students).map(function(id){return S.students[id]}).filter(function(st){
      if(filter.cls&&st.cls!==filter.cls)return false;return matches(st)}).sort(function(a,b){var ca=classList().indexOf(a.cls),cb=classList().indexOf(b.cls);return (ca-cb)||(num(a.roll)-num(b.roll))||(a.name||'').localeCompare(b.name||'')});
  }
  var listBox=h('div'),chipsEl=h('div',{class:'chips'});
  function drawChips(){chipsEl.textContent='';[''].concat(classList()).forEach(function(c){chipsEl.append(h('button',{class:filter.cls===c?'on':'',onclick:function(){filter.cls=c;drawChips();drawList()}},c||'All'))})}
  function renderDue(){
    main.textContent='';var sess=filter.session||curSession(),rows=[];
    Object.keys(S.students).forEach(function(id){var st=S.students[id],cfg=(st.sessions||{})[sess];if(!cfg)return;var c=calc(cfg,sess);if(c.configured&&c.dueNow>0)rows.push({st:st,c:c})});
    rows.sort(function(a,b){return (classList().indexOf(a.st.cls)-classList().indexOf(b.st.cls))||(num(a.st.roll)-num(b.st.roll))});
    var tot=rows.reduce(function(a,r){return a+r.c.dueNow},0);
    main.append(h('h2',{},'Fee reminders · session '+sess),h('div',{class:'sub'},rows.length+' students have fee due now · total '+money(tot)+'. The card is made automatically from the latest payments. Months turn red and show Due as soon as they start.'));
    if(!rows.length)main.append(h('div',{class:'empty'},'No fee is due right now.'));
    rows.forEach(function(r){var st=r.st,txt=feeCardText(st,sess,school()),wl=waLink(st.phone,txt);
      main.append(h('div',{class:'box'},h('div',{style:'display:flex;justify-content:space-between;gap:8px'},h('b',{},st.name),h('b',{style:'color:#b91c1c'},'Due '+money(r.c.dueNow))),h('div',{class:'sub'},(st.cls||'-')+(st.roll?' · Roll '+st.roll:'')+(st.phone?'':' · no phone number')),
        h('div',{class:'actions'},h('button',{class:'small primary',onclick:function(e){feeCardSend(st,sess,school(),e.target,function(m){note(m)})}},'Send card (picture)'),wl?h('a',{href:wl,target:'_blank',rel:'noopener',class:'chip',style:'text-decoration:none'},'Send on WhatsApp (direct)'):null)))});
  }
  function renderMore(){
    main.textContent='';
    [['due','Fee reminders','Students with fee due now. Send each parent a ready fee card on WhatsApp'],['arc','Archive','Removed students, you can bring them back from here'],['log','Log','Who changed what and when'],['bk','Backup','Keep a file safe every month']].forEach(function(t){
      main.append(h('button',{class:'srow',onclick:function(){tab=t[0];renderTab(true)}},h('div',{class:'mid'},h('div',{class:'nm'},t[1]),h('div',{class:'sub'},t[2]))));
    });
  }
  function renderList(){
    main.textContent='';
    var q=h('input',{id:'q',type:'search',class:'search',placeholder:'Type name, class or roll number',value:filter.q,autocomplete:'off','aria-label':'Search student',oninput:function(e){filter.q=e.target.value;drawList()}});
    var ss=h('select',{id:'fses','aria-label':'Session',onchange:function(e){filter.session=e.target.value;drawList()}},sessionList().map(function(x){return h('option',{value:x},'Session '+x)}));ss.value=filter.session;
    drawChips();
    main.append(h('div',{class:'bar'},h('div',{class:'field',style:'flex:3 1 220px'},q),h('div',{class:'field',style:'flex:0 1 130px'},ss)),chipsEl,listBox,
      h('button',{class:'fab primary',onclick:function(){openAdd()}},'+ Add student'));
    drawList();
  }
  function drawList(){
    listBox.textContent='';
    var v=visible(),tot=0,paid=0,dn=0;
    v.forEach(function(st){var c=calc((st.sessions||{})[filter.session],filter.session);tot+=c.total;paid+=c.paid;dn+=c.dueNow});
    var tiles=h('div',{class:'tiles'});
    [[v.length,'Students'],[money(paid),'Paid'],[money(dn),'Due now']].forEach(function(t,ix){tiles.append(h('div',{class:'tile t'+ix},h('b',{},t[0]),h('span',{},t[1])))});
    listBox.append(todayLine(),tiles);
    if(!v.length){listBox.append(h('div',{class:'empty'},Object.keys(S.students).length?'No student found. Try changing the search.':'No students yet. Tap "+ Add student" below and write the first name.'));return}
    v.forEach(function(st){
      var c=calc((st.sessions||{})[filter.session],filter.session),right;
      if(!c.configured)right=h('span',{class:'pill p-warn'},'Fee not set');
      else if(c.due<=0)right=h('span',{class:'pill p-ok'},'Fully paid');
      else if(c.dueNow>0)right=[h('b',{class:'bad'},money(c.dueNow)),h('span',{class:'sub'},'Due now')];
      else right=h('span',{class:'pill p-ok'},'Done this month ✓');
      listBox.append(h('button',{class:'srow '+(!c.configured?'s-part':c.due<=0?'s-ok':c.dueNow>0?'s-bad':'s-part'),onclick:function(){openStudent(st.id,filter.session)}},
        h('div',{class:'av',style:'--avc:'+avColor(st.name)},(st.name||'?').trim().charAt(0)),
        h('div',{class:'mid'},h('div',{class:'nm'},st.name),h('div',{class:'sub'},''+(st.cls||'-')+(st.roll?' · Roll '+st.roll:'')+(st.father?' · '+st.father:''))),
        h('div',{class:'amt'},right)));
    });
  }
  function closeSheet(){sheetRoot.textContent='';openId=null;sheetEls={}}
  function sheet(title,body){
    sheetRoot.textContent='';
    var s=h('div',{class:'sheet',role:'dialog','aria-label':title},h('div',{class:'top'},h('h2',{},title),h('button',{class:'small',onclick:closeSheet},'Close')),body);
    var bg=h('div',{class:'sheet-bg',onclick:function(e){if(e.target===bg)closeSheet()}},s);sheetRoot.append(bg);return s;
  }
  var pendingKind={};
  function openAdd(kind0){
    openId=null;var sess=filter.session;
    if(!kind0){
      sheet('Add student',h('div',{},h('div',{class:'sub'},'Who is this student?'),
        h('div',{class:'kindgrid'},
          h('button',{class:'kind k-new',onclick:function(){openAdd('new')}},h('b',{},'New admission'),h('span',{},'Admitted now. Registration, dress and total fee.')),
          h('button',{class:'kind k-old',onclick:function(){openAdd('old')}},h('b',{},'Already registered'),h('span',{},'Already admitted and paying before. Only monthly fee from now.')))));
      return}
    var cs=clsSelect('a-cls','');
    var err=h('div',{class:'sub',role:'alert'});
    var f=h('form',{onsubmit:function(e){e.preventDefault();
      var name=$('#a-name').value.trim();if(!name||!cs.value){err.textContent='Name and class are required.';return}
      var roll=$('#a-roll').value.trim();var e1=normEmail($('#a-email').value),e2=normEmail($('#a-email2').value),ph=normPhone($('#a-phone').value);if(!e1){err.textContent='Enter a valid parent Gmail (like name@gmail.com).';return}
      var dup=Object.keys(S.students).filter(function(i){var x=S.students[i];return x.cls===cs.value&&String(x.roll)===roll&&roll}).length;
      if(dup&&!f.dataset.ok){err.textContent='A student with this class and roll already exists. Press "Save" again to add anyway.';f.dataset.ok='1';return}
      var id=newId();var o={};
      var data={id:id,name:name,father:$('#a-father').value.trim(),cls:cs.value,roll:roll,phone:ph,email:e1,email2:e2,parents:[e1,e2].filter(Boolean),createdAt:nowD().toISOString(),sessions:o};
      db.doc('students/'+id).set(data).then(function(){logAct('add',(kind0==='old'?'Existing student: ':'New admission: ')+name+' ('+data.cls+', Roll '+roll+')');pendingKind[id]=kind0;openStudent(id,sess)},function(){err.textContent='Could not save, please try again.'});
    }},
      h('div',{class:'grid'},field('a-name','Student name',{required:true}),field('a-father','Father\'s name'),h('div',{class:'field'},h('label',{for:'a-cls'},'Class'),cs),field('a-roll','Roll number',{inputmode:'numeric'}),field('a-email','Parent\'s Gmail (used to log in)',{type:'email',inputmode:'email',required:true,autocapitalize:'off'}),field('a-email2','Second Gmail (optional)',{type:'email',inputmode:'email',autocapitalize:'off'}),field('a-phone','Phone number (for WhatsApp receipt)',{inputmode:'tel'})),
      h('div',{class:'sub',style:'margin-top:10px'},(kind0==='old'?'Already registered student. ':'New admission. ')+'Next step: set up the fee.'),h('div',{class:'actions'},h('button',{class:'primary',type:'submit'},'Save and set up fee')),err);
    sheet(kind0==='old'?'Already registered student':'New admission',f);setTimeout(function(){var n=$('#a-name');if(n)n.focus()},50);
  }
  function openStudent(id,sess){openId=id;openSess=sess||curSession();buildSheet()}
  var ticks={},headsSel={},amtTouched=false;
  function buildSheet(){
    var s=S.students[openId];if(!s){closeSheet();return}
    ticks={};headsSel={};amtTouched=false;setupOpen=false;
    var body=h('div');sheetEls={head:h('div',{class:'box'}),par:h('div'),sess:h('div',{class:'sess'}),sum:h('div'),pay:h('div'),fee:h('div',{class:'box'})};
    sheetEls.form=h('div');
    body.append(sheetEls.head,sheetEls.par,sheetEls.sess,sheetEls.sum,sheetEls.form,sheetEls.fee,sheetEls.pay,h('div',{class:'actions'},
      h('button',{onclick:editStudent},'Edit student details'),
      h('button',{class:'danger',onclick:function(e){sure(e.target,'Sure? It will go to Archive',archiveStudent)}},'Remove (send to Archive)')));
    sheet(s.name,body);refreshSheet();
  }
  function cfgOf(s){return (s.sessions||{})[openSess]||null}
  function refreshSheet(){
    refreshSheet0();
    var k=pendingKind[openId],st=S.students[openId];
    if(k&&st&&sheetEls.form&&!calc(cfgOf(st)||{},openSess).configured){delete pendingKind[openId];showSetup(st,k)}
  }
  function refreshSheet0(){
    var s=S.students[openId];if(!s){closeSheet();return}if(!sheetEls.head)return;
    sheetEls.head.textContent='';
    sheetEls.head.append(h('div',{},''+(s.cls||'-')+(s.roll?' · Roll '+s.roll:'')),s.father?h('div',{class:'sub'},'Father: '+s.father+(s.phone?' · Phone '+s.phone:'')):'');
    sheetEls.par.textContent='';
    var keys=Object.keys(s.sessions||{});if(keys.indexOf(openSess)<0)keys.push(openSess);keys.sort().reverse();
    sheetEls.sess.textContent='';
    keys.forEach(function(k){sheetEls.sess.append(h('button',{class:k===openSess?'on':'',onclick:function(){openSess=k;ticks={};headsSel={};amtTouched=false;refreshSheet()}},k))});
    var ns=nextSession(keys[0]);
    if(keys.indexOf(ns)<0)sheetEls.sess.append(h('button',{class:'small',onclick:function(){openSess=ns;ticks={};headsSel={};refreshSheet()}},'+ '+ns));
    var cfg=cfgOf(s),c=calc(cfg,openSess),st=statusOf(c);
    sheetEls.sum.textContent='';
    sheetEls.sum.append(tileSet(c),
      h('div',{style:'margin-bottom:8px'},h('span',{class:'pill '+st[1]},st[0]),' ',c.configured?h('span',{class:'pill p-mute'},c.kind==='old'?(c.admitted?'Existing (admission done)':'Existing student'):'New admission'):null),laterNote(c));
    sheetEls.fee.textContent='';sheetEls.fee.append(h('h2',{},'Fee account'));
    if(c.configured){sheetEls.fee.append(lineTable(c));var mg=monthCards(openSess,c);if(mg)sheetEls.fee.append(mg)}
    else sheetEls.fee.append(h('div',{class:'box kindbox'},h('h2',{},'Set up fee'),h('div',{class:'sub'},'Who is this student?'),
      h('div',{class:'kindgrid'},
        h('button',{class:'kind k-new',onclick:function(){showSetup(s,'new')}},h('b',{},'New admission'),h('span',{},'Registration, dress, total fee. Pays monthly or yearly.')),
        h('button',{class:'kind k-old',onclick:function(){showSetup(s,'old')}},h('b',{},'Existing student'),h('span',{},'Already admitted and paid before on paper. Only monthly fee from now.')))));
    if(c.configured)sheetEls.fee.append(h('div',{class:'actions'},
      h('button',{onclick:function(){showSetup(s)}},'Change fee setup'),
      c.configured&&planFor(openSess)?h('button',{onclick:function(e){sure(e.target,'Sure? This child\'s amounts will change to the new list rates',function(){applyPlanTo(s.id,openSess)})}},'Apply new list rates'):null,
      h('button',{class:'primary',onclick:function(e){feeCardSend(s,openSess,school(),e.target,function(m){note(m)})}},'Send fee card (picture)'),
      h('button',{onclick:function(e){copyText(feeCardText(s,openSess,school()),e.target)}},'Copy as text'),
      (function(){var wl=waLink(s.phone,feeCardText(s,openSess,school()));return wl?h('a',{href:wl,target:'_blank',rel:'noopener',class:'chip',style:'text-decoration:none'},'Send on WhatsApp (direct)'):null})()));
    if(c.configured&&c.kind!=='old'){var ai=admissionInfo(c,c.pays);
      sheetEls.fee.append(ai.left>0?h('div',{class:'box admbox'},h('b',{},'Admission fee not complete'),h('div',{class:'sub'},money(ai.left)+' of the admission fee is still due. When it is fully paid, a button will appear here to move this student to Existing student.'))
        :h('div',{class:'box admbox ready'},h('b',{},'Admission payment complete ✓'),h('div',{class:'sub'},'Move this student to Existing student. The admission fee stays in the record as paid, and the month-wise account continues.'),
          h('div',{class:'actions'},h('button',{class:'primary',onclick:function(e){sure(e.target,'Sure? All admission payment is done',function(){moveToExisting(s)})}},'All admission payment done → Existing student'))))}
    var allp=(cfg&&cfg.payments)||[];c.allPays=allp;
    sheetEls.pay.textContent='';
    sheetEls.pay.append(h('h2',{style:'margin-top:14px'},'Payment history'),paymentsTable(c,function(p){
      var box=h('div',{style:'display:flex;gap:4px;flex-wrap:wrap'});
      if(!p.void){
        box.append(h('button',{class:'small',onclick:function(e){doReceipt(s,openSess,p,e.target)}},'Receipt PDF'));
        var wl=waLink(s.phone,waText(s,openSess,p,school()));
        box.append(h('button',{class:'small',onclick:function(e){copyText(waText(s,openSess,p,school()),e.target)}},'Copy message'));
        if(wl)box.append(h('a',{href:wl,target:'_blank',rel:'noopener',class:'chip',style:'text-decoration:none'},'WhatsApp'));
        box.append(h('button',{class:'small danger',onclick:function(e){sure(e.target,'Sure, cancel?',function(){voidPay(s.id,openSess,p.id)})}},'Cancel'));
      }
      return box}));
    if(!setupOpen){sheetEls.form.textContent='';
    if(c.configured)sheetEls.form.append(paymentForm(s,c))}
  }
  var setupOpen=false;
  function showSetup(s,kind0){
    setupOpen=true;
    var cfg=cfgOf(s)||{};var cs={value:s.cls};var fs=feeSetup(function(){return s.cls},openSess,cfg,'s-',kind0);
    var err=h('div',{class:'sub',role:'alert'});
    sheetEls.form.textContent='';
    sheetEls.form.append(h('div',{class:'box'},h('h2',{},'Fee setup (session '+openSess+')'),fs.el,
      h('div',{class:'actions'},h('button',{class:'primary',onclick:function(){var n=fs.read();n.payments=cfg.payments||[];if(cfg.admitted){n.admitted=true;n.admittedAt=cfg.admittedAt}saveSessCfg(s.id,openSess,n).then(function(){logAct('fee-setup',s.name+' · session '+openSess+' fee set/changed');setupOpen=false;refreshSheet()},function(){err.textContent='Could not save.'})}},'Save'),
        h('button',{onclick:function(){setupOpen=false;refreshSheet()}},'Keep it')),err));
  }
  function moveToExisting(s){
    var cfg=clone(cfgOf(s));cfg.kind='old';cfg.admitted=true;cfg.admittedAt=today();
    saveSessCfg(s.id,openSess,cfg).then(function(){logAct('admission-done',s.name+' · session '+openSess+' · admission complete, moved to Existing student');note('Moved to Existing student.');refreshSheet()},function(){note('Could not save.',true)});
  }
  function applyPlanTo(id,sess){
    var s=S.students[id],cfg=(s.sessions||{})[sess];if(!cfg)return;var plan=planFor(sess);if(!plan)return;
    var sel=cfg.sel||{reg:true,books:true,dress:[],village:''};var cr=classRow(plan,s.cls)||{};
    var v=(plan.transport||[]).filter(function(x){return x.id===sel.village})[0];
    var n=Object.assign({},cfg,{lines:{reg:sel.reg?num(cr.reg):0,books:num((cfg.lines||{}).books),monthly:num(cr.monthly),transport:v?num(v.amount):0,village:v?v.name:'',
      dress:(plan.dress||[]).filter(function(d){return sel.dress.indexOf(d.id)>=0}).map(function(d){return {id:d.id,name:d.name,amount:num(d.amount)}}),ym:num(plan.ym)||11,tm:num(plan.tm)||12}});
    saveSessCfg(id,sess,n).then(function(){logAct('fee-reapply',s.name+' · session '+sess+' new list rates applied');refreshSheet()});
  }
  function paymentForm(s,c){
    var err=h('div',{class:'sub',role:'alert'});
    var showMonths=c.mode==='monthly'||c.tr>0;
    var amt=h('input',{id:'p-amt',type:'number',min:'1',inputmode:'numeric',oninput:function(){amtTouched=true;preview()}});
    var date=h('input',{id:'p-date',type:'date',value:today()});
    var mode=h('select',{id:'p-mode'},['Cash','UPI','Cheque','Bank transfer'].map(function(m){return h('option',{value:m},m)}));
    var rc=h('input',{id:'p-receipt',value:'R'+pad(num(S.settings.nextReceipt)||1,4)});
    var note=h('input',{id:'p-note'});
    var paidNames={};(c.pays||[]).forEach(function(p){(p.heads||[]).forEach(function(n){paidNames[n]=1})});
    var dressItems=((c.L||{}).dress||[]).filter(function(d){return num(d.amount)>0});
    var headDefs=[['reg','Registration',c.reg,1],['books','Books',c.books,1]];
    dressItems.forEach(function(d,i){headDefs.push(['dress'+i,'Dress: '+d.name,num(d.amount),1])});
    headDefs.push(['tuition',c.mode==='yearly'?'Yearly fee':'Monthly fee',c.monthly,c.mode==='yearly'?1:0],['transport','Transport',c.tr,0]);
    headDefs=headDefs.filter(function(x){return x[2]>0&&!(c.admitted&&x[3])});
    headDefs.forEach(function(d){d.done=!!d[3]&&(paidNames[d[1]]||(/^Dress: /.test(d[1])&&paidNames['Dress']))});
    function dressSel(){var s=0;dressItems.forEach(function(d,i){if(headsSel['dress'+i])s+=num(d.amount)});return s}
    function suggest(){
      var a=0,mh=(headsSel.tuition&&c.mode==='monthly'?c.monthly:0)+(headsSel.transport?c.tr:0);
      if(mh>0&&!Object.keys(ticks).some(function(k){return ticks[k]})){var fk=mkeys(openSess).filter(function(k){return k>=c.start&&!c.months[k]})[0];if(fk){ticks[fk]=true;var fc=document.getElementById('pm-'+fk);if(fc)fc.checked=true}}
      if(headsSel.reg)a+=c.reg;if(headsSel.books)a+=c.books;a+=dressSel();
      if(headsSel.tuition&&c.mode==='yearly')a+=c.tuition;
      Object.keys(ticks).filter(function(k){return ticks[k]}).forEach(function(k){a+=Math.max(mh-num(c.mpaid[k]),0)});
      if(!amtTouched&&a>0)amt.value=a;
      preview();
    }
    function computeAlloc(a){
      var months=Object.keys(ticks).filter(function(k){return ticks[k]}).sort();
      var mh=(headsSel.tuition&&c.mode==='monthly'?c.monthly:0)+(headsSel.transport?c.tr:0),alloc={};
      var other=(headsSel.reg?c.reg:0)+(headsSel.books?c.books:0)+dressSel()+(headsSel.tuition&&c.mode==='yearly'?c.tuition:0);
      var rem=headDefs.length?Math.max(a-other,0):a;
      if(showMonths&&rem>0&&(months.length||mh>0)&&c.md>0){
        var order=months.concat(mkeys(openSess).filter(function(k){return k>=c.start&&months.indexOf(k)<0&&!c.months[k]}));
        order.forEach(function(k){if(rem<=0)return;var need=Math.max(c.md-num(c.mpaid[k]),0),x=Math.min(need,rem);if(x>0){alloc[k]=x;rem-=x}});
        months=Object.keys(alloc).sort();
      }
      return {months:months,alloc:alloc,rem:rem,other:other};
    }
    function dueLines(al){var out=[];al.months.forEach(function(k){var left=c.md-num(c.mpaid[k])-num(al.alloc[k]);out.push(left>0?mname(k)+': '+money(left)+' due':mname(k)+': fully paid')});return out}
    var prev=h('div',{class:'prev',hidden:true});
    function preview(){var a=num(amt.value);if(!(a>0)){prev.hidden=true;return}
      var al=computeAlloc(a),lines=[];
      al.months.forEach(function(k){var left=c.md-num(c.mpaid[k])-num(al.alloc[k]);lines.push(h('div',{class:'pl '+(left>0?'pl-due':'pl-ok')},h('b',{},mname(k)),h('span',{},money(num(c.mpaid[k])+num(al.alloc[k]))+' of '+money(c.md)+' paid'),h('em',{},left>0?money(left)+' due this month':'Fully paid ✓')))});
      var after=Math.max(c.due-a,0);
      lines.push(h('div',{class:'pl-tot'},'Total pending after this payment: ',h('b',{},money(after))));
      prev.textContent='';lines.forEach(function(x){prev.append(x)});prev.hidden=false}
    var selAll=h('input',{type:'checkbox',id:'ph-all',onchange:function(){headDefs.forEach(function(d){if(d.done)return;headsSel[d[0]]=selAll.checked;var e=document.getElementById('ph-'+d[0]);if(e)e.checked=selAll.checked});amtTouched=false;suggest()}});
    var heads=h('div',{class:'checks'},headDefs.filter(function(d){return !d.done}).length>1?h('label',{class:'ck allck'},selAll,'Select all fees'):null,headDefs.map(function(d){var ck=h('input',{type:'checkbox',id:'ph-'+d[0],disabled:!!d.done,onchange:function(){headsSel[d[0]]=ck.checked;if(!ck.checked)selAll.checked=false;suggest()}});ck.checked=!!headsSel[d[0]]&&!d.done;return h('label',{class:'ck'},ck,d[1]+' ('+money(d[2])+')'+(d.done?' · paid ✓':''))}));
    var mg=null;
    if(showMonths){mg=h('div',{class:'checks'});mkeys(openSess).forEach(function(k){if(k<c.start&&!c.mpaid[k])return;var paid=!!c.months[k],mp=num(c.mpaid[k]);var ck=h('input',{type:'checkbox',id:'pm-'+k,disabled:paid,onchange:function(){ticks[k]=ck.checked;suggest()}});ck.checked=paid||!!ticks[k];mg.append(h('label',{class:'ck'},ck,mname(k)+(paid?' ✓':(mp>0?' ('+money(Math.max(c.md-mp,0))+' pending)':''))))})}
    var f=h('form',{class:'box',onsubmit:function(e){
      e.preventDefault();var a=num(amt.value);if(!(a>0)){err.textContent='Enter an amount.';return}
      var al=computeAlloc(a),months=al.months,alloc=al.alloc,dueTxt=dueLines(al).join(' · ');
      var hl=headDefs.filter(function(d){return headsSel[d[0]]}).map(function(d){return d[1]});
      var p={id:newId(),date:date.value||today(),ts:nowD().toISOString(),amount:a,months:months,alloc:alloc,heads:hl,mode:mode.value,receipt:rc.value.trim(),note:note.value.trim()||dueTxt.split(' · ').filter(function(x){return /due$/.test(x)}).join(' · '),total:c.total,balance:c.total-c.paid-a};
      var cfg=clone(cfgOf(s));cfg.payments=(cfg.payments||[]).concat([p]);err.textContent='';
      saveSessCfg(s.id,openSess,cfg).then(function(){
        var auto='R'+pad(num(S.settings.nextReceipt)||1,4);
        if(p.receipt===auto)upsert('settings/main',{nextReceipt:(num(S.settings.nextReceipt)||1)+1}).catch(function(){});
        logAct('pay',s.name+' · '+money(a)+' paid · receipt '+p.receipt+' · session '+openSess);
        ticks={};headsSel={};amtTouched=false;refreshSheet();
      },function(){err.textContent='Could not record payment, please try again.'});
    }},h('h2',{},'Collect fee'),
      headDefs.length?h('div',{},h('div',{class:'sub'},'Which fee heads (amount fills in when you tick)'),heads):null,
      mg?h('div',{},h('div',{class:'sub'},'Which months\' fee'),mg):null,
      h('div',{class:'grid'},h('div',{class:'field'},h('label',{for:'p-date'},'Date'),date),h('div',{class:'field'},h('label',{for:'p-amt'},'Amount ₹'),amt)),prev,h('div',{class:'grid'},h('div',{class:'field'},h('label',{for:'p-mode'},'Mode'),mode),
        h('div',{class:'field'},h('label',{for:'p-receipt'},'Receipt number'),rc),h('div',{class:'field'},h('label',{for:'p-note'},'Note (optional, due is written automatically)'),note)),
      h('div',{class:'actions'},h('button',{class:'primary',type:'submit'},'Record payment')),err);
    return f;
  }
  function voidPay(id,sess,pid){var s=S.students[id],cfg=clone((s.sessions||{})[sess]);var p=(cfg.payments||[]).filter(function(x){return x.id===pid})[0];if(!p)return;p.void=true;p.voidAt=nowD().toISOString();
    saveSessCfg(id,sess,cfg).then(function(){logAct('void',s.name+' · '+money(p.amount)+'\'s receipt '+(p.receipt||'')+' cancelled (record kept safe)');refreshSheet()})}
  function doReceipt(s,sess,p,btn){
    var old=btn.textContent;btn.disabled=true;btn.textContent='Preparing…';
    receiptPdf(s,sess,p,school(),cfgOf(s)).then(function(buf){return saveFile('receipt-'+String(p.receipt||'x').replace(/[^A-Za-z0-9-]/g,'')+'-'+(s.roll||'x')+'.pdf',buf)}).then(function(){note('Receipt saved.')},
      function(e){if(!e||e.code!=='declined')note('Could not create the receipt'+(e&&e.message==='pdf-lib'?' (PDF tool did not load, check internet)':'')+'.',true)}).then(function(){btn.disabled=false;btn.textContent=old});
  }
  function editStudent(){
    var s=S.students[openId];if(!s)return;var id=s.id,sess=openSess;var cs=clsSelect('e-cls',s.cls);
    var f=h('form',{onsubmit:function(e){e.preventDefault();var g=function(i){return $('#'+i).value.trim()};if(!g('e-name')||!cs.value)return;
      var e1=normEmail(g('e-email')),e2=normEmail(g('e-email2')),ph=normPhone(g('e-phone'));if(!e1){note('Enter a valid Gmail',true);return}var patch={name:g('e-name'),father:g('e-father'),cls:cs.value,roll:g('e-roll'),phone:ph,email:e1,email2:e2,parents:[e1,e2].filter(Boolean)};
      db.doc('students/'+id).update(patch).then(function(){var n=Object.assign({},S.students[id],patch);S.students[id]=n;logAct('edit',s.name+' details changed');return syncStudent(id)}).then(function(){openStudent(id,sess)})}},
      h('div',{class:'grid'},field('e-name','Name',{value:s.name,required:true}),field('e-father','Father\'s name',{value:s.father||''}),h('div',{class:'field'},h('label',{for:'e-cls'},'Class'),cs),field('e-roll','Roll',{value:s.roll||''}),field('e-email','Parent\'s Gmail',{value:s.email||(s.parents||[])[0]||'',type:'email',autocapitalize:'off'}),field('e-email2','Second Gmail',{value:s.email2||(s.parents||[])[1]||'',type:'email',autocapitalize:'off'}),field('e-phone','Phone number',{value:s.phone||''})),
      h('div',{class:'actions'},h('button',{class:'primary',type:'submit'},'Save'),h('button',{type:'button',onclick:function(){openStudent(id,sess)}},'Back')));
    sheet('Edit details',f);
  }
  function archiveStudent(){
    var s=S.students[openId];if(!s)return;var id=s.id;
    var copy=Object.assign({},clone(s),{archivedAt:nowD().toISOString(),archivedBy:myId});
    db.doc('archive/'+id).set(copy).then(function(){return db.doc('students/'+id).delete()}).then(function(){logAct('archive',s.name+' sent to Archive');closeSheet();note('Moved to Archive. You can bring back from there.')},function(){note('Could not archive.',true)});
  }
  /* --- fee list (plan) tab --- */
  function emptyPlan(){return {ym:11,tm:12,classes:[],dress:[],transport:[]}}
  function renderPlan(){
    main.textContent='';
    var sl=sessionList();if(!planSess)planSess=Object.keys(plans()).sort().reverse()[0]||curSession();if(sl.indexOf(planSess)<0)sl.unshift(planSess);
    if(!planDraft||planDraft.sess!==planSess)var _ks=Object.keys(plans()).sort();planDraft={sess:planSess,plan:clone(planFor(planSess)||(_ks.length?plans()[_ks[_ks.length-1]]:null)||emptyPlan())};
    var P=planDraft.plan;
    var ss=h('select',{id:'psess',onchange:function(e){planSess=e.target.value;planDraft=null;renderPlan()}},sl.map(function(s){return h('option',{value:s},'Session '+s)}));ss.value=planSess;
    var sch=school(),sn=h('input',{id:'sc-n',value:sch.name||''}),sa=h('input',{id:'sc-a',value:sch.address||''}),sd=h('input',{id:'sc-d',value:sch.director||''}),sp=h('input',{id:'sc-p',value:sch.phones||''});
    if(!Object.keys(plans()).length)main.append(h('div',{class:'box'},h('b',{},'Fee list is empty'),h('div',{class:'sub'},'You can fill the school\'s fee list (from the photos) for '+curSession()+' with one button. You can change any amount later.'),h('div',{class:'actions'},h('button',{class:'primary',onclick:function(){(function(){var d=JSON.parse(JSON.stringify(SEED));d.plans[curSession()]=d.plans.__cur;delete d.plans.__cur;return upsert('pub/main',d)})().then(function(){logAct('plan','Starting fee list filled for '+curSession());note('List filled.')},function(){note('Could not fill the list.',true)})}},'Fill school\'s fee list ('+curSession()+')'))));
    main.append(h('p',{class:'sub'},'This list is also shown to parents. Changing rates here does not change fees of existing students. It changes only when you press "Apply new list rates" on each student, so old receipts and accounts stay safe.'),
      h('div',{class:'bar'},h('div',{class:'field'},h('label',{for:'psess'},'Which session'),ss),h('button',{onclick:function(){var n=nextSession(sl[0]);planSess=n;planDraft={sess:n,plan:clone(P)};renderPlan()}},'+ New session (copy of this list)')),
      h('div',{class:'box'},h('h2',{},'School details (printed on receipts)'),h('div',{class:'grid'},h('div',{class:'field'},h('label',{for:'sc-n'},'School name'),sn),h('div',{class:'field'},h('label',{for:'sc-a'},'Address'),sa),h('div',{class:'field'},h('label',{for:'sc-d'},'Director'),sd),h('div',{class:'field'},h('label',{for:'sc-p'},'Phone'),sp))));
    function rowInput(obj,key,type,w){var i=h('input',{type:type||'text',value:obj[key]==null?'':obj[key],oninput:function(e){obj[key]=type==='number'?(e.target.value===''?null:Number(e.target.value)):e.target.value},'aria-label':key,style:w?'min-width:'+w:''});return i}
    function tbl(head,rows){return h('div',{class:'scroll'},h('table',{},h('thead',{},h('tr',{},head.map(function(x){return h('th',{},x)}))),h('tbody',{},rows)))}
    function addClassBox(){
      var have={};(P.classes||[]).forEach(function(c){have[c.n]=1});
      var sel=h('select',{id:'ac-sel','aria-label':'Add class'},h('option',{value:''},'Choose class to add…'),STD.filter(function(n){return !have[n]}).map(function(n){return h('option',{value:n},n)}),h('option',{value:'__other'},'Other (type your own name)'));
      function add(n){P.classes=P.classes||[];P.classes.push({n:n,reg:0,monthly:0,books:null});P.classes=sortCls(P.classes);renderPlan()}
      return h('div',{style:'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px'},sel,
        h('button',{class:'small primary',onclick:function(){if(!sel.value)return;if(sel.value==='__other'){P.classes=P.classes||[];P.classes.push({n:'',reg:0,monthly:0,books:null});renderPlan()}else add(sel.value)}},'+ Add class'),
        h('button',{class:'small',onclick:function(){STD.forEach(function(n){if(!have[n])(P.classes=P.classes||[]).push({n:n,reg:0,monthly:0,books:null})});P.classes=sortCls(P.classes);renderPlan()}},'Add all (Play Group to Class 12)'))}
    var cRows=(P.classes||[]).map(function(c,i){return h('tr',{},h('td',{},rowInput(c,'n','text','110px')),h('td',{},rowInput(c,'reg','number','70px')),h('td',{},rowInput(c,'monthly','number','70px')),h('td',{class:'num'},h('span',{},money(num(c.monthly)*(num(P.ym)||11)))),h('td',{},h('button',{class:'small danger',onclick:function(){P.classes.splice(i,1);renderPlan()}},'×')))});
    var dRows=(P.dress||[]).map(function(d,i){return h('tr',{},h('td',{},rowInput(d,'name','text','180px')),h('td',{},rowInput(d,'amount','number','80px')),h('td',{},h('button',{class:'small danger',onclick:function(){P.dress.splice(i,1);renderPlan()}},'×')))});
    var tRows=(P.transport||[]).map(function(d,i){return h('tr',{},h('td',{},rowInput(d,'name','text','150px')),h('td',{},rowInput(d,'amount','number','80px')),h('td',{},h('button',{class:'small danger',onclick:function(){P.transport.splice(i,1);renderPlan()}},'×')))});
    var ym=h('input',{id:'ym',type:'number',min:'1',max:'12',value:P.ym||11,oninput:function(e){P.ym=Number(e.target.value)||11}});
    main.append(h('div',{class:'box'},h('h2',{},'Class-wise fee'),h('div',{class:'field',style:'max-width:260px;margin-bottom:8px'},h('label',{for:'ym'},'Months of fee on yearly payment'),ym),
      tbl(['Class','Registration ₹','Monthly ₹','Yearly ₹',''],cRows),h('div',{class:'actions'},addClassBox())),
      h('div',{class:'box'},h('h2',{},'Dress list'),tbl(['Item','Amount ₹',''],dRows),h('div',{class:'actions'},h('button',{class:'small',onclick:function(){P.dress=P.dress||[];P.dress.push({id:'d'+newId().slice(0,5),name:'',amount:0});renderPlan()}},'+ Add item'))),
      h('div',{class:'box'},h('h2',{},'Transport (village-wise, per month)'),tbl(['Village','Amount ₹/month',''],tRows),h('div',{class:'actions'},h('button',{class:'small',onclick:function(){P.transport=P.transport||[];P.transport.push({id:'v'+newId().slice(0,5),name:'',amount:0});renderPlan()}},'+ Add village'))));
    var err=h('div',{class:'sub',role:'alert'});
    main.append(h('div',{class:'actions'},h('button',{class:'primary',onclick:function(){savePlan(err,{name:sn.value.trim(),address:sa.value.trim(),director:sd.value.trim(),phones:sp.value.trim()})}},'Save list'),h('button',{onclick:function(){planDraft=null;renderPlan()}},'Discard changes')),err,
      h('h2',{style:'margin-top:20px'},'Parents will see it like this'),renderPlanView(planDraft.plan,planSess,true));
  }
  function diffPlan(a,b){
    var out=[];a=a||emptyPlan();
    function by(arr,key){var o={};(arr||[]).forEach(function(x){o[x[key]]=x});return o}
    var ac=by(a.classes,'n'),bc=by(b.classes,'n');
    Object.keys(bc).forEach(function(k){var x=ac[k],y=bc[k];if(!x)out.push('New class '+k);else[['reg','Registration'],['monthly','Monthly'],['books','Books']].forEach(function(f){if(num(x[f[0]])!==num(y[f[0]]))out.push(k+' '+f[1]+' '+num(x[f[0]])+'→'+num(y[f[0]]))})});
    Object.keys(ac).forEach(function(k){if(!bc[k])out.push('Class removed '+k)});
    [['dress','Dress'],['transport','Transport']].forEach(function(t){var x=by(a[t[0]],'id'),y=by(b[t[0]],'id');Object.keys(y).forEach(function(k){if(!x[k])out.push(t[1]+' added: '+y[k].name);else if(num(x[k].amount)!==num(y[k].amount))out.push(t[1]+' '+y[k].name+' '+num(x[k].amount)+'→'+num(y[k].amount))});Object.keys(x).forEach(function(k){if(!y[k])out.push(t[1]+' removed: '+x[k].name)})});
    if(num(a.ym||11)!==num(b.ym||11))out.push('Yearly months '+(a.ym||11)+'→'+b.ym);
    return out;
  }
  function savePlan(err,sch){
    var P=clone(planDraft.plan);P.classes=(P.classes||[]).filter(function(c){return String(c.n||'').trim()}).map(function(c){return {n:String(c.n).trim(),reg:num(c.reg),monthly:num(c.monthly),books:c.books==null||c.books===''?null:num(c.books)}});
    P.dress=(P.dress||[]).filter(function(d){return String(d.name||'').trim()}).map(function(d){return {id:d.id,name:String(d.name).trim(),amount:num(d.amount)}});
    P.transport=(P.transport||[]).filter(function(d){return String(d.name||'').trim()}).map(function(d){return {id:d.id,name:String(d.name).trim(),amount:num(d.amount)}});
    P.ym=num(P.ym)||11;P.tm=num(P.tm)||12;
    var d=diffPlan(planFor(planSess),P),sessKey=planSess;
    var patch={school:sch,plans:{}};patch.plans[sessKey]=P;patch.updatedAt=nowD().toISOString();
    upsert('pub/main',patch).then(function(){planDraft=null;logAct('plan','Fee list '+sessKey+' saved'+(d.length?': '+d.slice(0,15).join('; ')+(d.length>15?' …':''):''));note('List saved.');renderTab(true)},function(){err.textContent='Could not save, please try again.'});
  }
  function renderPlanView(P,sess,draft){return renderPlanViewShared(P,sess,school())}

  /* --- archive --- */
  function renderArchive(){
    main.textContent='';var ids=Object.keys(S.archive);
    main.append(h('p',{class:'sub'},'Removed students stay safe here. After bringing back, the full account returns as before. Only pressing "Delete permanently" removes the record forever.'));
    if(!ids.length){main.append(h('div',{class:'empty'},'Archive is empty.'));return}
    ids.forEach(function(id){var s=S.archive[id];
      var nameIn=h('input',{placeholder:'Type the name to delete','aria-label':'Confirm name'});
      main.append(h('div',{class:'box'},h('div',{class:'nm'},s.name),h('div',{class:'sub'},''+(s.cls||'-')+' · Roll '+(s.roll||'-')+' · Archive: '+fmtDate((s.archivedAt||'').slice(0,10))),
        h('div',{class:'actions'},h('button',{class:'primary small',onclick:function(){var c=clone(s);delete c.archivedAt;delete c.archivedBy;db.doc('students/'+id).set(c).then(function(){return db.doc('archive/'+id).delete()}).then(function(){return syncStudent(id)}).then(function(){logAct('restore',s.name+' brought back');note('Brought back.')})}},'Bring back')),
        h('div',{class:'bar',style:'margin:10px 0 0'},h('div',{class:'field'},nameIn),h('button',{class:'danger small',onclick:function(){if(norm(nameIn.value)!==norm(s.name)){note('Type the name correctly.',true);return}db.doc('archive/'+id).delete().then(function(){logAct('purge','Permanently deleted: '+s.name+' ('+(s.cls||'-')+', Roll '+(s.roll||'-')+')')})}},'Delete permanently'))));
    });
  }
  /* --- log --- */
  function renderLog(){
    main.textContent='';var box=h('div');main.append(h('p',{class:'sub'},'Every change is recorded here. It cannot be deleted.'),h('div',{class:'actions',style:'margin:0 0 10px'},h('button',{class:'small',onclick:renderLog},'Refresh')),box);
    db.collection('log').orderBy('at','desc').limit(150).get().then(function(snap){
      if(snap.empty){box.append(h('div',{class:'empty'},'No entries yet.'));return}
      var ids={};snap.docs.forEach(function(d){ids[d.data().by]=1});
      u.profiles(Object.keys(ids)).then(function(pr){
        var tb=h('tbody');snap.docs.forEach(function(d){var x=d.data();var dt=new Date(x.at);tb.append(h('tr',{},h('td',{},fmtDate(x.at.slice(0,10))+' '+fmtTime(x.at)),h('td',{},(pr[x.by]&&pr[x.by].name)||'Teacher'),h('td',{},x.text||x.action)))});
        box.append(h('div',{class:'scroll'},h('table',{},h('thead',{},h('tr',{},['When','Who','What happened'].map(function(t){return h('th',{},t)}))),tb)));
      });
    },function(){box.append(h('div',{class:'empty'},'Could not open the log.'))});
  }
  /* --- backup --- */
  function renderBackup(){
    main.textContent='';
    var last=S.settings.lastBackup,thisM=today().slice(0,7);var due=!last||String(last).slice(0,7)!==thisM;
    main.append(due?h('div',{class:'msg bad'},'This month\'s backup is still pending. Tap the button below and save the file on your phone.'):h('div',{class:'msg',style:'background:var(--ok-bg);color:var(--ok)'},'This month\'s backup is done ('+fmtDate(String(last).slice(0,10))+').'),
      h('div',{class:'box'},h('h2',{},'Full backup (take every month)'),h('div',{class:'sub'},'All students, fees, Archive, fee list and parent links in one file. Keep the file safe on your phone, or send it to yourself on WhatsApp.'),
        h('div',{class:'actions'},h('button',{class:'primary',onclick:function(e){doBackup(e.target)}},'Download backup'),h('button',{onclick:function(e){doCsv(e.target)}},'Accounts report (CSV)'))),
      h('div',{class:'box'},h('h2',{},'Restore from backup'),h('div',{class:'sub'},'Only records that do not exist now will be added. Existing records will not be changed.'),
        h('div',{class:'actions'},h('input',{type:'file',accept:'.json,application/json',id:'rst',onchange:function(e){doRestore(e.target)}}))));
  }
  function saveFile(name,data){return new Promise(function(res,rej){try{var t=/\.pdf$/.test(name)?'application/pdf':/\.json$/.test(name)?'application/json':'text/csv';var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:t}));a.download=name;document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);res()}catch(e){rej(e)}})}
  function doBackup(btn){
    var data={app:'fee-diary',v:2,at:nowD().toISOString(),settings:S.settings,pub:S.pub,students:S.students,archive:S.archive};
    btn.disabled=true;saveFile('fee-diary-backup-'+today()+'.json',JSON.stringify(data)).then(function(){return upsert('settings/main',{lastBackup:nowD().toISOString()})}).then(function(){logAct('backup','Backup taken');note('Backup saved.')},function(e){if(!e||e.code!=='declined')note('Backup failed.',true)}).then(function(){btn.disabled=false});
  }
  function doCsv(btn){
    var rows=[['Name','Father','Class','Roll','Phone','Session','Total fee','Paid','Pending','Date','Amount','Heads/months','Mode','Receipt','Cancel']];
    Object.keys(S.students).forEach(function(id){var s=S.students[id];Object.keys(s.sessions||{}).sort().forEach(function(k){var cfg=s.sessions[k],c=calc(cfg,k),base=[s.name,s.father,s.cls,s.roll,s.phone,k,c.total,c.paid,c.due];var pays=cfg.payments||[];
      if(!pays.length)rows.push(base.concat(['','','','','','','']));pays.forEach(function(p){rows.push(base.concat([p.date,p.amount,(p.heads||[]).concat((p.months||[]).map(mname)).join(' '),p.mode,p.receipt,p.void?'Yes':'']))})})});
    var csv='\ufeff'+rows.map(function(r){return r.map(function(x){x=x==null?'':String(x);return '"'+x.replace(/"/g,'""')+'"'}).join(',')}).join('\n');
    saveFile('fee-report-'+today()+'.csv',csv).catch(function(e){if(!e||e.code!=='declined')note('Could not create the file.',true)});
  }
  function doRestore(inp){
    var f=inp.files&&inp.files[0];if(!f)return;
    f.text().then(function(t){var d=JSON.parse(t);if(d.app!=='fee-diary')throw new Error('x');
      var jobs=[],n=0;
      ['students','archive'].forEach(function(col){Object.keys(d[col]||{}).forEach(function(id){if(!S[col][id]&&!(col==='students'&&S.archive[id])){n++;jobs.push([col+'/'+id,d[col][id]])}})});
      if(d.pub&&!Object.keys(S.pub).length)jobs.push(['pub/main',d.pub]);
      var chain=Promise.resolve();jobs.forEach(function(j){chain=chain.then(function(){return db.doc(j[0]).set(j[1])})});
      return chain.then(function(){logAct('restore-file',n+' records restored from backup');note(n+' records added back.')});
    }).catch(function(){note('Could not read the file. Choose a Fee Diary backup file.',true)});
  }
  renderTab(true);
}

/* ============ shared: school fee list view ============ */
function renderPlanViewShared(P,sess,sch){
  var box=h('div');
  if(!P||!(P.classes||[]).length&&!(P.dress||[]).length&&!(P.transport||[]).length){box.append(h('div',{class:'empty'},'This session\'s fee list has not been added yet.'));return box}
  var ym=num(P.ym)||11;
  function sec(title,sub,g1,g2,body){return h('section',{class:'sec'},h('div',{class:'sec-h',style:'--s1:'+g1+';--s2:'+g2},h('b',{},title),sub?h('span',{},sub):null),h('div',{class:'sec-b'},body))}
  if((P.classes||[]).length){
    var cards=P.classes.map(function(c,ix){var col=AVC[ix%AVC.length];
      return h('div',{class:'ccard',style:'--cc:'+col},h('div',{class:'cn'},c.n),
        h('div',{class:'kv'},h('span',{},'Registration'),h('b',{},money(c.reg))),
        h('div',{class:'kv'},h('span',{},'Monthly'),h('b',{},money(c.monthly))),
        h('div',{class:'kv big'},h('span',{},'Yearly'),h('b',{},money(num(c.monthly)*ym))))});
    box.append(sec('Class-wise fee','Session '+sess,'#3730a3','#0e8fa6',[h('div',{class:'cgrid'},cards),h('div',{class:'sub',style:'margin-top:8px'},'Registration is charged once at admission. Yearly = '+ym+' months\' fee; if paid yearly in one go, '+(12-ym)+' months\' fee is waived.')]));
  }
  if((P.dress||[]).length){var tot=P.dress.reduce(function(s,d){return s+num(d.amount)},0);
    box.append(sec('Dress list','','#7c3aed','#db2777',h('div',{class:'cgrid'},P.dress.map(function(d,ix){return h('div',{class:'icard',style:'--cc:'+['#7c3aed','#db2777','#2563eb','#d97706','#059669','#e0475b'][ix%6]},h('span',{},d.name),h('b',{},money(d.amount)))}).concat([h('div',{class:'icard total'},h('span',{},'Total'),h('b',{},money(tot)))]))))}
  if((P.transport||[]).length)box.append(sec('Transport','Per month','#d97706','#e0475b',h('div',{class:'cgrid'},P.transport.map(function(d,ix){return h('div',{class:'icard',style:'--cc:'+AVC[(ix+2)%AVC.length]},h('span',{},d.name),h('b',{},money(d.amount)))}))));
  if(sch&&(sch.director||sch.phones))box.append(h('p',{class:'sub'},[sch.director?'Director: '+sch.director:'',sch.phones?'Contact: '+sch.phones:''].filter(Boolean).join(' · ')));
  return box;
}

/* ================= PARENT ================= */
function parentView(email){
  setRole({sub:'Parent view: see your child\'s fees (view only)',chip:'Parent'});
  var pub={},kids={},tab='kids',sess={},gotKids=false;
  var nav=h('div',{class:'bnav'}),main=h('div'),msg=h('div',{class:'msg',hidden:true});app.append(msg,main);document.body.append(nav);
  function note(t){msg.hidden=false;msg.textContent=t;setTimeout(function(){msg.hidden=true},6000)}
  db.doc('pub/main').onSnapshot(function(s){pub=s.exists?s.data():{};setSchool((pub.school||{}).name);render()},function(){note('Fee list is not opening right now.')});
  db.collection('students').where('parents','array-contains',email).onSnapshot(function(snap){kids={};snap.docs.forEach(function(d){kids[d.id]=d.data()});gotKids=true;render()},function(){gotKids=true;note('Data is not opening right now. Please check again after some time.');render()});
  tickers.push(render);
  function render(){
    nav.textContent='';[['kids','My children'],['plan','Fee list']].forEach(function(t){nav.append(h('button',{class:tab===t[0]?'on':'',onclick:function(){tab=t[0];render()}},ico(t[0]),h('span',{},t[1])))});
    main.textContent='';
    if(tab==='plan'){drawPlan();return}
    if(!gotKids){main.append(h('div',{class:'empty'},'Loading…'));return}
    var ids=Object.keys(kids).sort(function(a,b){return (kids[a].name||'').localeCompare(kids[b].name||'')});
    if(!ids.length){main.append(h('div',{class:'empty'},'No child is linked to your Gmail '+email+'. Ask the school to enter this same Gmail with your child.'));return}
    main.append(todayLine());ids.forEach(function(id){drawKid(id,kids[id])});
  }
  function drawPlan(){
    var keys=Object.keys(pub.plans||{}).sort().reverse();
    if(!keys.length){main.append(h('div',{class:'empty'},'Fee list has not been added yet.'));return}
    var cur=sess._plan&&keys.indexOf(sess._plan)>=0?sess._plan:(keys.indexOf(curSession())>=0?curSession():keys[0]);
    var sel=h('select',{id:'pp',onchange:function(e){sess._plan=e.target.value;render()}},keys.map(function(k){return h('option',{value:k},'Session '+k)}));sel.value=cur;
    main.append(h('div',{class:'field',style:'max-width:240px;margin-bottom:8px'},h('label',{for:'pp'},'Session'),sel),renderPlanViewShared(pub.plans[cur],cur,pub.school));
  }
  function drawKid(sid,k){
    var keys=Object.keys(k.sessions||{}).sort().reverse();
    var cur=sess[sid]&&keys.indexOf(sess[sid])>=0?sess[sid]:(keys.indexOf(curSession())>=0?curSession():keys[0]);
    var card=h('div',{class:'box'},h('h2',{style:'margin:0'},k.name),h('div',{class:'sub'},''+(k.cls||'-')+(k.roll?' · Roll '+k.roll:'')+(k.father?' · Father: '+k.father:'')));
    if(!keys.length){card.append(h('div',{class:'empty',style:'margin-top:10px'},'No fee recorded yet.'));main.append(card);return}
    var tabs=h('div',{class:'sess',style:'margin-top:10px'});keys.forEach(function(s){tabs.append(h('button',{class:s===cur?'on':'',onclick:function(){sess[sid]=s;render()}},'Session '+s))});card.append(tabs);
    var cfg=k.sessions[cur],c=calc(cfg,cur),stt=statusOf(c);c.allPays=(cfg.payments||[]);
    card.append(tileSet(c),
      h('div',{style:'margin-bottom:8px'},h('span',{class:'pill '+stt[1]},stt[0])));
    if(c.configured){card.append(lineTable(c));var mg=monthCards(cur,c);if(mg)card.append(mg)}else card.append(h('div',{class:'empty'},'This session\'s fee is not set yet.'));
    card.append(h('h3',{},'Payment history'),paymentsTable(c,function(p){
      if(p.void)return '';return h('button',{class:'small',onclick:function(e){receiptDownload(k,cur,p,pub.school||{},cfg,e.target,note)}},'Receipt PDF')}));
    main.append(card);
  }
  render();
}

/* ================= LOGIN + BOOT ================= */
function loginScreen(FB){
  setRole({sub:'Sign in with Google (Gmail)',chip:''});
  var err=h('div',{class:'sub',role:'alert',style:'margin-top:8px'});
  var btn=h('button',{class:'primary',type:'button',id:'g-login'},'Sign in with Google');
  function why(e){var c=(e&&e.code)||'';
    if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return 'Sign-in was closed midway. Please tap again.';
    if(c==='auth/popup-blocked')return 'The browser blocked the popup. Allow popups and tap again.';
    if(c==='auth/network-request-failed')return 'No internet connection.';
    if(c==='auth/unauthorized-domain')return 'This website is not in Firebase\'s allowed list.';
    if(c==='auth/operation-not-allowed')return 'Google sign-in is not enabled in Firebase.';
    return 'Could not sign in ('+(c||'unknown')+'). Please try again.'}
  btn.addEventListener('click',function(){err.textContent='';btn.disabled=true;FB.signIn().then(function(){},function(e){btn.disabled=false;err.textContent=why(e)})});
  app.append(h('div',{class:'box'},h('h2',{},'Welcome to Fee Diary'),h('div',{class:'sub'},'Teachers and parents, both sign in with your Gmail. Parents should use the same Gmail that is registered with the child at school. This phone will remember you after the first sign-in.'),
    h('div',{class:'actions',style:'margin-top:12px'},btn),err));
}
(async function(){
  var FB=await window.fbReady;db=FB.db;var started=false;await clockReady;showClockWarn();
  var u={profiles:function(ids){ids=[].concat(ids);var o={};return Promise.all(ids.map(function(i){return FB.teacherName(i).then(function(n){o[i]={id:i,name:n||i}})})).then(function(){return o})}};
  var lo=$('#logout');lo.addEventListener('click',function(){FB.signOut().then(function(){location.reload()})});
  FB.onAuth(function(user){
    if(started)return;
    if(!user){app.textContent='';loginScreen(FB);return}
    started=true;app.textContent='';lo.hidden=false;
    var rk='fd-role-'+user.email,cached=null;try{cached=localStorage.getItem(rk)}catch(e){}
    function go(t){if(t)teacherView(user.email,u);else parentView(user.email)}
    function keep(t){try{localStorage.setItem(rk,t?'t':'p')}catch(e){}}
    if(cached){go(cached==='t');FB.isTeacher(user.email).then(function(t){if((t?'t':'p')!==cached){keep(t);location.reload()}},function(){})}
    else FB.isTeacher(user.email).then(function(t){keep(t);go(t)},function(){setRole({sub:'Signed in but data did not open',chip:''});app.append(h('div',{class:'empty'},'Check internet and reopen the page.'))});
  });
})();
})();

