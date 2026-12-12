/* Comic Quiz – shared data and helpers (heroes, questions, realtime link) */
const ink='#1E1B2E';
const W='#fff';
const ln=(d,c=W,w=4.5)=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w+4.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sk=`stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"`;
const star=(n,R,r,cx=50,cy=50)=>{let p=[];for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;p.push((cx+q*Math.cos(a)).toFixed(1)+' '+(cy+q*Math.sin(a)).toFixed(1))}return 'M'+p.join('L')+'Z'};
const ICON={
 spider:(()=>{const L=['M42 48L28 36L22 22','M41 53L24 48L14 40','M41 60L24 64L14 76','M43 65L30 76L26 88'];const R=L.map(d=>d.replace(/(\d+) (\d+)/g,(m,x,y)=>(100-x)+' '+y).replace(/([ML])(\d+)/g,(m,c,x)=>c+(100-x)));
  return [...L,...L.map(d=>d.replace(/([ML])(\d+)/g,(m,c,x)=>c+(100-x)))].map(d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')+`<ellipse cx="50" cy="58" rx="10" ry="14" fill="${ink}" stroke="#fff" stroke-width="3"/><circle cx="50" cy="40" r="7" fill="${ink}" stroke="#fff" stroke-width="3"/>`})(),
 fist:`<rect x="34" y="72" width="32" height="16" rx="3" fill="#7ED957" ${sk}/><rect x="24" y="34" width="52" height="42" rx="10" fill="#7ED957" ${sk}/>${[31,43.5,56,68.5].map(x=>`<rect x="${x-6.5}" y="28" width="13" height="22" rx="6.5" fill="#7ED957" ${sk}/>`).join('')}<path d="M24 60Q42 54 58 62" fill="none" ${sk}/>`,
 reactor:`<circle cx="50" cy="50" r="38" fill="#8FE3FF" opacity=".55"/><circle cx="50" cy="50" r="30" fill="#DDF8FF" ${sk}/><circle cx="50" cy="50" r="21" fill="none" stroke="#3FB6DE" stroke-width="9" stroke-dasharray="7.6 3.4"/><circle cx="50" cy="50" r="10" fill="#fff" ${sk}/>`,
 star:`<path d="${star(5,36,15)}" fill="#fff" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`,
 cosmic:`<path d="${star(12,38,20)}" fill="#FFD23F" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="50" cy="50" r="11" fill="#fff" ${sk}/>`,
 scales:ln('M50 24V80M36 82H64M22 34H78M22 34L14 56M22 34L30 56M78 34L70 56M78 34L86 56')+`<path d="M11 56Q22 72 33 56Z" fill="#fff" ${sk}/><path d="M67 56Q78 72 89 56Z" fill="#fff" ${sk}/><circle cx="50" cy="22" r="5" fill="#fff" ${sk}/>`,
 dagger:`<g transform="rotate(32 50 50)"><path d="M50 8L59 26L57 60H43L41 26Z" fill="#E8EEF2" ${sk}/><path d="M50 14V56" stroke="#9AA7B4" stroke-width="2.5"/><rect x="32" y="60" width="36" height="8" rx="4" fill="#FFD23F" ${sk}/><rect x="45" y="68" width="10" height="17" fill="#3A3346" ${sk}/><circle cx="50" cy="89" r="5" fill="#FFD23F" ${sk}/></g>`,
 antennae:ln('M44 70Q40 46 26 24')+ln('M56 70Q60 46 74 24')+`<circle cx="26" cy="22" r="8" fill="#FFD23F" ${sk}/><circle cx="74" cy="22" r="8" fill="#FFD23F" ${sk}/><path d="M28 90Q50 58 72 90Z" fill="#7ED957" ${sk}/>`,
 flame:`<path d="M50 10C66 28 78 44 74 64C72 80 62 88 50 88C38 88 28 80 26 64C25 52 32 44 38 36C40 46 44 50 49 52C47 40 45 26 50 10Z" fill="#FF6B1F" ${sk}/><path d="M50 44C58 54 63 62 61 70C59 78 55 81 50 81C45 81 41 78 40 71C39 63 45 57 50 44Z" fill="#FFD23F" ${sk}/>`,
 bolt:`<path d="M60 10L30 54H48L38 90L72 42H54L66 10Z" fill="#fff" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`,
 katanas:[-34,34].map(r=>`<g transform="rotate(${r} 50 50)">${ln('M50 8V64','#E8EEF2',5)}<rect x="40" y="64" width="20" height="6" rx="3" fill="#FFD23F" ${sk}/><rect x="46" y="70" width="8" height="20" rx="2" fill="${ink}"/></g>`).join(''),
 claws:[-15,0,15].map(dx=>`<path d="M${46+dx} 74L${58+dx} 10L${56+dx} 74Z" fill="#E8EEF2" ${sk}/>`).join('')+`<rect x="24" y="72" width="52" height="14" rx="7" fill="#FFD23F" ${sk}/>`,
 hammer:`<g transform="rotate(-20 50 50)"><rect x="44.5" y="46" width="11" height="40" rx="3" fill="#8A5A34" ${sk}/><rect x="20" y="18" width="60" height="32" rx="5" fill="#C9D2DB" ${sk}/><path d="M20 34H80" stroke="${ink}" stroke-width="2"/></g>`,
 paw:`<ellipse cx="50" cy="64" rx="17" ry="14" fill="#C9B6FF" ${sk}/>${[[30,44],[42,31],[58,31],[70,44]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="9" fill="#C9B6FF" ${sk}/>`).join('')}`,
 spiral:ln('M50 50a4 4 0 1 1 8 0a8 8 0 1 1-16 0a12 12 0 1 1 24 0a16 16 0 1 1-32 0a20 20 0 1 1 40 0','#FF9EC0',5),
 hourglass:`<path d="M30 16H70L50 50L70 84H30L50 50Z" fill="#D7263D" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`};
const HERO=[
 {n:'Spider-Man',t:'SPIDER',a:'#D7263D',b:'#1C6FD1',i:'spider'},
 {n:'Hulk',t:'HULK',a:'#3FA34D',b:'#7B4FC9',i:'fist'},
 {n:'Iron Man',t:'IRON MAN',a:'#B8162B',b:'#FFC72C',i:'reactor'},
 {n:'Captain America',t:'CAP',a:'#1C6FD1',b:'#D7263D',i:'star'},
 {n:'Captain Marvel',t:'MARVEL',a:'#C8102E',b:'#1C3F94',i:'cosmic'},
 {n:'She-Hulk',t:'SHE-HULK',a:'#3FA34D',b:'#E04E9A',i:'scales'},
 {n:'Gamora',t:'GAMORA',a:'#2E8B57',b:'#1E1B2E',i:'dagger'},
 {n:'Mantis',t:'MANTIS',a:'#5BBF3A',b:'#FFB238',i:'antennae'},
 {n:'Jean Grey',t:'JEAN GREY',a:'#2FA84F',b:'#FFD23F',i:'flame'},
 {n:'Storm',t:'STORM',a:'#4F6275',b:'#9FB3C8',i:'bolt'},
 {n:'Wolverine',t:'WOLVERINE',a:'#FFD23F',b:'#1C6FD1',i:'claws'},
 {n:'Deadpool',t:'DEADPOOL',a:'#B01828',b:'#1E1B2E',i:'katanas'},
 {n:'Thor',t:'THOR',a:'#2F4FA8',b:'#D7263D',i:'hammer'},
 {n:'Black Panther',t:'PANTHER',a:'#4A3778',b:'#1E1B2E',i:'paw'},
 {n:'Scarlet Witch',t:'SCARLET',a:'#B0123A',b:'#5E0B2A',i:'spiral'},
 {n:'Black Widow',t:'WIDOW',a:'#2A2733',b:'#55515F',i:'hourglass'}];
const NH=HERO.length;

const av=i=>{const h=HERO[((i|0)%NH+NH)%NH],fs=Math.min(19,118/h.t.length);return `<span class="av" style="--a:${h.a};--b:${h.b}"><svg viewBox="0 0 100 100" role="img" aria-label="${h.n}"><g transform="translate(50 41) scale(.6) translate(-50 -50)">${ICON[h.i]}</g><text x="50" y="${84-(19-fs)*.3}" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="${fs.toFixed(1)}" letter-spacing=".5" fill="#fff" stroke="${ink}" stroke-width="4.5" paint-order="stroke" stroke-linejoin="round">${h.t}</text></svg></span>`};

{let p=[];for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?37:50;p.push(`${(50+r*Math.cos(a)).toFixed(1)}% ${(50+r*Math.sin(a)).toFixed(1)}%`)}
document.documentElement.style.setProperty('--burst',`polygon(${p.join(',')})`)}
const burst=t=>`<span class="bw"><span class="burst">${t}</span></span>`;
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const sum=a=>a.reduce((x,y)=>x+(+y||0),0);
const marks=r=>`<span class="mks">${r.map(v=>`<span class="mk ${+v?'y':'x'}">${+v?'&#10003;':'&#10007;'}</span>`).join('')}</span>`;

const WORDS=['POW!','ZAP!','BAM!','WHAM!'];
const QS=[
 {q:'Where was Kevin Feige born?',es:'¿Dónde nació Kevin Feige?',o:['Boston','London','Madrid','Tokyo'],c:0,f:'He was born in Boston, USA, in 1973.'},
 {q:'How many times did USC say “NO” to Kevin?',es:'¿Cuántas veces le dijo que NO la universidad USC?',o:['2','3','5','10'],c:2,f:'Five NOs! The sixth time, they said YES. He never gave up.'},
 {q:'What was Marvel’s big problem in the 1990s?',es:'¿Cuál era el gran problema de Marvel en los años 90?',o:['No money','No actors','No comics','No cinemas'],c:0,f:'Marvel went bankrupt and sold Spider-Man and the X-Men.'},
 {q:'Which film came out first, in 2008?',es:'¿Qué película salió primero, en 2008?',o:['Iron Man','Captain America','Thor','The Avengers'],c:0,f:'Iron Man came out first. Captain America is first in the story, not in cinemas.'},
 {q:'Who bought Marvel in 2009?',es:'¿Quién compró Marvel en 2009?',o:['Disney','Netflix','Sony','Warner Bros.'],c:0,f:'Disney paid four billion dollars.'},
 {q:'Which Marvel film was nominated for Best Picture?',es:'¿Qué película de Marvel fue nominada a Mejor Película?',o:['Black Panther','Iron Man','Thor','Ant-Man'],c:0,f:'Black Panther: the first superhero film nominated for Best Picture.'}];
const EXTRA={q:'In 2005, what did Marvel give the bank as a guarantee?',es:'En 2005, ¿qué le dio Marvel al banco como garantía?',o:['Ten heroes','Its cinemas','Its offices','Kevin’s house'],c:0,f:'Ten heroes for a $525 million loan. A huge risk… but it worked.'};

/* final list in mixed order: one who did well, one who did less well; the best land in the middle */
const mix=a=>{const s=a.slice().sort((x,y)=>sum(y.r)-sum(x.r)),h=Math.ceil(s.length/2),hi=s.slice(0,h).reverse(),lo=s.slice(h),L=[],R=[];
 hi.forEach((x,k)=>(k%2?R:L).push(x));const m=L.concat(R.reverse()),o=[];m.forEach((x,k)=>{if(lo[k])o.push(lo[k]);o.push(x)});return o};

/* realtime link: the same messages go through two free public MQTT brokers, so one failing is not a problem */
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const TOPIC='comicquiz-kf-7q3/';
function net(room,subs,onMsg,onStatus){
 const base=TOPIC+room+'/',seen=new Set();let cs=[];
 const status=()=>onStatus(cs.filter(c=>c.connected).length);
 cs=BROKERS.map(u=>{const c=mqtt.connect(u,{clientId:'cq_'+Math.random().toString(16).slice(2,12),clean:true,reconnectPeriod:2500,connectTimeout:9000,keepalive:30});
  c.on('connect',()=>{c.subscribe(subs.map(s=>base+s));status()});
  c.on('close',status);c.on('offline',status);c.on('error',()=>{});
  c.on('message',(t,p)=>{let m;try{m=JSON.parse(p.toString())}catch(e){return}if(!m||!m.mid||seen.has(m.mid))return;seen.add(m.mid);if(seen.size>3000)seen.clear();onMsg(t.slice(base.length),m)});
  return c});
 return {pub(sub,m,retain){m.mid=Math.random().toString(36).slice(2)+Date.now().toString(36);const s=JSON.stringify(m);cs.forEach(c=>c.publish(base+sub,s,{qos:0,retain:!!retain}))},
  end(){cs.forEach(c=>c.end(true))}};
}
