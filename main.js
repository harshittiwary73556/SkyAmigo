(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var EMAIL='skyamigoofficial@gmail.com';

/* theme */
$('#tg').onclick=function(){var t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('sa-theme',t)}catch(e){}};
$('.mb').onclick=function(){$('.nav').classList.toggle('open')};
$$('.nl a').forEach(function(a){a.onclick=function(){$('.nav').classList.remove('open')}});

/* skyline */
var sk=$('.sk');if(sk){for(var i=0;i<34;i++){var b=document.createElement('i');b.style.height=(18+Math.random()*82)+'%';sk.appendChild(b)}}

/* marquee (duplicate content for seamless loop) */
var mq=$('.mq div');if(mq)mq.innerHTML+=mq.innerHTML;

/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
$$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});

/* scroll effects: progress bar, nav, drone parallax, marquee speed, timeline */
var lastY=scrollY,vel=0,mx=0,tl=$('.tl'),steps=$$('.st'),fl=$('.float');
function onScroll(){
  var h=document.documentElement.scrollHeight-innerHeight;
  $('#bar').style.transform='scaleX('+(h>0?scrollY/h:0)+')';
  $('.nav').classList.toggle('s',scrollY>20);
  if(fl&&!rm&&scrollY<innerHeight*1.2){fl.style.translate='0 '+(scrollY*.18)+'px';fl.style.scale=1-Math.min(scrollY/innerHeight,1)*.12}
  if(tl){var r=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));tl.style.setProperty('--p',p);
    steps.forEach(function(s){s.classList.toggle('on',s.getBoundingClientRect().top<innerHeight*.62)})}
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
(function loop(){vel+=(Math.abs(scrollY-lastY)-vel)*.1;lastY=scrollY;
  if(mq&&!rm){mx-=.7+vel*.25;var w=mq.scrollWidth/2;if(-mx>w)mx+=w;mq.style.transform='translateX('+mx+'px)'}
  requestAnimationFrame(loop)})();

/* cursor effects: dot + ring, hero spotlight, card spotlight, drone tilt, click pulse, light trail */
var hero=$('.hero'),stage=$('.stage');
document.addEventListener('pointermove',function(e){
  if(hero){var r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px')}
  if(stage&&!rm){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;stage.style.setProperty('--ry',(x*16)+'deg');stage.style.setProperty('--rx',(-y*10)+'deg')}
  var c=e.target.closest&&e.target.closest('.card');if(c){var b=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-b.left)+'px');c.style.setProperty('--y',(e.clientY-b.top)+'px')}
});
if(fine&&!rm){
  document.body.classList.add('cc');
  var cur=document.createElement('div'),ring=document.createElement('div'),cv=document.createElement('canvas');
  cur.className='cur';ring.className='ring';cv.id='trail';document.body.append(cur,ring,cv);
  var ctx=cv.getContext('2d'),pts=[],px=-100,py=-100,rx=-100,ry=-100;
  function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener('resize',rs);
  document.addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;cur.style.transform='translate('+px+'px,'+py+'px)';
    pts.push({x:px,y:py,a:1,r:2+Math.random()*3})});
  var hov='a,button,summary,input,select,textarea,.card';
  document.addEventListener('pointerover',function(e){ring.classList.toggle('h',!!(e.target.closest&&e.target.closest(hov)))});
  document.addEventListener('click',function(e){var d=document.createElement('div');d.className='rp';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.body.appendChild(d);setTimeout(function(){d.remove()},650)});
  (function t(){rx+=(px-rx)*.16;ry+=(py-ry)*.16;ring.style.transform='translate('+rx+'px,'+ry+'px)';
    ctx.clearRect(0,0,cv.width,cv.height);
    for(var i=pts.length-1;i>=0;i--){var p=pts[i];p.a-=.035;if(p.a<=0){pts.splice(i,1);continue}
      ctx.beginPath();ctx.fillStyle='rgba(77,141,255,'+p.a*.7+')';ctx.shadowColor='#2f7bff';ctx.shadowBlur=12;ctx.arc(p.x,p.y,p.r*p.a,0,6.3);ctx.fill()}
    requestAnimationFrame(t)})();
  /* magnetic buttons */
  $$('.btn,.ib').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.18+'px,'+(e.clientY-r.top-r.height/2)*.25+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
}

/* enquiry form (Netlify Forms) */
var f=$('#enq');if(f)f.addEventListener('submit',function(e){e.preventDefault();var m=$('#fm');m.textContent='Sending...';
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
  .then(function(r){if(!r.ok)throw 0;f.reset();m.textContent='Thanks. Your enquiry is with the SkyAmigo team. It is not a confirmed booking.'})
  .catch(function(){m.innerHTML='Could not send here. Please email <a href="mailto:'+EMAIL+'">'+EMAIL+'</a>.'})});

/* chatbot: tries the AI function on Netlify, falls back to the built-in knowledge base */
var cw=$('#cw'),ml=$('#ml'),hist=[];
var KB=[
[/^\s*(hi|hello|hey|namaste|hii)\b/i,'Hi! I am the SkyAmigo assistant. Ask me about our drone-billboard concept, how enquiries work, safety and permissions, or how to reach the team.'],
[/phone|call|number|whatsapp|mobile/i,'The team handles enquiries by email at **'+EMAIL+'**. We do not publish a phone number.'],
[/contact|email|reach|linkedin|instagram|social|insta/i,'Email: **'+EMAIL+'**\nLinkedIn: https://www.linkedin.com/company/skyamigo\nInstagram: https://www.instagram.com/skyamigo__/'],
[/price|cost|rate|charge|quote|how much|package|budget|cheap|afford/i,'Public pricing is not confirmed yet. Any future quote will depend on location, duration, display needs, feasibility and permissions. Email **'+EMAIL+'** and the team can follow up. We will not guess a price.'],
[/book|enquir|inquir|order|campaign|advertis(e|ing) with|hire|slot/i,'You can send an enquiry through the form on this page or by email to **'+EMAIL+'**. Please include campaign type, city and venue, preferred date, duration and a short description of your ad. An enquiry is not a confirmed booking, and any campaign depends on feasibility and approvals.'],
[/dgca|legal|permission|approv|licen|regulat|rules|airspace|permit|certif|safe|insurance/i,'Every SkyAmigo operation will follow applicable Indian drone rules (Drone Rules, 2021, as amended) and location-specific permissions. No flight approval is confirmed yet, and a campaign can only proceed after feasibility and permissions are assessed. For a specific venue or date, please email **'+EMAIL+'** for a case-by-case review.'],
[/night|dark/i,'Night-sky displays are part of the visual concept, but any real night operation needs assessment of the rules, permissions, aircraft capability and safety conditions. It is not assumed to be approved.'],
[/crowd|over people|audience|stadium/i,'We cannot promise flights near or over crowds. That needs expert and regulatory review first. Please email **'+EMAIL+'** with your event details.'],
[/operational|live|launch|prototype|stage|ready|available|trial|tested|status|progress/i,'SkyAmigo is early-stage. The brand, concept and website are in place. A physical prototype, flight tests, customers and approvals are not confirmed yet, and prototype development is on our roadmap.'],
[/where|city|cities|india|nationwide|operate|location/i,'The long-term vision is a network across India. Today there is no confirmed commercial coverage. Potential use cases include events, festivals, weddings, college events and commercial hubs, each subject to permissions.'],
[/differen|unique|competitor|compare|innovation|usp|why skyamigo/i,'The idea is not just one-off drone displays. SkyAmigo aims to run drone billboarding as a connected network with standard equipment, flexible campaigns and reusable transport, so it can be more accessible and affordable.'],
[/\bai\b|artificial|swarm|fleet|software/i,'AI-assisted fleet coordination and monitoring are possible future development areas. An operational AI platform is not built yet.'],
[/mentor|guide|suman/i,'The founder has named Dr. Suman Deb as a mentor and guide.'],
[/founder|ceo|who (made|started|created|runs)|harshit/i,'SkyAmigo was founded by Harshit Tiwary, a Computer Science student at IIIT Agartala.'],
[/customer|client|partner|investor|collab|sponsor/i,'There are no confirmed paying customers or formal partners yet. SkyAmigo is exploring collaborations with technical institutions, drone makers, event organisers and agencies. For partnership or investor enquiries, email **'+EMAIL+'**.'],
[/join|team|career|job|intern|hiring|volunteer/i,'For team or collaboration enquiries, email **'+EMAIL+'** with a short introduction, your skills and where you would like to contribute.'],
[/award|startup awards|won|winner/i,'The founder reports SkyAmigo was selected for further rounds of National Startup Awards 6.0. We are not claiming a win.'],
[/led|screen|display|spec|battery|size|brightness|weather|payload|drone (model|type)/i,'The concept is a vertical mesh LED display carried by a drone to show brand creatives in the night sky. Size, brightness, payload, endurance and weather limits are still being engineered, so there are no confirmed specifications.'],
[/concert|festival|wedding|college|event|use case|brand launch|tourism/i,'Planned use cases include concerts, festivals, weddings, college events, brand launches and commercial hubs. Each location is assessed individually for safety and permissions.'],
[/how (does|do|it)|process|steps|journey|work/i,'Proposed process: you send an enquiry, we review feasibility and safety, share a proposal if feasible, confirm permissions and agreement in writing, then run the campaign. Online booking and payments are not live yet.'],
[/terms|privacy|policy|refund|cancel|condition/i,'Our Terms & Conditions are on this site (terms.html). Refund and cancellation terms will be shared before any booking is confirmed. For legal or data requests, email **'+EMAIL+'**.'],
[/mission|vision|goal|what is|what does|about|who are you|tell me/i,'SkyAmigo is an early-stage startup developing a scalable drone-billboarding network to make aerial advertising more accessible and affordable across India. The service is under development.'],
[/thank|thanks|bye|ok(ay)?$/i,'You are welcome! If you need anything else, email **'+EMAIL+'**.']
];
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function fmt(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/([\w.+-]+@[\w-]+\.[\w.]+)/g,function(m,a,o,str){return str.slice(o-1,o)==='>'||str.slice(o-1,o)==='"'?m:'<a href="mailto:'+m+'">'+m+'</a>'}).replace(/\n/g,'<br>')}
function say(t,u){var d=document.createElement('div');d.className='m'+(u?' u':'');d.innerHTML=u?esc(t):fmt(t);ml.appendChild(d);ml.scrollTop=ml.scrollHeight;return d}
function local(q){for(var i=0;i<KB.length;i++)if(KB[i][0].test(q))return KB[i][1];return 'I do not have that detail confirmed yet. I can point you to the team: email **'+EMAIL+'** and they will answer directly.'}
function ask(q){q=q.trim().slice(0,500);if(!q)return;say(q,1);hist.push({role:'user',content:q});var t=say('Typing...');t.classList.add('ty');
  fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist.slice(-8)})})
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j.reply)throw 0;return j.reply}).catch(function(){return local(q)})
  .then(function(a){t.classList.remove('ty');t.innerHTML=fmt(a);hist.push({role:'assistant',content:a});ml.scrollTop=ml.scrollHeight})}
$('#cb').onclick=function(){cw.classList.toggle('o');if(cw.classList.contains('o')&&!ml.children.length){say('Hi! I am the SkyAmigo assistant. What would you like to know?');}if(cw.classList.contains('o'))$('#ci').focus()};
$('#cx').onclick=function(){cw.classList.remove('o')};
$('#cf').onsubmit=function(e){e.preventDefault();var i=$('#ci');ask(i.value);i.value=''};
$$('.cs button').forEach(function(b){b.onclick=function(){ask(b.textContent)}});
})();
