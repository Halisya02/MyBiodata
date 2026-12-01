/* Halisya portfolio - shared script for all pages */
(function(){
var $=function(i){return document.getElementById(i)};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}

/* ---- Toast notification ---- */
var toast=$('toast'),tt;
function notify(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2800)}

/* ---- Language EN / BM (navigation, headings, buttons, intro) ---- */
var BM={'Home':'Utama','About':'Tentang','Education':'Pendidikan','Experience':'Pengalaman','Family':'Keluarga','Music & Movies':'Muzik & Filem','Gallery':'Galeri',
'Biodata':'Biodata','About Me':'Tentang Saya','Quick Facts':'Fakta Ringkas','Image Map':'Peta Imej','Skills':'Kemahiran','Music':'Muzik','Movies':'Filem','Links':'Pautan',
'Education Journey':'Perjalanan Pendidikan','Family Members':'Ahli Keluarga','Favourite Movies':'Filem Kegemaran','Skill Levels':'Tahap Kemahiran','Ordered List':'Senarai Bertertib',
'Other Types':'Jenis Lain','Unordered':'Tidak Bertertib','Local Video':'Video Tempatan','YouTube Video':'Video YouTube','Local Links & Anchors':'Pautan Tempatan & Anchor',
'External Links with Thumbnails':'Pautan Luar dengan Thumbnail','Explore My Portfolio':'Terokai Portfolio Saya','Explore Each Chapter':'Terokai Setiap Bab',
'Replay Animation':'Main Semula Animasi','Play a Synth Note':'Mainkan Nota Synth',
'Welcome to my personal space on the web. This portfolio shares my studies, experience, family and favourite things.':'Selamat datang ke ruang peribadi saya di web. Portfolio ini berkongsi pengajian, pengalaman, keluarga dan perkara kegemaran saya.',
'Personal background, strengths and interests.':'Latar belakang, kekuatan dan minat peribadi.','Academic journey from school to university.':'Perjalanan akademik dari sekolah ke universiti.',
'Internship, projects, skills and teamwork.':'Latihan industri, projek, kemahiran dan kerja berpasukan.','The people I call home.':'Insan yang saya panggil rumah.',
'Favourite songs, films and videos.':'Lagu, filem dan video kegemaran.','Pictures, memories and useful links.':'Gambar, kenangan dan pautan berguna.'};
function lang(l){set('lang',l);document.documentElement.lang=l=='bm'?'ms':'en';
 document.querySelectorAll('[data-i18n]').forEach(function(e){if(!e.dataset.en)e.dataset.en=e.textContent.trim();e.textContent=(l=='bm'&&BM[e.dataset.en])||e.dataset.en})}
document.querySelectorAll('[data-lang]').forEach(function(b){b.onclick=function(){lang(b.dataset.lang);notify(b.dataset.lang=='bm'?'Bahasa Malaysia dipilih':'English selected')}});
if(get('lang')=='bm')lang('bm');

/* ---- Accessibility: font size, contrast, theme ---- */
var fs=parseFloat(get('fs')||1);
function setFs(v){fs=Math.min(1.4,Math.max(.8,Math.round(v*10)/10));document.documentElement.style.setProperty('--fs',fs);set('fs',fs)}
setFs(fs);
$('fm').onclick=function(){setFs(fs-.1)};$('fp').onclick=function(){setFs(fs+.1)};$('f0').onclick=function(){setFs(1)};
function flag(cls,id,key,msg){if(get(key)=='1')document.body.classList.add(cls);
 $(id).onclick=function(){var on=document.body.classList.toggle(cls);set(key,on?'1':'0');notify(msg+(on?' on':' off'))}}
flag('contrast','ct','ct','High contrast');flag('light','mode','lt','Light theme');

/* ---- Placeholder images (replace with real photos) ---- */
function svg(c,t,w,h){return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="#050510"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="'+w*0.8+'" cy="'+h*0.25+'" r="'+h*0.12+'" fill="rgba(255,255,255,.35)"/><text x="50%" y="58%" font-family="Verdana" font-size="'+h*0.2+'" fill="#fff" text-anchor="middle">'+t+'</text></svg>')}
document.querySelectorAll('img[data-c]').forEach(function(i){var big=!!i.closest('.grid');i.src=svg(i.dataset.c,i.dataset.t,big?400:200,big?280:200)});
var mi=$('mapimg');
if(mi)mi.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="160"><rect width="200" height="160" fill="#4c1d95"/><rect x="200" width="200" height="160" fill="#0e7490"/><rect x="400" width="200" height="160" fill="#9d174d"/><circle cx="500" cy="80" r="62" fill="#fff" opacity=".18"/><g font-family="Verdana" font-size="22" text-anchor="middle" fill="#fff"><text x="100" y="88">Music</text><text x="300" y="88">Movies</text><text x="500" y="88">Gallery</text></g></svg>');

/* ---- Clock, year, greeting, typing ---- */
function tick(){var d=new Date();$('clock').textContent=d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString('en-GB')}
tick();setInterval(tick,1000);
$('year').textContent=new Date().getFullYear();
var h=new Date().getHours(),g=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
if($('greet'))$('greet').textContent=g+'! Welcome to my portfolio.';
var ty=$('typing');
if(ty){var L=['Information Management Student','Future Entrepreneur','Technology Enthusiast'],li=0,ci=0,del=false;
(function type(){var s=L[li];ty.textContent='> '+s.slice(0,ci)+'_';
 if(!del&&ci<s.length){ci++;setTimeout(type,80)}else if(!del){del=true;setTimeout(type,1200)}
 else if(ci>0){ci--;setTimeout(type,35)}else{del=false;li=(li+1)%L.length;setTimeout(type,300)}})()}
setTimeout(function(){notify(g+'! Thanks for visiting.')},1200);

/* ---- Scroll reveal, skill bars, 3D tilt ---- */
function bars(){document.querySelectorAll('.bar i').forEach(function(b){b.style.width='0';setTimeout(function(){b.style.width=b.dataset.w},60)})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');if(e.target.id==='skills')bars()}})},{threshold:.1});
document.querySelectorAll('section').forEach(function(s){io.observe(s)});
if($('replay'))$('replay').onclick=function(){bars();notify('Animation replayed!')};
document.querySelectorAll('.glass').forEach(function(c){
 c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.transform='perspective(800px) rotateY('+((e.clientX-r.left)/r.width-.5)*4+'deg) rotateX('+(-((e.clientY-r.top)/r.height-.5))*4+'deg)'});
 c.addEventListener('mouseleave',function(){c.style.transform=''})});

/* ---- Audio ---- */
var p=$('player'),eq=$('eq');
if(p){p.onplay=function(){eq.classList.add('on');notify('Music playing')};p.onpause=p.onended=function(){eq.classList.remove('on')}}
if($('bell'))$('bell').onclick=function(){var A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),n=A.createGain();
 o.type='triangle';o.frequency.value=523;o.frequency.linearRampToValueAtTime(784,A.currentTime+.4);o.connect(n);n.connect(A.destination);
 n.gain.setValueAtTime(.3,A.currentTime);n.gain.exponentialRampToValueAtTime(.001,A.currentTime+1);o.start();o.stop(A.currentTime+1);notify('Synth note played')};

/* ---- Lightbox, back to top ---- */
var lb=$('lb');
document.querySelectorAll('#gallery img').forEach(function(i){i.onclick=function(){lb.querySelector('img').src=i.src;lb.style.display='flex'}});
lb.onclick=function(){lb.style.display='none'};
var up=$('up');
onscroll=function(){up.style.display=scrollY>500?'block':'none'};
up.onclick=function(){scrollTo({top:0,behavior:'smooth'})};

/* ---- 3D rotating particle sphere background ---- */
var cv=$('bg'),cx=cv.getContext('2d'),W,H,pts=[],N=380,ang=0,mx=0,my=0;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}size();addEventListener('resize',size);
for(var i=0;i<N;i++){var u=Math.random()*2-1,t=Math.random()*6.283,r=Math.sqrt(1-u*u);pts.push([r*Math.cos(t),u,r*Math.sin(t)])}
function draw(){var lt=document.body.classList.contains('light');cx.clearRect(0,0,W,H);ang+=.004;
 var R=Math.min(W,H)*.38,ca=Math.cos(ang+mx),sa=Math.sin(ang+mx),cb=Math.cos(my),sb=Math.sin(my);
 var q=pts.map(function(p){var x=p[0]*ca-p[2]*sa,z=p[0]*sa+p[2]*ca,y=p[1]*cb-z*sb;z=p[1]*sb+z*cb;var s=1/(2-z*.5);return[W/2+x*R*s*1.6,H/2+y*R*s*1.6,z]});
 for(var i=0;i<N;i++){for(var j=i+1;j<N;j+=7){var dx=q[i][0]-q[j][0],dy=q[i][1]-q[j][1],d=dx*dx+dy*dy;
  if(d<2200){cx.strokeStyle='rgba('+(lt?'109,40,217':'139,92,246')+','+(1-d/2200)*.35+')';cx.beginPath();cx.moveTo(q[i][0],q[i][1]);cx.lineTo(q[j][0],q[j][1]);cx.stroke()}}
  cx.fillStyle=q[i][2]>0?(lt?'#0e7490':'#22d3ee'):(lt?'#be185d':'#f472b6');cx.globalAlpha=.35+.65*(q[i][2]+1)/2;cx.beginPath();cx.arc(q[i][0],q[i][1],1.6,0,6.283);cx.fill()}
 cx.globalAlpha=1;requestAnimationFrame(draw)}
draw();
var gl=$('glow');
addEventListener('mousemove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px';mx=(e.clientX/W-.5)*1.2;my=(e.clientY/H-.5)*.6});
})();
