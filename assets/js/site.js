(function(){
  var ba=document.getElementById('ba');
  if(ba){var r=ba.querySelector('input');r.addEventListener('input',function(){ba.style.setProperty('--x',r.value+'%')});}

  document.querySelectorAll('.yard a').forEach(function(a){
    a.addEventListener('click',function(){
      var c=a.dataset.count, ac=a.dataset.access;
      if(c){var i=document.querySelector('input[name=count][value="'+c+'"]');if(i)i.checked=true;}
      if(ac){var j=document.querySelector('input[name=access][value="'+ac+'"]');if(j)j.checked=true;}
      setTimeout(function(){var sb=document.getElementById('suburb');if(sb)sb.focus({preventScroll:true})},450);
    });
  });

  var y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
  document.querySelectorAll('.qform').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var sub=f.suburb.value.trim(), err=f.querySelector('.err');
      if(!sub){err.classList.add('on');f.suburb.focus();return;}
      err.classList.remove('on');
      var name=f.name.value.trim();
      var v=function(n){var x=f.querySelector('input[name='+n+']:checked');return x?x.value:''};
      var msg='Hi Benny'+(name?", it's "+name:'')+". Could I get a free quote for stump grinding in "+sub+"? "+
        v('count')+', '+v('access')+', going to be '+v('next')+'. Photos attached.';
      var sep=/iPhone|iPad|iPod|Mac/.test(navigator.userAgent)?'&':'?';
      window.location.href='sms:0421451402'+sep+'body='+encodeURIComponent(msg);
    });
  });


  // Wood chips and sawdust thrown off where the wheel bites into the stump
  (function(){
    var hero=document.querySelector('.hero');if(!hero)return;var cv=hero.querySelector('.chips'), wheel=hero.querySelector('.grind .wheel');
    if(!cv||!wheel||!cv.getContext||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ctx=cv.getContext('2d'), dpr=Math.min(2,window.devicePixelRatio||1), W=0,H=0, chips=[], dust=[], running=false;
    var wood=['#c9925a','#b07a45','#dcae74','#8a5a32','#e6c08a'];
    function size(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
    function contact(){var hr=hero.getBoundingClientRect(),wr=wheel.getBoundingClientRect();return{x:wr.left-hr.left+wr.width*.2,y:wr.top-hr.top+wr.height*.62};}
    function chip(o,k){o=o||contact();k=k||1;var a=k<1?(Math.random()*6.283):(-150+Math.random()*75)*Math.PI/180,v=(3+Math.random()*7)*k;
      // irregular shard: 4-6 jagged points around a stretched centre
      var n=4+((Math.random()*3)|0),len=(4+Math.random()*9)*(k<1?.6:1),wid=(1.5+Math.random()*3)*(k<1?.7:1),pts=[];
      for(var i=0;i<n;i++){var t=i/n*6.283;pts.push([Math.cos(t)*len*(.6+Math.random()*.5),Math.sin(t)*wid*(.6+Math.random()*.6)]);}
      chips.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.28,vr:(Math.random()-.5)*.35,pts:pts,len:len,c:wood[(Math.random()*wood.length)|0],life:0,max:60+Math.random()*50});}
    function puff(o){o=o||contact();var a=(-160+Math.random()*100)*Math.PI/180,v=.6+Math.random()*1.8;
      dust.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.3,s:6+Math.random()*10,life:0,max:50+Math.random()*40});}
    function frame(){
      if(!running) return;
      if(Math.random()<.8) chip(); if(Math.random()<.5) chip(); if(Math.random()<.6) puff();
      ctx.clearRect(0,0,W,H);
      for(var i=dust.length-1;i>=0;i--){var d=dust[i];d.x+=d.vx;d.y+=d.vy;d.vx*=.97;d.vy*=.97;d.s+=.35;d.life++;
        if(d.life>d.max){dust.splice(i,1);continue;}
        ctx.globalAlpha=.16*(1-d.life/d.max);ctx.fillStyle='#e6c08a';ctx.beginPath();ctx.arc(d.x,d.y,d.s,0,6.283);ctx.fill();}
      for(var j=chips.length-1;j>=0;j--){var p=chips[j];p.vy+=.28;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life++;
        if(p.life>p.max||p.y>H+20){chips.splice(j,1);continue;}
        ctx.save();ctx.globalAlpha=Math.min(1,(p.max-p.life)/20);ctx.translate(p.x,p.y);ctx.rotate(p.r);
        ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(p.pts[0][0],p.pts[0][1]);for(var k=1;k<p.pts.length;k++)ctx.lineTo(p.pts[k][0],p.pts[k][1]);ctx.closePath();ctx.fill();
        ctx.strokeStyle='rgba(90,55,25,.55)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-p.len*.5,0);ctx.lineTo(p.len*.5,0);ctx.stroke();
        ctx.restore();}
      ctx.globalAlpha=1;
      requestAnimationFrame(frame);
    }
    size();window.addEventListener('resize',size);
    new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!running){running=true;requestAnimationFrame(frame);}else if(!v){running=false;}}).observe(hero);
    // sawdust and shavings trail behind the cursor
    var last=null;
    hero._trail=function(x,y){var d=last?Math.hypot(x-last.x,y-last.y):99;if(d<14)return;last={x:x,y:y};
      chip({x:x,y:y},.25);if(Math.random()<.6)chip({x:x,y:y},.2);if(Math.random()<.5)puff({x:x,y:y});};
  })();


  // Hero hover: glow follows cursor, sawdust trail, magnetic buttons, tilting photos, kookaburra watches
  (function(){
    var hero=document.querySelector('.hero');if(!hero)return;
    if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var kooka=hero.querySelector('.kooka'), btns=hero.querySelectorAll('.hero-ctas .btn'), raf=null, ev=null;
    function tick(){raf=null;var e=ev,r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      hero.style.setProperty('--mx',x+'px');hero.style.setProperty('--my',y+'px');hero.style.setProperty('--glow',1);
      if(hero._trail&&!e.target.closest('input,.quote'))hero._trail(x,y);
      if(kooka){var k=kooka.getBoundingClientRect(),dx=e.clientX-(k.left+k.width/2),dy=e.clientY-(k.top+k.height/2);
        var ang=Math.max(-14,Math.min(14,dx/30))+Math.max(-6,Math.min(6,dy/60));kooka.style.setProperty('--kr',ang.toFixed(1)+'deg');}
      btns.forEach(function(b){var br=b.getBoundingClientRect(),cx=br.left+br.width/2,cy=br.top+br.height/2,ddx=e.clientX-cx,ddy=e.clientY-cy,d=Math.hypot(ddx,ddy);
        b.style.translate=d<120?(ddx*.18).toFixed(1)+'px '+(ddy*.25).toFixed(1)+'px':'0 0';});
    }
    hero.addEventListener('pointermove',function(e){ev=e;if(!raf)raf=requestAnimationFrame(tick);});
    hero.addEventListener('pointerleave',function(){hero.style.setProperty('--glow',0);if(kooka)kooka.style.setProperty('--kr','0deg');btns.forEach(function(b){b.style.translate='0 0'});});
    hero.querySelectorAll('.hero-photos img').forEach(function(img){
      img.addEventListener('pointermove',function(e){var r=img.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
        img.classList.add('tilting');img.style.setProperty('--ry',(px*16).toFixed(1)+'deg');img.style.setProperty('--rx',(-py*16).toFixed(1)+'deg');});
      img.addEventListener('pointerleave',function(){img.classList.remove('tilting');img.style.setProperty('--ry','0deg');img.style.setProperty('--rx','0deg');});
    });
  })();

  // Floating call button hides over the closing call section and footer
  var fab=document.querySelector('.fab-call');
  if(fab&&'IntersectionObserver' in window){
    var seen=new Set();
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});fab.classList.toggle('hide',seen.size>0);document.body.classList.toggle('fab-off',seen.size>0)},{threshold:.15});
    ['.final-cta','footer'].forEach(function(sel){var el=document.querySelector(sel);if(el)io.observe(el)});
  }

  // Mobile menu
  var mb=document.querySelector('.menu-btn'), mn=document.getElementById('mnav');
  if(mb&&mn){
  function setMenu(open){mb.setAttribute('aria-expanded',open);mb.setAttribute('aria-label',open?'Close menu':'Open menu');mn.classList.toggle('open',open);}
  mb.addEventListener('click',function(){setMenu(mb.getAttribute('aria-expanded')!=='true')});
  mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open')){setMenu(false);mb.focus();}});
  window.addEventListener('resize',function(){if(window.innerWidth>1340)setMenu(false)});
  }

  // Services submenu: click/keyboard toggle (hover handled in CSS)
  document.querySelectorAll('.has-sub').forEach(function(item){
    var btn=item.querySelector('.sub-toggle');
    if(!btn)return;
    function set(o){item.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);}
    btn.addEventListener('click',function(e){e.stopPropagation();set(!item.classList.contains('open'))});
    document.addEventListener('click',function(e){if(!item.contains(e.target))set(false)});
    item.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);btn.focus();}});
    item.addEventListener('mouseleave',function(){set(false)});
  });

  // Read more toggles
  document.querySelectorAll('.read-more').forEach(function(b){
    var box=b.closest('.m-copy'), label=b.querySelector('span');
    b.addEventListener('click',function(){var o=!box.classList.contains('open');box.classList.toggle('open',o);b.setAttribute('aria-expanded',o);label.textContent=o?'Read less':'Read more';});
  });

  // Tabs (FAQ topics)
  document.querySelectorAll('[role=tablist]').forEach(function(list){
    var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function select(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on;});if(focus)t.focus();}
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){select(t)});
      t.addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowRight'||k==='ArrowDown')n=tabs[(i+1)%tabs.length];else if(k==='ArrowLeft'||k==='ArrowUp')n=tabs[(i-1+tabs.length)%tabs.length];else if(k==='Home')n=tabs[0];else if(k==='End')n=tabs[tabs.length-1];if(n){e.preventDefault();select(n,true);}});
    });
  });

  // Back to top: appears after the hero, eases back up
  var tt=document.querySelector('.to-top');
  if(tt){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var onScroll=function(){tt.classList.toggle('show',window.scrollY>700)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  function toTop(e){
    if(e)e.preventDefault();
    if(reduce){window.scrollTo({top:0,behavior:'instant'});return;}
    var startY=window.scrollY, t0=null, dur=Math.min(1100,350+startY/6);
    var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
    function step(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/dur);window.scrollTo({top:startY*(1-ease(p)),behavior:'instant'});if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  tt.addEventListener('click',toTop);
  document.querySelectorAll('a[href="#"]').forEach(function(a){if(a.textContent.trim()==='Back to top')a.addEventListener('click',toTop)});
  }
})();
