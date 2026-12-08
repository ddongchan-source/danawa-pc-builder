/* 상세 제원 — 분해 영상 + 부품별 제원 카드
   DNWX.open(product) 로 엽니다. data.js 다음에 불러옵니다. */
(function(){
const D=window.DNW;
const CFG={
  laptop:{media:"laptop",ar:1170/1080,parts:[
    {id:"cover",name:"하판",l:14.615,t:68.241,w:70.256,h:30.648},
    {id:"battery",name:"배터리",l:27.009,t:68.148,w:53.59,h:15.833},
    {id:"ram",name:"메모리",l:34.957,t:65.37,w:21.709,h:8.519},
    {id:"ssd",name:"저장 공간",l:55.214,t:63.148,w:19.487,h:6.852},
    {id:"board",name:"CPU·그래픽",l:18.803,t:54.074,w:57.949,h:15},
    {id:"cooling",name:"쿨링",l:19.231,t:45.463,w:55.043,h:12.87},
    {id:"deck",name:"키보드",l:17.265,t:35.37,w:67.949,h:14.444},
    {id:"display",name:"화면",l:8.974,t:3.148,w:51.709,h:36.944}],
    hit:["ssd","ram","battery","display","deck","cooling","board","cover"]},
  pc:{media:"pc",ar:1500/1080,parts:[
    {id:"cpu",name:"CPU",l:46.067,t:25.093,w:4,h:7.222},
    {id:"cooler",name:"CPU 쿨러",l:48.2,t:4.63,w:12.267,h:19.259},
    {id:"ram",name:"메모리",l:57.467,t:22.5,w:10.933,h:8.981},
    {id:"ssd",name:"저장 공간",l:30.333,t:57.315,w:7.8,h:3.889},
    {id:"mb",name:"메인보드",l:29.067,t:19.815,w:16.133,h:34.352},
    {id:"gpu",name:"그래픽카드",l:70.4,t:49.815,w:20.533,h:19.537},
    {id:"psu",name:"파워",l:27.467,t:71.481,w:16.733,h:13.796},
    {id:"case",name:"케이스",l:6.2,t:28.148,w:76.333,h:60.556}],
    hit:["cpu","ssd","ram","cooler","gpu","psu","mb","case"]},
  monitor:{media:"mon",ar:1600/1080,parts:[
    {id:"bezel",name:"화면 크기",l:4.375,t:5.185,w:24.312,h:62.778},
    {id:"panel",name:"해상도·주사율",l:18.438,t:7.315,w:23,h:57.13},
    {id:"backlight",name:"패널",l:41.438,t:9.815,w:19.125,h:54.352},
    {id:"board",name:"끊김 방지",l:60.375,t:27.407,w:6.875,h:16.204},
    {id:"io",name:"연결 단자",l:67.812,t:27.407,w:4.5,h:16.204},
    {id:"housing",name:"모니터암",l:68.438,t:12.222,w:27.938,h:48.426},
    {id:"stand",name:"스탠드",l:44.562,t:46.481,w:29.625,h:48.796}],
    hit:["board","io","stand","bezel","panel","backlight","housing"]},
  keyboard:{media:"kb",ar:1580/1080,parts:[
    {id:"keycaps",name:"키캡",l:3.924,t:7.593,w:91.329,h:17.963},
    {id:"switches",name:"스위치",l:5.127,t:25.463,w:88.924,h:14.259},
    {id:"plate",name:"보강판",l:4.241,t:39.63,w:90.57,h:12.13},
    {id:"pcb",name:"연결 방식",l:4.43,t:51.667,w:90.19,h:11.574},
    {id:"foam",name:"흡음재",l:4.81,t:63.148,w:89.304,h:11.759},
    {id:"case",name:"크기·배열",l:3.797,t:74.815,w:91.013,h:17.87}],
    hit:["keycaps","switches","plate","pcb","foam","case"]},
  mouse:{media:"mouse",ar:1100/1080,parts:[
    {id:"shell",name:"모양·무게",l:24.636,t:7.963,w:50.091,h:24.63},
    {id:"wheel",name:"휠",l:37.727,t:34.352,w:11.455,h:12.037},
    {id:"switch",name:"클릭 버튼",l:31.182,t:37.13,w:24.545,h:10.556},
    {id:"pcb",name:"센서",l:31.273,t:48.611,w:36.636,h:13.704},
    {id:"battery",name:"연결",l:33.636,t:59.815,w:31.091,h:12.87},
    {id:"base",name:"바닥 피트",l:26.455,t:69.444,w:46.364,h:24.907}],
    hit:["wheel","switch","battery","pcb","shell","base"]}
};
function kindOf(p){
  if(p.cat==="periph")return p.sub==="mouse"?"mouse":"keyboard";
  if(p.cat==="part")return "pc";
  return p.cat;
}
const PART_OF_SUB={gpu:"gpu",cpu:"cpu",ram:"ram",ssd:"ssd"};
const SUBN={gpu:"그래픽카드",cpu:"CPU",ram:"메모리",ssd:"SSD"};

/* 부품 → {t:이름, v:제원, d:쉬운 설명} */
function info(p,id){
  const sp=p.sp,say=D.specSay;
  const S=(k,t)=>sp[k]?{t:t||k,v:sp[k],d:say(k,sp[k],p)}:null;
  if(p.cat==="part"){
    if(PART_OF_SUB[p.sub]!==id)return null;
    const rows=Object.entries(sp).slice(0,3);
    const d=rows.map(([k,v])=>say(k,v,p)).find(Boolean)||p.desc;
    return {t:SUBN[p.sub]||"부품",v:p.key,d};
  }
  const k=kindOf(p);
  if(k==="pc")return({
    cpu:S("CPU"),
    cooler:{t:"CPU 쿨러",v:p.perf>=70?"수랭 240mm":"타워형 공랭",d:"CPU 열을 식혀 조용하고 오래 버티게 해요"},
    ram:S("메모리"),ssd:S("저장장치","저장 공간"),
    mb:{t:"메인보드",v:/AMD/.test(sp.CPU||"")?"B650 칩셋 (AM5)":"B860 칩셋 (LGA1851)",d:"모든 부품을 이어주는 판, CPU와 짝이 맞아요"},
    gpu:S("그래픽","그래픽카드"),psu:S("파워"),
    case:{t:"케이스",v:"미들타워 · 강화유리",d:"공기가 잘 통해 부품 온도를 낮춰요"}
  })[id];
  if(k==="laptop")return({
    display:S("화면"),
    deck:{t:"키보드",v:"백라이트 키보드",d:"어두운 곳에서도 자판이 잘 보여요"},
    cooling:{t:"쿨링",v:p.perf>=60?"듀얼 팬 · 히트파이프":"싱글 팬",d:p.perf>=60?"게임 중에도 열을 빠르게 빼요":"가벼운 작업에 맞춘 조용한 쿨링이에요"},
    board:{t:"CPU · 그래픽",v:`${sp.CPU||""} · ${sp["그래픽"]||""}`,d:say("그래픽",sp["그래픽"]||"")},
    ram:S("메모리"),ssd:S("저장장치","저장 공간"),battery:S("배터리"),cover:S("무게")
  })[id];
  if(k==="monitor")return({
    bezel:S("크기"),
    panel:{t:"해상도 · 주사율",v:`${sp["해상도"]||""} · ${sp["주사율"]||""}`,d:say("주사율",sp["주사율"]||"")},
    backlight:S("패널"),board:S("끊김방지","화면 끊김 방지"),io:S("단자","연결 단자"),
    housing:{t:"모니터암",v:"VESA 100×100",d:"모니터암에 달아 책상을 넓게 쓸 수 있어요"},
    stand:{t:"스탠드",v:"높이·각도 조절",d:"눈높이에 맞춰 목이 편해요"}
  })[id];
  if(k==="keyboard")return({
    keycaps:S("키캡"),switches:S("스위치"),
    plate:{t:"보강판",v:"금속 보강판",d:"눌러도 흔들림 없이 단단해요"},
    pcb:S("연결")||S("폴링레이트"),
    foam:{t:"흡음재",v:"다층 흡음재",d:"통통 울리는 소리를 잡아줘요"},
    case:S("배열","크기·배열")
  })[id];
  if(k==="mouse")return({
    shell:S("모양","모양·무게")||S("무게"),
    wheel:{t:"휠",v:"노치 휠",d:"한 칸씩 끊겨 스크롤이 정확해요"},
    switch:S("버튼","클릭 버튼"),
    pcb:{t:"센서 · 반응 속도",v:[sp["센서"],sp["폴링레이트"]].filter(Boolean).join(" · "),d:sp["폴링레이트"]?say("폴링레이트",sp["폴링레이트"]):say("센서","")},
    battery:S("연결"),
    base:{t:"바닥 피트",v:"PTFE 피트",d:"마우스패드 위에서 부드럽게 미끄러져요"}
  })[id];
  return null;
}

const hit={};
function loadHit(media,id){
  const key=media+"/"+id;if(key in hit)return;hit[key]=null;
  const im=new Image();
  im.onload=()=>{try{const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0);hit[key]={d:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}}catch(e){}};
  im.src=`parts/${media}/${id}.png`;
}

let ov,st={};
function build(){
  ov=document.createElement("div");ov.className="xov";ov.hidden=true;
  ov.innerHTML=`<div class="xcard" role="dialog" aria-modal="true" aria-labelledby="xtt">
    <div class="xhd"><div><small>상세 제원</small><b id="xtt"></b></div><span class="xhint" id="xhint">펼치는 중…</span><button class="ib" id="xclose" aria-label="닫기"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div class="xstage" id="xstage"><video id="xvid" muted playsinline preload="auto"></video><img class="xlast" id="xlast" alt=""><div class="xveil"></div><div class="xparts" id="xparts"></div>
      <div class="xtip" id="xtip" role="status" aria-live="polite"></div></div>
    <div class="xlist" id="xlist" role="toolbar" aria-label="부품 목록"></div>
    <div class="xsolo" id="xsolo"></div>
  </div>`;
  document.body.appendChild(ov);
  const $=id=>ov.querySelector("#"+id);
  st.$=$;
  ov.addEventListener("click",e=>{if(e.target===ov||e.target.closest("#xclose"))close()});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&!ov.hidden)close()});
  const stage=$("xstage");
  const mv=e=>{
    if(!st.ready)return;
    const r=stage.getBoundingClientRect();
    const id=test((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);
    act(id,e.clientX-r.left,e.clientY-r.top);
  };
  stage.addEventListener("pointermove",mv);stage.addEventListener("pointerdown",mv);
  stage.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")act(null)});
  $("xlist").addEventListener("pointerover",e=>{const b=e.target.closest("button");if(b&&st.ready)act(b.dataset.id)});
  $("xlist").addEventListener("focusin",e=>{const b=e.target.closest("button");if(b&&st.ready)act(b.dataset.id)});
  $("xlist").addEventListener("pointerleave",()=>act(null));
}
function test(px,py){
  const C=st.cfg;
  for(const id of C.hit){
    if(!st.info[id])continue;
    const p=C.parts.find(x=>x.id===id);
    const u=(px-p.l)/p.w,v=(py-p.t)/p.h;
    if(u<0||u>1||v<0||v>1)continue;
    const h=hit[C.media+"/"+id];
    if(!h)return id;
    const x=Math.min(h.w-1,Math.floor(u*h.w)),y=Math.min(h.h-1,Math.floor(v*h.h));
    if(h.d[(y*h.w+x)*4+3]>90)return id;
  }
  return null;
}
function act(id,x,y){
  const $=st.$,stage=$("xstage"),tip=$("xtip");
  ov.querySelectorAll(".xpart").forEach(n=>n.classList.toggle("on",n.dataset.id===id));
  ov.querySelectorAll("#xlist button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.id===id));
  stage.classList.toggle("focus",!!id);
  if(!id){tip.classList.remove("on");st.cur=null;return}
  const f=st.info[id];
  if(st.cur!==id){tip.innerHTML=`<small>${f.t}</small><b>${f.v}</b>${f.d?`<p>${f.d}</p>`:""}`;st.cur=id}
  const r=stage.getBoundingClientRect();
  if(x==null){const p=st.cfg.parts.find(q=>q.id===id);x=(p.l+p.w/2)/100*r.width;y=(p.t+p.h/2)/100*r.height}
  tip.classList.add("on");
  const w=tip.offsetWidth,h=tip.offsetHeight;
  let lx=x+18,ly=y+18;
  if(lx+w>r.width-10)lx=x-w-18;
  if(ly+h>r.height-10)ly=y-h-18;
  tip.style.left=Math.max(10,lx)+"px";tip.style.top=Math.max(10,ly)+"px";
}
function ready(){
  if(st.ready)return;st.ready=true;
  const $=st.$;
  $("xlast").classList.add("on");$("xvid").classList.add("off");
  $("xparts").classList.add("on");
  $("xhint").textContent=matchMedia("(hover:hover)").matches?"부품에 마우스를 올려보세요":"부품을 눌러보세요";
  ov.querySelector(".xcard").classList.add("ready");
}
/* 부품(램·CPU·SSD·그래픽카드)은 분해도 없이 제품 이미지 + 제원 카드 */
function openPart(p){
  const $=st.$,card=ov.querySelector(".xcard");
  card.classList.add("solo","ready");card.style.background="#fff";
  $("xtt").textContent=p.name;$("xhint").textContent=(SUBN[p.sub]||"부품")+" 제원";
  const rows=Object.entries(p.sp).map(([k,v])=>`<div class="xs"><small>${k}</small><b>${v}</b>${D.specSay(k,v,p)?`<p>${D.specSay(k,v,p)}</p>`:""}</div>`).join("");
  $("xsolo").innerHTML=`<div class="xsimg">${D.icon(p)}<img src="media/thumb_${p.sub}.jpg" alt="${p.name}" onerror="this.remove()"></div>
    <div class="xsr"><p class="xsd">${p.sum} · ${p.desc}</p><div class="xsg">${rows}</div></div>`;
  ov.hidden=false;requestAnimationFrame(()=>ov.classList.add("on"));
  document.documentElement.style.overflow="hidden";
  st.$("xclose").focus();
}
function open(p){
  if(!ov)build();
  ov.querySelector(".xcard").classList.remove("solo");st.$("xsolo").innerHTML="";
  if(p.cat==="part")return openPart(p);
  const kind=kindOf(p),C=CFG[kind];if(!C)return;
  const $=st.$;
  st.cfg=C;st.ready=false;st.cur=null;st.info={};
  C.parts.forEach(q=>{const f=info(p,q.id);if(f&&f.v)st.info[q.id]=f});
  $("xtt").textContent=p.name;
  ov.querySelector(".xcard").style.background=C.media==="pc"?"#eeeeee":"#fff";
  $("xstage").style.background=C.media==="pc"?"#eeeeee":"#fff";
  $("xhint").textContent="펼치는 중…";
  ov.querySelector(".xcard").classList.remove("ready");
  const stage=$("xstage");stage.style.setProperty("--ar",C.ar);stage.classList.remove("focus");
  $("xtip").classList.remove("on");
  $("xlast").classList.remove("on");$("xlast").src=`media/${C.media}_last.jpg`;
  $("xparts").classList.remove("on");
  $("xparts").innerHTML=C.parts.filter(q=>st.info[q.id]).map(q=>`<div class="xpart" data-id="${q.id}" style="left:${q.l}%;top:${q.t}%;width:${q.w}%;height:${q.h}%"><img src="parts/${C.media}/${q.id}.png" alt="" draggable="false"></div>`).join("");
  $("xlist").innerHTML=C.parts.filter(q=>st.info[q.id]).map(q=>`<button data-id="${q.id}" aria-pressed="false">${st.info[q.id].t}</button>`).join("");
  C.parts.forEach(q=>loadHit(C.media,q.id));
  const v=$("xvid");v.classList.remove("off");
  v.poster=`media/${C.media}_poster.jpg`;
  v.innerHTML=`<source src="media/${C.media}.mp4" type="video/mp4"><source src="media/${C.media}.webm" type="video/webm">`;
  v.onended=ready;v.onerror=ready;
  ov.hidden=false;requestAnimationFrame(()=>ov.classList.add("on"));
  document.documentElement.style.overflow="hidden";
  const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(reduce){ready();return}
  v.load();
  v.playbackRate=2.6;v.defaultPlaybackRate=2.6;
  const go=()=>{v.playbackRate=2.6;const pr=v.play();if(pr&&pr.catch)pr.catch(ready)};
  if(v.readyState>=2)go();else v.addEventListener("loadeddata",go,{once:true});
  clearTimeout(st.wd);
  st.wd=setTimeout(ready,4500);
  v.addEventListener("loadedmetadata",()=>{clearTimeout(st.wd);st.wd=setTimeout(ready,(v.duration/2.6)*1000+1200)},{once:true});
}
function close(){
  if(!ov)return;
  ov.classList.remove("on");
  document.documentElement.style.overflow="";
  const v=st.$("xvid");try{v.pause()}catch(e){}
  clearTimeout(st.wd);
  setTimeout(()=>{ov.hidden=true},250);
  const b=document.querySelector(".specbtn");if(b)b.focus();
}
window.DNWX={open,close,has:p=>p.cat==="part"||!!CFG[kindOf(p)]};
})();
