const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const choose = (english, chinese) => cn ? chinese : english;
const asset = name => name;
const photos = [
  ['free','At the line','罚球线前','2005','Sgt. Joseph A. Lee','Kobe_Bryant_8.jpg','PD'],
  ['dunk','Above the rim','篮筐之上','2005','Cpl. Megan Stiner','Kobe_Bryant_dunk.jpg','PD'],
  ['battier','Over Battier','迎着巴蒂尔出手','2009','steve.lanctot','Kobe_Bryant_Shane_Battier.jpg','by/2.0'],
  ['utah','Game 4 in Utah','犹他，第四场','2008','Stephanie Young Merzel','Kobe_Bryant_2008_Utah_Jazz_Game_4.jpg','by/2.0'],
  ['jump','Team USA · No. 10','美国队 10 号','2012','Tim Shelby','Bryant_jumpshot.jpg','by/2.0'],
  ['drive','Finding a lane','突破','2013','scott mecum','Kobe_Bryant,_Los_Angeles_Lakers_vs_Dallas_Mavericks.jpg','by/2.0'],
  ['warmup','Before tip-off','赛前热身','2015','Keith Allison','Kobe_Bryant_warming_up.jpg','by-sa/2.0'],
  ['parade','Victory parade','夺冠巡游','2009','LDCross','Kobe_Bryant_Disney_Parade.jpg','by/2.0'],
  ['game','February 10 · Farewell season','2 月 10 日 · 告别赛季','2016','Erik Drost','Kobe_Bryant_-_24335865724.jpg','by/2.0'],
  ['arena','Banners and retired jerseys','冠军旗帜与退役球衣','2024','Troutfarm27','Lakers_banners_&_retired_jerseys_2024.jpg','by/4.0']
];
const source = photo => 'https://commons.wikimedia.org/wiki/File:' + photo[5];
const pref = (key, value) => {
  try {
    if(value === undefined) return localStorage.getItem('824-'+key);
    localStorage.setItem('824-'+key, value);
  } catch {}
};
let cn = pref('language') !== 'en';
let frame = 0, selected = -1, chapter = '#home', currentYear = 0;
let era = 'all';
const modal = $('#modal'), content = $('#content'), goal = $('#goal');
const music = $('#song'), panel = $('#musicPanel');
const tracks = [
  {title:'See You Again',artist:'Wiz Khalifa feat. Charlie Puth',url:'assets/again.mp3',seconds:229.56},
  {title:'Before the Lights',artist:'Gemini',url:'assets/lights.m4a',seconds:90.8}
];
let current = 0, wantsMusic = pref('music') !== 'off', blocked = false;
const translated = all('[data-en]').map(el=>[el,el.innerHTML,el.dataset.en]);
const labels = {
  menu:['Menu','菜单'], close:['Close','关闭'],language:['切换为中文','Switch to English'],
  prevFrame:['Previous photograph','上一张照片'], nextFrame:['Next photograph','下一张照片'],
  prevYear:['Previous year','上一个年份'], nextYear:['Next year','下一个年份'],
  backPlay:['Previous possession','上一回合'],nextPlay:['Next possession','下一回合'],play:['Possession','回合'],
  musicPanel:['Music player','音乐播放器'],dismissMusic:['Close panel','关闭面板'],seek:['Track position','播放进度'],
  previous:['Previous track','上一首'],following:['Next track','下一首'],repeatSong:['Repeat one','单曲循环'],
  nav:['Chapters','章节'],goal:['Your goal','你的目标']
};
function translate(){
  document.documentElement.lang=choose('en','zh-CN');
  translated.forEach(([el,zh,en])=>el.innerHTML=choose(en,zh));
  for(const [id,names] of Object.entries(labels)) $('#'+id).setAttribute('aria-label',choose(...names));
  $('.yearTrack').setAttribute('aria-label',choose('Career years','生涯年份'));
  $('.signature').setAttribute('aria-label',choose('Kobe Bryant signature','科比签名'));
  goal.placeholder=choose('I’ll keep showing up for…','我会坚持……');
  goal.setCustomValidity('');
  all('#photos button').forEach((btn,i)=>{
    const name=photos[byKey(btn.dataset.key)][cn?2:1];
    btn.querySelector('img').alt=name;
    btn.querySelector('.photoName').textContent=name;
  });
  showFrame(frame); renderYear(currentYear);renderPlay();soundLabel();
  if(blocked) hint();
  if(tracks[current].local) $('#artist').textContent=choose('Local music','本地音乐');
}
$('#language').onclick=()=>{cn=!cn;pref('language',cn?'zh-CN':'en');translate();menu(false)};
function menu(open){
  $('header').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
  if(open)openMusic(false);
}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
const sections=all('nav a').map(a=>[a,$(a.hash)]);
function pagePosition(){
  $('header').classList.toggle('solid',scrollY>30);
  const position=Math.min(200,innerHeight*.32);
  chapter=sections.filter(([,el])=>el.getBoundingClientRect().top<=position).pop()?.[0].hash||'#home';
  for(const [a] of sections){
    a.classList.toggle('active',a.hash===chapter);
    if(a.hash===chapter)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',pagePosition,{passive:true});
window.addEventListener('resize',()=>{pagePosition();if(innerWidth>960)menu(false);centerTab()});
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu')) menu(false);
  if(!e.composedPath().includes(panel)&&!e.target.closest('#sound')) openMusic(false);
});
function swipe(el,go){
  let origin;
  el.addEventListener('touchstart',e=>{
    origin=e.touches.length===1&&!e.target.closest('input')?e.touches[0]:null;
  },{passive:true});
  el.addEventListener('touchcancel',()=>origin=null);
  el.addEventListener('touchend',e=>{
    if(!origin)return;
    const dx=e.changedTouches[0].clientX-origin.clientX, dy=e.changedTouches[0].clientY-origin.clientY;
    origin=null;
    if(Math.abs(dx)>46 && Math.abs(dx)>Math.abs(dy)*1.6)go(dx<0?1:-1);
  },{passive:true});
}
function showFrame(i){
  frame=(i+3)%3;
  const p=photos[[0,4,6][frame]], img=$('.portrait img');
  const path='assets/'+p[0]+'.webp';
  if(img.getAttribute('src')!==path)img.src=path;
  img.alt=p[cn?2:1]+' · '+p[3]+' · '+p[4];
  $('.portrait').dataset.frame=frame;
  $('#count').textContent='0'+(frame+1);
  $('.rail i').style.transform='translateX('+frame*100+'%)';
}
$('#prevFrame').onclick=()=>showFrame(frame-1);
$('#nextFrame').onclick=()=>showFrame(frame+1);
swipe($('.hero'),step=>showFrame(frame+step));
// Static dust in the stadium light.
{
  let seed=824;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const dust=document.createDocumentFragment();
  for(let i=0;i<510;i++){
    const el=document.createElement('i');
    const x=random(),y=random();
    if((x>.635&&x<.845&&y<.7)||(x<.42&&y<.78&&random()<.78))continue;
    el.style.cssText='left:'+100*x+'%;top:'+100*y+'%;--d:'+(0.6+random()**4*2.4)+'px;--a:'+(.10+random()**2*.58);
    dust.append(el);
  }
  $('#flecks').append(dust);
}
const byKey=key=>photos.findIndex(p=>p[0]===key);
const focus={dunk:'54% 30%',free:'52% 0%',battier:'50% 9%',parade:'55% 6%',game:'50% 0%',jump:'33% 0%',utah:'55% 0%',warmup:'50% 3%',drive:'50% 6%',arena:'50% 6%'};
const strip=$('.yearTrack');
moments.forEach((m,i)=>{
  const btn=document.createElement('button');
  btn.id='year-'+m.year;
  btn.setAttribute('role','tab');
  btn.setAttribute('aria-controls','moment');
  btn.textContent=m.year;
  btn.onclick=()=>renderYear(i,true);
  strip.append(btn);
});
function centerTab(smooth=false){
  const tab=strip.children[currentYear];
  strip.scrollTo({left:tab.offsetLeft+(tab.offsetWidth-strip.clientWidth)/2,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
}
function renderYear(next,update=false){
  currentYear=Math.max(0,Math.min(moments.length-1,next));
  const m=moments[currentYear], [title,copy]=cn?m.zh:m.en;
  const p=photos[byKey(m.photo)];
  $('#year').textContent=m.year;
  $('#event').textContent=title; $('#story').textContent=copy;
  $('#record').href=m.source; $('#toFinal').hidden=m.year!==2016;
  $('#moment').setAttribute('aria-labelledby','year-'+m.year);
  $('#momentImg').src='assets/'+p[0]+'.webp';
  $('#momentImg').alt=p[cn?2:1];
  $('#momentImg').style.objectPosition=focus[p[0]];
  $('#viewMoment').setAttribute('aria-label',choose('View photograph','查看完整照片')+' · '+p[cn?2:1]);
  $('#momentCredit').textContent=choose('Archive photo · ','资料照片 · ')+p[3]+' · '+p[cn?2:1]+' · '+p[4];
  $('#viewMoment').onclick=()=>photoView(byKey(p[0]));
  $('#prevYear').disabled=currentYear===0;
  $('#nextYear').disabled=currentYear===moments.length-1;
  [...strip.children].forEach((btn,i)=>{
    btn.setAttribute('aria-selected',i===currentYear);
    btn.tabIndex=i===currentYear?0:-1;
  });
  centerTab(update);
  if(update) history.replaceState(null,'','#career-'+m.year);
}
function deepLink(){
  const i=moments.findIndex(m=>location.hash==='#career-'+m.year);
  if(i>=0){renderYear(i);$('#career').scrollIntoView({behavior:'instant'})}
}
window.addEventListener('hashchange',deepLink);
$('#prevYear').onclick=()=>renderYear(currentYear-1,true);
$('#nextYear').onclick=()=>renderYear(currentYear+1,true);
swipe($('#moment'),step=>renderYear(currentYear+step,true));
strip.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();
  renderYear(({Home:0,End:moments.length-1,ArrowRight:currentYear+1,ArrowLeft:currentYear-1})[e.key],true);
  strip.children[currentYear].focus({preventScroll:true});
};
// Music pauses while a simulated court sequence is in progress.
function stamp(s){const n=Math.floor(s||0);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function paint(input){input.style.setProperty('--progress',100*input.value/input.max+'%')}
function progress(){
  const length=Number.isFinite(music.duration)?music.duration:tracks[current].seconds;
  $('#seek').max=length||1;$('#seek').value=music.currentTime||0;
  $('#elapsed').textContent=stamp(music.currentTime);$('#duration').textContent=stamp(length);
  paint($('#seek'));
}
function soundLabel(){
  const on=!music.paused&&!music.ended;
  const title=on?choose('Pause music','暂停音乐'):choose('Play music','播放音乐');
  for(const btn of [$('#quick'),$('#playSong')]){
    btn.setAttribute('aria-label',title);btn.title=title;btn.classList.toggle('playing',on);
  }
  $('.musicTools').classList.toggle('playing',on);
  $('#audioText').textContent=tracks[current].title;
  $('#sound').title=choose('Music player','音乐播放器')+' · '+tracks[current].title;
  $('#sound').setAttribute('aria-label',$('#sound').title);
  $('#repeatSong').setAttribute('aria-pressed',music.loop);
  $('#repeatSong').title=choose('Repeat one','单曲循环');
}
function hint(){
  blocked=true;
  $('#musicNote').textContent=choose('Press play to start the music.','轻触播放键开始收听。');
}
function failed(error){
  if(error?.name==='AbortError')return;
  if(error?.name==='NotAllowedError')hint();
  else $('#musicNote').textContent=choose('Could not play this track. Choose a different one.','此曲目暂时无法播放，请切换曲目。');
  soundLabel();
}
function stopMusic(){
  wantsMusic=false;pref('music','off');blocked=false;
  resumeSong=false;music.pause();soundLabel();
  $('#musicNote').textContent=choose('Music off.','音乐已关闭。');
}
async function startSong(automatic=false){
  if(!automatic){
    wantsMusic=true;pref('music','on');
    if(sequence||bus){stopCourt(false);stopSequence();renderPlay()}
  }
  if(!wantsMusic)return;
  blocked=false;$('#musicNote').textContent='';
  try{await music.play()}catch(e){failed(e)}
}
function toggleSong(){if(music.paused)startSong();else stopMusic()}
function selectSong(index,autoplay=true){
  current=(index+tracks.length)%tracks.length;
  const track=tracks[current];
  if(music.getAttribute('src')!==track.url){music.pause();music.src=track.url}
  $('#trackName').textContent=track.title;
  $('#artist').textContent=track.local?choose('Local music','本地音乐'):track.artist;
  $('#songs').replaceChildren();
  tracks.forEach((t,i)=>{
    const btn=document.createElement('button');
    btn.textContent=String(i+1).padStart(2,'0')+'　'+t.title;
    btn.setAttribute('aria-current',String(i===current));
    btn.onclick=()=>i===current?toggleSong():selectSong(i);
    $('#songs').append(btn);
  });
  progress();soundLabel();
  if(autoplay)startSong();
}
function openMusic(open){
  panel.hidden=!open;
  $('#sound').setAttribute('aria-expanded',open);
  if(open)menu(false);
}
$('#sound').onclick=()=>{openMusic(panel.hidden);if(!panel.hidden&&blocked&&wantsMusic&&!sequence&&!bus)startSong()};
$('#dismissMusic').onclick=()=>{openMusic(false);$('#sound').focus()};
$('#quick').onclick=$('#playSong').onclick=toggleSong;
$('#stopMusic').onclick=()=>{stopMusic();openMusic(false);$('#sound').focus()};
$('#previous').onclick=()=>selectSong(current-1);
$('#following').onclick=()=>selectSong(current+1);
$('#repeatSong').onclick=()=>{music.loop=!music.loop;soundLabel()};
$('#seek').oninput=e=>{
  if(Number.isFinite(music.duration))music.currentTime=+e.target.value;
  paint(e.target);
};
$('#volume').oninput=e=>{music.volume=+e.target.value;paint(e.target)};
music.volume=.55;
paint($('#volume'));
music.onloadedmetadata=music.ontimeupdate=progress;
music.onplay=()=>{blocked=false;$('#musicNote').textContent='';soundLabel()};
music.onpause=soundLabel;music.onerror=failed;
music.onended=()=>{if(wantsMusic)selectSong(current+1)};
$('#pickSong').onclick=()=>$('#files').click();
$('#files').onchange=e=>{
  const i=tracks.length;
  for(const f of e.target.files)tracks.push({title:f.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(f),local:true});
  e.target.value='';
  if(tracks.length>i)selectSong(i);
};
const plays = [
  ['1:48',88,49,'Eight points down. Three seconds to the first basket.','落后八分。三秒后，科比将投进反击的第一球。'],
  ['1:45',90,51,'He gets to the rim. Six to go.','突破上篮，还差六分。'],
  ['1:27',92,53,'A pull-up jumper cuts it to four.','急停跳投，分差缩小到四分。'],
  ['59.7',95,56,'A three. One point between them.','三分命中，只差一分。'],
  ['31.6',97,58,'A two-point jumper. The Lakers lead by one.','急停跳投，两分命中。湖人反超一分。'],
  ['14.8',99,60,'Two free throws. Sixty points.','两罚全中。第六十分。'],
  ['4.1',101,60,'A final assist to Clarkson for the dunk. Kobe checks out with 4.1 seconds left.','长传助攻克拉克森扣篮。还剩 4.1 秒，科比被换下。']
];
let position = 0;
let sequence;
let ctxFX, noise, bus, enabled=true, resumeSong=false, tail, unavailable=false;
function labelFX(){
  $('#courtSound').setAttribute('aria-pressed',String(enabled));
  $('#courtSound').textContent=unavailable?choose('Sound unavailable','当前无法播放音效'):
  choose('Court effects · '+(enabled?'On':'Off'),'模拟现场声 · '+(enabled?'开':'关'));
}
function stopCourt(resume=true){
  clearTimeout(tail);
  if(bus){
    const t=ctxFX.currentTime, old=bus;
    old.gain.setTargetAtTime(0,t,.023);
    setTimeout(()=>old.disconnect(),170);
    bus=null;
  }
  const restart=resume && wantsMusic && resumeSong && !document.hidden;
  resumeSong=false;
  if(restart) startSong(true);
}
function burst(from,to,q,delay,length,level,attack=.02){
  const t=ctxFX.currentTime+delay;
  const src=ctxFX.createBufferSource(), filter=ctxFX.createBiquadFilter(), env=ctxFX.createGain();
  src.buffer=noise;src.loop=true;
  filter.type='bandpass';filter.Q.value=q;
  filter.frequency.setValueAtTime(from,t);
  filter.frequency.exponentialRampToValueAtTime(to,t+length);
  env.gain.setValueAtTime(.0001,t);
  env.gain.exponentialRampToValueAtTime(level,t+attack);
  env.gain.exponentialRampToValueAtTime(.0001,t+length);
  src.connect(filter).connect(env).connect(bus);
  src.start(t,Math.random());src.stop(t+length+.04);
}
function court(play){
  if(!enabled)return;
  try {
    if(!ctxFX){
      ctxFX=new (window.AudioContext||window.webkitAudioContext)();
      noise=ctxFX.createBuffer(1,ctxFX.sampleRate*4,ctxFX.sampleRate);
      const samples=noise.getChannelData(0);
      for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
    }
    if(ctxFX.state==='suspended')ctxFX.resume().catch(()=>{enabled=false;unavailable=true;stopCourt();labelFX()});
    if(!bus){
      bus=ctxFX.createGain();bus.gain.value=.54;bus.connect(ctxFX.destination);
      resumeSong=!music.paused;if(resumeSong)music.pause();
    }
    const swell=[.12,.28,.36,.55,.89,.52,.82][play];
    burst(360,590,.8,0,6.2,.19,.24);
    if(play!==5){
      burst(148,72,2,0,.32,2,.009);
      burst(1140,1970,24,.21,.21,.29);
      burst(2040,1330,32,.36,.13,.18);
    }
    if(play===6)burst(260,90,1.8,.44,.45,1.9);
    if(play)burst(4600,950,.8,.48,.34,.16);
    burst(490,790,1,.45,4.8,swell,.42);
    burst(1300,920,1.4,.62,3.6,swell*.54,.48);
    if(!sequence){clearTimeout(tail);tail=setTimeout(()=>stopCourt(),2600);}
  } catch {enabled=false;unavailable=true;stopCourt();labelFX();}
}
$('#courtSound').onclick=()=>{
  enabled=!enabled;unavailable=false;
  if(enabled) court(position);else stopCourt();
  labelFX();
};
function renderPlay() {
  labelFX();
  const [time,score,points,en,zh] = plays[position];
  $('#clock').textContent = time;
  $('#score').textContent = score;
  $('#score').classList.toggle('ahead',score>96);
  $('#call').textContent = choose(en,zh);
  $('#points').textContent = choose('Bryant  /  '+points+' PTS','科比  /  '+points+' 分');
  $('#play').value = position;
  $('#play').setAttribute('aria-valuetext',time+' · '+score+'–96');
  paint($('#play'));
  $('#nextPlay').disabled = position === plays.length-1;
  $('#backPlay').disabled = position === 0;
  $('#autoPlay').classList.toggle('playing',Boolean(sequence));
  $('#autoPlay').textContent = sequence ? choose('Pause','暂停') :
    position === plays.length-1 ? choose('Replay','重播') : choose('Play','播放回合');
}
function stopSequence() {
  clearInterval(sequence);
  sequence = null;
}
function seek(index,preview=false) {
  stopCourt();
  stopSequence();
  position = Math.min(plays.length-1,Math.max(0,index));
  renderPlay();
  if(preview) court(position);
}
$('#play').oninput = event => seek(+event.target.value);
$('#backPlay').onclick = () => seek(position-1,true);
$('#nextPlay').onclick = () => seek(position+1,true);
swipe($('.board'),step => seek(position+step,true));
$('#autoPlay').onclick = () => {
  if (sequence) return seek(position);
  if (position === plays.length-1) position = 0;
  clearTimeout(tail);
  sequence = setInterval(() => {
    position++;
    if (position === plays.length-1) stopSequence();
    renderPlay();
    court(position);
  }, 2850);
  court(position);
  renderPlay();
};
document.addEventListener('visibilitychange',() => {
  if(document.hidden && (sequence || bus)) seek(position);
});

new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting && (sequence || bus))seek(position);
}).observe($('.board'));
let exportUrl;
let exportJob = 0;
function clearExport() {
  exportJob++;
  if(exportUrl) URL.revokeObjectURL(exportUrl);
  exportUrl = null;
}
function show() {
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function photoView(index) {
  selected = (index + photos.length) % photos.length;
  clearExport();
  const photo = photos[selected];
  const title = choose(photo[1],photo[2]);
  modal.setAttribute('aria-label',title);
  content.innerHTML =
    '<img alt="'+title+'" src="'+asset('assets/'+photo[0]+'.webp')+'">'+
    '<figcaption>'+title+' · '+photo[3]+' · '+photo[4]+'</figcaption>'+
    '<div class="lightControls"><button class="prev circle" aria-label="'+choose('Previous','上一张')+'"></button>'+
    '<a target="_blank" rel="noopener noreferrer" href="'+source(photo)+'">'+choose('Original file','原片出处')+'</a>'+
    '<button class="next circle" aria-label="'+choose('Next','下一张')+'"></button></div>';
  $('#content .prev').onclick = () => stepPhoto(-1);
  $('#content .next').onclick = () => stepPhoto(1);
  if (photo[6] === 'PD') {
    const save = document.createElement('button');
    save.className = 'download';
    save.textContent = choose('Save 4K wallpaper','保存 4K 壁纸');
    save.onclick = async () => {
      const generation = exportJob;
      const image = $('#content img');
      await image.decode();
      if(generation !== exportJob) return;
      const canvas = document.createElement('canvas');
      canvas.width = 2160;
      canvas.height = 3840;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#080808';
      ctx.fillRect(0,0,2160,3840);
      const k=Math.max(2160/image.naturalWidth,3220/image.naturalHeight);
      ctx.drawImage(image,(2160-image.naturalWidth*k)/2,1970-image.naturalHeight*k/2,image.naturalWidth*k,image.naturalHeight*k);
      const fade = ctx.createLinearGradient(0,360,0,3580);
      fade.addColorStop(0,'#080808');
      fade.addColorStop(.1,'transparent');
      fade.addColorStop(.68,'transparent');
      fade.addColorStop(1,'#080808');
      ctx.fillStyle = fade;
      ctx.fillRect(0,360,2160,3220);
      ctx.font = '172px Anton, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f2f0e9';
      ctx.fillText('MAMBA MENTALITY',1080,3390);
      ctx.font = 'bold 46px Arial';
      ctx.fillStyle = '#d6b782';
      ctx.fillText('K O B E    B R Y A N T      /      8    +    2 4',1080,3530);
      saveCanvas(canvas,'824-'+photo[0]);
    };
    content.append(save);
  }
  show();
}
photos.forEach((photo,i) => {
  const button=document.createElement('button');
  button.dataset.key=photo[0];
  button.dataset.era=i<2?'8':i===9||i===4?'other':'24';
  if(['utah','jump','game','arena'].includes(photo[0]))button.className='wide';
  button.innerHTML='<img loading="lazy" decoding="async" src="assets/'+photo[0]+'.webp" alt="">'+
    '<span class="caption"><b class="photoName"></b><span>'+photo[3]+'</span></span><small>'+photo[4]+'</small>';
  button.querySelector('img').style.objectPosition=focus[photo[0]];
  button.onclick=()=>photoView(i);
  $('#photos').append(button);
});
const order=['free','dunk','utah','battier','parade','jump','drive','warmup','game','arena'];
order.forEach(key=>$('#photos').append($('#photos [data-key="'+key+'"]')));
all('[data-era]').filter(b=>b.closest('#filters')).forEach(btn=>{
  btn.onclick=()=>{
    era=btn.dataset.era;
    all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    all('#photos button').forEach(b=>b.hidden=era!=='all'&&b.dataset.era!==era);
  };
});
function stepPhoto(dir){
  if(selected<0)return;
  let keys=all('#photos button:not([hidden])').map(b=>b.dataset.key);
  const key=photos[selected][0];
  if(!keys.includes(key)||location.hash.startsWith('#career'))keys=order;
  photoView(byKey(keys[(keys.indexOf(key)+dir+keys.length)%keys.length]));
}
swipe(content,stepPhoto);
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===content)modal.close()};
modal.onclose=()=>{clearExport();selected=-1;content.replaceChildren()};
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if(!panel.hidden){openMusic(false);$('#sound').focus()}
    if($('header').classList.contains('open')){menu(false);$('#menu').focus()}
  }
  if(event.target.matches('input')||!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.ctrlKey||event.metaKey)return;
  const dir=event.key==='ArrowLeft'?-1:1;
  if(modal.open)stepPhoto(dir);
  else if(!panel.hidden)return;
  else if(chapter==='#home')showFrame(frame+dir);
  else if(chapter==='#career')renderYear(currentYear+dir,true);
  else if(chapter==='#final')seek(position+dir,true);
});
$('#about').onclick = () => {
  modal.setAttribute('aria-label',choose('Credits & sources','照片与来源'));
  const list = photos.map(photo => {
    const license = photo[6] === 'PD' ? choose('Public domain','公有领域') :
      '<a href="https://creativecommons.org/licenses/'+photo[6]+'/" target="_blank" rel="noopener noreferrer">CC '+photo[6].replace('/',' ').toUpperCase()+'</a>';
    return '<li><a href="'+source(photo)+'" target="_blank" rel="noopener noreferrer">'+choose(photo[1],photo[2])+'</a> · <span class="fileTitle">'+photo[5].replaceAll('_',' ')+'</span> · '+photo[3]+' · '+photo[4]+' · '+license+'</li>';
  }).join('');
  content.innerHTML = '<article><h3>'+choose('Credits & sources','照片与来源')+'</h3><p>'+
    choose('An independent, noncommercial tribute by Ethan. No affiliation with the NBA, Los Angeles Lakers or the Estate of Kobe Bryant. Photographs have been resized, cropped or shown in monochrome. Adapted photos retain the indicated licenses. The empty gym is a 2026 AI illustration. Court effects are simulated.','Ethan 制作的非商业个人致敬站点，与 NBA、洛杉矶湖人队及科比遗产管理方无官方关联。照片经缩放、裁切或黑白处理，改编图片沿用所列许可。空球馆为 2026 年 AI 插图，球场音效为模拟声。')+
    '</p><ul>'+list+'</ul><p><a href="https://commons.wikimedia.org/wiki/File:Kobe_Bryant%27s_signature.svg">Kobe Bryant · '+choose('Signature','签名')+'</a> · <a download="Anton-OFL.txt" href="'+asset('assets/OFL.txt')+'">Anton</a> · <a download="Instrument-OFL.txt" href="'+asset('assets/Instrument-OFL.txt')+'">Instrument Serif</a> / SIL OFL</p>'+
    '<p>'+choose('Career records','生涯资料')+' · '+moments.map(m=>'<a rel="noopener noreferrer" target="_blank" href="'+m.source+'">'+m.year+'</a>').join(' · ')+'</p>'+
    '<p><a rel="noopener noreferrer" target="_blank" href="https://www.nba.com/game/uta-vs-lal-0021501228/play-by-play">'+choose('NBA play-by-play','NBA 逐回合记录')+'</a> · <a rel="noopener noreferrer" target="_blank" href="https://www.hoophall.com/hall-of-famers/kobe-bryant">'+choose('Basketball Hall of Fame','篮球名人堂')+'</a></p>'+
    '<p>'+choose('Music from the original project','原站音乐')+'<br>See You Again · Wiz Khalifa feat. Charlie Puth<br>Before the Lights · Gemini</p></article>';
  show();
};

function saveCanvas(canvas,filename) {
  clearExport();
  const generation = exportJob;
  selected = -1;
  modal.setAttribute('aria-label',choose('Wallpaper preview','壁纸预览'));
  content.textContent = choose('Preparing your wallpaper…','正在制作壁纸…');
  show();
  canvas.toBlob(blob => {
    if(generation !== exportJob) return;
    if(!blob) {
      content.textContent = choose('Could not export this image. Please try again.','图片导出失败，请重试。');
      return;
    }
    exportUrl = URL.createObjectURL(blob);
    const image = new Image();
    image.src = exportUrl;
    image.alt = 'PROJECT 824';
    image.className = 'export';
    const link = document.createElement('a');
    link.className = 'download';
    link.download = filename+'.png';
    link.textContent = choose('Save wallpaper','保存壁纸');
    link.href = exportUrl;
    const hint = document.createElement('p');
    hint.className = 'hint';
    hint.textContent = choose('On mobile, touch and hold the image to save it.','手机或微信内可长按图片保存到相册。');
    if(filename==='Project-824'){
      const preview=document.createElement('div');
      preview.className='lockPreview';
      preview.append(image);
      const clock=document.createElement('span');
      clock.setAttribute('aria-hidden','true');
      clock.textContent='04:00';
      clock.hidden=true;
      preview.append(clock);
      const toggle=document.createElement('button');
      toggle.className='clockToggle';
      toggle.textContent=choose('Preview lock screen clock','模拟锁屏时钟');
      toggle.setAttribute('aria-pressed','false');
      toggle.onclick=()=>{
        clock.hidden=!clock.hidden;
        toggle.setAttribute('aria-pressed',String(!clock.hidden));
      };
      content.replaceChildren(preview,link,toggle,hint);
    }else{
      content.replaceChildren(image,link,hint);
    }
  },'image/png');
}
function wrapPromise(ctx,text,width) {
  const lines = [];
  let line = '';
  for(const token of text.match(/[a-zA-Z0-9']+|./gu) || []) {
    if(ctx.measureText(line+token).width > width && line.trim()) {
      lines.push(line.trim());
      line = '';
    }
    for(const char of token) {
      if(ctx.measureText(line+char).width > width) {
        lines.push(line);
        line = '';
      }
      line += char;
    }
  }
  if(line.trim()) lines.push(line.trim());
  return lines;
}
goal.oninput = () => goal.setCustomValidity('');
$('form').onsubmit = async event => {
  event.preventDefault();
  const text = goal.value.trim();
  if(!text) {
    goal.setCustomValidity(choose('Write your promise first.','请先写下你的目标。'));
    goal.reportValidity();
    return;
  }
  const canvas = document.createElement('canvas');
  const width=1320, height=2868;
  canvas.width=width;
  canvas.height=height;
  const ctx=canvas.getContext('2d');
  const image=new Image();
  image.src=asset('assets/free.webp');
  const job=++exportJob;
  const loaded=await image.decode().then(()=>true,()=>false);
  await document.fonts.ready;
  if(job!==exportJob)return;
  ctx.fillStyle='#070707';
  ctx.fillRect(0,0,width,height);
  if(loaded){
    const photoWidth=1900;
    ctx.filter='grayscale(1) contrast(1.12)';
    ctx.drawImage(image,(width-photoWidth)/2,495,photoWidth,photoWidth*image.naturalHeight/image.naturalWidth);
    ctx.filter='none';
  }
  const shade=ctx.createLinearGradient(0,0,0,height);
  shade.addColorStop(.18,'#070707');
  shade.addColorStop(.30,'#07070722');
  shade.addColorStop(.42,'#07070722');
  shade.addColorStop(.59,'#070707ec');
  shade.addColorStop(.76,'#070707');
  ctx.fillStyle=shade;
  ctx.fillRect(0,0,width,height);
  const edge=92;
  ctx.fillStyle='#d6b782';
  ctx.font='bold 34px Arial';
  ctx.fillText('M A M B A     M E N T A L I T Y',edge,1650);
  let size=112;
  let lines;
  while(true) {
    ctx.font='bold '+size+'px Arial, "Microsoft YaHei", sans-serif';
    lines=wrapPromise(ctx,text,width-2*edge);
    if(lines.length*size*1.25<=480 || size<=36) break;
    size-=2;
  }
  ctx.fillStyle='#f2f0e9';
  lines.forEach((line,i)=>ctx.fillText(line,edge,1690+size+i*size*1.25,width-2*edge));
  ctx.font='32px Anton, sans-serif';
  ctx.fillStyle='#d6b782';
  ctx.fillText('PROJECT 824    /    KOBE BRYANT',edge,2260);
  saveCanvas(canvas,'Project-824');
};
selectSong(0,false);
translate();deepLink();pagePosition();
if(wantsMusic)startSong(true);
