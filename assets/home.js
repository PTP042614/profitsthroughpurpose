/* Hero ribbons + gentle section reveals. No libraries. */
(function(){
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var c=document.getElementById('rib');
if(c&&c.getContext){
 var x=c.getContext('2d'),W,H,seen=true,last=0;
 var R=[{y:.30,a:.20,s:.55,p:0,w:.17,c:'212,163,80'},{y:.56,a:.17,s:.42,p:2.1,w:.21,c:'248,228,146'},{y:.80,a:.15,s:.62,p:4.2,w:.15,c:'192,138,62'}];
 function size(){var d=Math.min(devicePixelRatio||1,1.5);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
 function draw(t){
  x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';x.lineWidth=1;
  var N=W<700?26:44,S=W<700?26:48;
  for(var k=0;k<3;k++){var r=R[k];
   var g=x.createLinearGradient(0,0,W,0),b=.5+.5*Math.sin(t*.35+r.p);
   g.addColorStop(0,'rgba('+r.c+',.34)');g.addColorStop(.28,'rgba('+r.c+',.10)');g.addColorStop(.5,'rgba('+r.c+',.05)');g.addColorStop(.74,'rgba('+r.c+',.12)');g.addColorStop(1,'rgba('+r.c+','+(.28+.14*b)+')');
   x.strokeStyle=g;
   for(var i=0;i<N;i++){var u=i/(N-1);x.beginPath();
    for(var j=0;j<=S;j++){var q=j/S;
     var tw=Math.sin(q*3.4+t*.22*r.s*2+r.p*1.7);
     var y=r.y-(q-.5)*.34+r.a*Math.sin(q*4.2*r.s+t*.3*r.s+r.p)+(u-.5)*r.w*tw+.02*Math.sin(u*5+q*7+t*.4);
     j?x.lineTo(q*W,y*H):x.moveTo(0,y*H)}
    x.stroke()}}
 }
 function loop(n){if(!seen||document.hidden){last=0;return}if(n-last>32){last=n;draw(n/1000+9)}requestAnimationFrame(loop)}
 size();draw(9);
 var w0=innerWidth;addEventListener('resize',function(){if(innerWidth!==w0||calm){w0=innerWidth;size();draw(9)}});
 if(!calm){requestAnimationFrame(loop);
  new IntersectionObserver(function(e){var was=seen;seen=e[0].isIntersecting;if(seen&&!was)requestAnimationFrame(loop)}).observe(c);
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&seen)requestAnimationFrame(loop)})}
}
if(!calm&&'IntersectionObserver' in window){
 var els=[].slice.call(document.querySelectorAll('.sec h2,.sec .lead,.pillar,.bigq,.study,.meet,.bk,.rev,.final h2'));
 var io=new IntersectionObserver(function(a){a.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
 els.forEach(function(e){if(e.getBoundingClientRect().top>innerHeight){e.classList.add('rv');io.observe(e)}});
}
})();
