/* 다나와 PC 리디자인 프로토타입 — 공용 데이터·로직 (상품, 판매처, 장바구니 저장, AI 요약) */
(function(){
const BASEP=[
{id:"pc1",cat:"pc",name:"라이젠5 8600G 내장그래픽 사무용 PC",price:59,perf:22,sum:"가벼운 사무·학업용 PC",desc:"문서, 인터넷 강의, 유튜브에 충분해요",uses:["사무용","학업용","인터넷"],key:"내장그래픽 · 16GB · SSD 500GB",sp:{CPU:"AMD 라이젠5 8600G (6코어)",그래픽:"내장 Radeon 760M",메모리:"DDR5 16GB",저장장치:"NVMe SSD 500GB",파워:"500W 80+ 브론즈"}},
{id:"pc2",cat:"pc",name:"i5-14400F + RTX 5060 게이밍 PC",price:129,perf:55,sum:"입문용 게이밍 PC",desc:"FHD 해상도에서 대부분 게임이 부드러워요",uses:["게이밍","사무용"],key:"RTX 5060 · 16GB · SSD 1TB",sp:{CPU:"인텔 코어 i5-14400F (10코어)",그래픽:"RTX 5060 8GB",메모리:"DDR5 16GB",저장장치:"NVMe SSD 1TB",파워:"650W 80+ 브론즈"}},
{id:"pc3",cat:"pc",name:"라이젠7 9700X + RTX 5060 Ti 게이밍·영상 PC",price:179,perf:66,sum:"게임과 영상 편집을 함께",desc:"QHD 게임과 4K 영상 편집이 무난해요",uses:["게이밍","영상 작업","방송"],key:"RTX 5060 Ti 16GB · 32GB · SSD 1TB",sp:{CPU:"AMD 라이젠7 9700X (8코어)",그래픽:"RTX 5060 Ti 16GB",메모리:"DDR5 32GB",저장장치:"NVMe SSD 1TB",파워:"750W 80+ 골드"}},
{id:"pc4",cat:"pc",name:"라이젠7 9800X3D + RTX 5070 게이밍 PC",price:249,perf:78,sum:"고주사율 게이밍 PC",desc:"QHD 165Hz 이상 모니터에 잘 맞아요",uses:["게이밍","방송","영상 작업"],key:"RTX 5070 · 32GB · SSD 2TB",sp:{CPU:"AMD 라이젠7 9800X3D (8코어)",그래픽:"RTX 5070 12GB",메모리:"DDR5 32GB",저장장치:"NVMe SSD 2TB",파워:"850W 80+ 골드"}},
{id:"pc5",cat:"pc",name:"코어 울트라7 265K + RTX 5070 Ti 작업용 PC",price:299,perf:84,sum:"영상·3D 작업용 고사양 PC",desc:"렌더링과 4K 편집을 빠르게 처리해요",uses:["영상 작업","3D 렌더링","게이밍"],key:"RTX 5070 Ti 16GB · 64GB · SSD 2TB",sp:{CPU:"인텔 코어 울트라7 265K (20코어)",그래픽:"RTX 5070 Ti 16GB",메모리:"DDR5 64GB",저장장치:"NVMe SSD 2TB",파워:"850W 80+ 골드"}},
{id:"pc6",cat:"pc",name:"라이젠9 9950X3D + RTX 5080 하이엔드 PC",price:459,perf:94,sum:"최상위 게이밍·작업 PC",desc:"4K 게임과 무거운 3D 작업도 여유 있어요",uses:["게이밍","3D 렌더링","영상 작업"],key:"RTX 5080 16GB · 64GB · SSD 4TB",sp:{CPU:"AMD 라이젠9 9950X3D (16코어)",그래픽:"RTX 5080 16GB",메모리:"DDR5 64GB",저장장치:"NVMe SSD 4TB",파워:"1000W 80+ 플래티넘"}},
{id:"lt1",cat:"laptop",name:"15인치 초경량 사무용 노트북 (코어 울트라5)",price:109,perf:28,inch:15,res:"FHD",hz:60,sum:"가볍게 들고 다니는 사무용",desc:"1.2kg라 매일 들고 다니기 좋아요",uses:["사무용","학업용"],key:"1.2kg · 16GB · 15.6인치",sp:{CPU:"인텔 코어 울트라5 225H",그래픽:"내장 Arc 그래픽",메모리:"LPDDR5X 16GB",저장장치:"SSD 512GB",화면:"15.6인치 FHD 60Hz",무게:"1.2kg",배터리:"최대 20시간"}},
{id:"lt2",cat:"laptop",name:"14인치 OLED 크리에이터 노트북 (라이젠 AI 7)",price:169,perf:45,inch:14,res:"QHD",hz:120,sum:"휴대용 사진·영상 편집",desc:"색이 정확한 OLED 화면이 장점이에요",uses:["영상 작업","사무용","디자인"],key:"OLED 2.8K · 32GB · 1.4kg",sp:{CPU:"AMD 라이젠 AI 7 350",그래픽:"내장 Radeon 860M",메모리:"LPDDR5X 32GB",저장장치:"SSD 1TB",화면:"14인치 2.8K OLED 120Hz",무게:"1.4kg",배터리:"최대 14시간"}},
{id:"lt3",cat:"laptop",name:"15인치 입문 게이밍 노트북 (RTX 5050)",price:139,perf:46,inch:15,res:"FHD",hz:144,sum:"가성비 게이밍 노트북",desc:"롤, 발로란트, FC 온라인은 넉넉해요",uses:["게이밍","학업용"],key:"RTX 5050 · FHD 144Hz · 2.2kg",sp:{CPU:"인텔 코어 i5-13450HX",그래픽:"RTX 5050 8GB",메모리:"DDR5 16GB",저장장치:"SSD 512GB",화면:"15.6인치 FHD 144Hz",무게:"2.2kg",배터리:"최대 6시간"}},
{id:"lt4",cat:"laptop",name:"16인치 게이밍 노트북 (RTX 5060)",price:199,perf:58,inch:16,res:"QHD",hz:165,sum:"균형 잡힌 게이밍 노트북",desc:"배그, 오버워치를 QHD로 즐길 수 있어요",uses:["게이밍","영상 작업"],key:"RTX 5060 · QHD+ 165Hz · 2.3kg",sp:{CPU:"AMD 라이젠7 260",그래픽:"RTX 5060 8GB",메모리:"DDR5 16GB",저장장치:"SSD 1TB",화면:"16인치 QHD+ 165Hz",무게:"2.3kg",배터리:"최대 8시간"}},
{id:"lt5",cat:"laptop",name:"16인치 고사양 게이밍 노트북 (RTX 5070 Ti)",price:309,perf:74,inch:16,res:"QHD",hz:240,sum:"고주사율 게이밍 노트북",desc:"240Hz 화면으로 FPS 게임에 강해요",uses:["게이밍","3D 렌더링","영상 작업"],key:"RTX 5070 Ti · QHD+ 240Hz · 2.5kg",sp:{CPU:"인텔 코어 울트라9 275HX",그래픽:"RTX 5070 Ti 12GB",메모리:"DDR5 32GB",저장장치:"SSD 1TB",화면:"16인치 QHD+ 240Hz",무게:"2.5kg",배터리:"최대 7시간"}},
{id:"lt6",cat:"laptop",name:"18인치 하이엔드 노트북 (RTX 5090)",price:549,perf:88,inch:18,res:"QHD",hz:240,sum:"데스크톱급 노트북",desc:"무겁지만 성능은 고사양 PC에 가까워요",uses:["게이밍","3D 렌더링","영상 작업"],key:"RTX 5090 · 64GB · 3.2kg",sp:{CPU:"인텔 코어 울트라9 285HX",그래픽:"RTX 5090 24GB",메모리:"DDR5 64GB",저장장치:"SSD 2TB",화면:"18인치 QHD+ 240Hz",무게:"3.2kg",배터리:"최대 5시간"}},
{id:"m1",cat:"monitor",name:"24인치 FHD IPS 100Hz 모니터",price:15,perf:25,inch:24,res:"FHD",hz:100,panel:"IPS",sync:"",sum:"기본 사무용 모니터",desc:"어느 각도에서 봐도 색이 같아 문서 작업에 편해요",uses:["사무용","학업용"],key:"24인치 · FHD · IPS",sp:{크기:"24인치 (60cm)",해상도:"FHD 1920×1080",주사율:"100Hz",패널:"IPS",끊김방지:"없음",응답속도:"5ms",단자:"HDMI, DP"}},
{id:"m7",cat:"monitor",name:"24인치 FHD VA 75Hz 모니터",price:11,perf:15,inch:24,res:"FHD",hz:75,panel:"VA",sync:"",sum:"가장 저렴한 기본 모니터",desc:"검은색이 진해서 영상 보기에 무난해요",uses:["사무용","영상 감상"],key:"24인치 · FHD · VA",sp:{크기:"24인치 (60cm)",해상도:"FHD 1920×1080",주사율:"75Hz",패널:"VA",끊김방지:"없음",응답속도:"5ms",단자:"HDMI, D-SUB"}},
{id:"m2",cat:"monitor",name:"27인치 QHD IPS 180Hz 게이밍 모니터",price:33,perf:60,inch:27,res:"QHD",hz:180,panel:"IPS",sync:"compat",sum:"가성비 QHD 게이밍",desc:"가장 많이 고르는 게이밍 조합이에요",uses:["게이밍","사무용"],key:"27인치 · QHD · 180Hz · IPS",sp:{크기:"27인치 (68cm)",해상도:"QHD 2560×1440",주사율:"180Hz",패널:"Fast IPS",끊김방지:"G-SYNC 호환",응답속도:"1ms",단자:"HDMI 2.0, DP 1.4"}},
{id:"m6",cat:"monitor",name:"27인치 QHD IPS 240Hz G-SYNC 게이밍 모니터",price:79,perf:82,inch:27,res:"QHD",hz:240,panel:"IPS",sync:"module",sum:"끊김 없는 FPS용 모니터",desc:"G-SYNC 전용 칩이 들어가 프레임이 출렁여도 매끄러워요",uses:["게이밍"],key:"27인치 · QHD · 240Hz · G-SYNC",sp:{크기:"27인치 (68cm)",해상도:"QHD 2560×1440",주사율:"240Hz",패널:"Fast IPS",끊김방지:"G-SYNC 정품 모듈",응답속도:"1ms",단자:"HDMI 2.1, DP 1.4"}},
{id:"m3",cat:"monitor",name:"27인치 QHD OLED 240Hz 모니터",price:89,perf:86,inch:27,res:"QHD",hz:240,panel:"OLED",sync:"compat",sum:"선명하고 빠른 OLED",desc:"검은색 표현과 반응 속도가 뛰어나요",uses:["게이밍","영상 감상","영상 작업"],key:"27인치 · QHD OLED · 240Hz",sp:{크기:"27인치 (68cm)",해상도:"QHD 2560×1440",주사율:"240Hz",패널:"QD-OLED",끊김방지:"G-SYNC 호환",응답속도:"0.03ms",단자:"HDMI 2.1, DP 1.4, USB-C"}},
{id:"m4",cat:"monitor",name:"32인치 4K IPS 144Hz 모니터",price:69,perf:76,inch:32,res:"4K",hz:144,panel:"IPS",sync:"compat",sum:"큰 화면 4K 작업용",desc:"영상 편집과 4K 게임에 좋아요",uses:["영상 작업","게이밍","디자인"],key:"32인치 · 4K · 144Hz · IPS",sp:{크기:"32인치 (80cm)",해상도:"4K 3840×2160",주사율:"144Hz",패널:"IPS",끊김방지:"G-SYNC 호환",응답속도:"1ms",단자:"HDMI 2.1, DP 1.4, USB-C 65W"}},
{id:"m5",cat:"monitor",name:"34인치 울트라와이드 165Hz 모니터",price:55,perf:68,inch:34,res:"QHD",hz:165,wide:1,panel:"VA",sync:"compat",sum:"넓게 보는 와이드",desc:"레이싱 게임과 멀티태스킹에 좋아요",uses:["게이밍","사무용","영상 작업"],key:"34인치 와이드 · UWQHD · 165Hz",sp:{크기:"34인치 21:9 커브드",해상도:"UWQHD 3440×1440",주사율:"165Hz",패널:"VA",끊김방지:"G-SYNC 호환",응답속도:"1ms",단자:"HDMI, DP"}},
{id:"k1",cat:"periph",sub:"keyboard",name:"텐키리스 저소음 기계식 키보드",price:6.9,perf:40,wl:0,poll:1000,sum:"조용한 사무용 키보드",desc:"사무실에서도 쓰기 좋은 저소음 축이에요",uses:["사무용","학업용"],key:"87키 · 저소음 적축 · 유선",sp:{배열:"텐키리스 87키",스위치:"저소음 적축 (부드럽게 쑥)",연결:"USB-C 유선",폴링레이트:"1,000Hz",키캡:"PBT"}},
{id:"k3",cat:"periph",sub:"keyboard",name:"무선 3모드 저소음 기계식 키보드",price:9.9,perf:50,wl:1,poll:1000,sum:"선 없이 깔끔한 사무용",desc:"기기 3대를 버튼 하나로 바꿔가며 써요",uses:["사무용","학업용"],key:"87키 · 무선 3모드 · 흡음재",sp:{배열:"텐키리스 87키",스위치:"갈축 (살짝 걸림)",연결:"2.4GHz · 블루투스 · 유선",폴링레이트:"1,000Hz",키캡:"PBT 이중사출"}},
{id:"k2",cat:"periph",sub:"keyboard",name:"래피드 트리거 자석축 게이밍 키보드",price:17.9,perf:85,wl:0,poll:8000,sum:"FPS용 고성능 키보드",desc:"손을 떼는 순간 입력이 풀려서 반응이 빨라요",uses:["게이밍"],key:"75% · 자석축 · 8K 폴링",sp:{배열:"75% 82키",스위치:"자석축 (래피드 트리거)",연결:"USB-C 유선",폴링레이트:"8,000Hz",키캡:"PBT"}},
{id:"k4",cat:"periph",sub:"keyboard",name:"풀배열 무선 게이밍 키보드",price:15.9,perf:70,wl:1,poll:1000,sum:"숫자키 있는 무선 게이밍",desc:"게임도 하고 엑셀도 하는 분께 잘 맞아요",uses:["게이밍","사무용"],key:"104키 · 무선 · 적축",sp:{배열:"풀배열 104키",스위치:"적축 (부드럽게 쑥)",연결:"2.4GHz · 블루투스",폴링레이트:"1,000Hz",키캡:"ABS"}},
{id:"ms1",cat:"periph",sub:"mouse",name:"무선 저소음 사무용 마우스",price:3.5,perf:30,wl:1,poll:125,sum:"조용한 무선 마우스",desc:"클릭 소리가 작고 배터리가 오래가요",uses:["사무용","학업용"],key:"무선 · 저소음 · 125Hz",sp:{무게:"85g",센서:"광학 4,000DPI",폴링레이트:"125Hz",연결:"2.4GHz, 블루투스",버튼:"5버튼 저소음"}},
{id:"ms4",cat:"periph",sub:"mouse",name:"무선 게이밍 마우스 1K",price:7.9,perf:62,wl:1,poll:1000,sum:"입문용 무선 게이밍",desc:"게이밍 기본인 1,000Hz로 커서가 바로 따라와요",uses:["게이밍","사무용"],key:"무선 · 75g · 1000Hz",sp:{무게:"75g",센서:"광학 26,000DPI",폴링레이트:"1,000Hz",연결:"2.4GHz, 블루투스",버튼:"6버튼"}},
{id:"ms3",cat:"periph",sub:"mouse",name:"유선 초경량 게이밍 마우스 8K",price:6.9,perf:72,wl:0,poll:8000,sum:"가성비 고반응 유선",desc:"1초에 8,000번 위치를 알려줘서 반응이 가장 빨라요",uses:["게이밍"],key:"유선 · 58g · 8000Hz",sp:{무게:"58g",센서:"광학 32,000DPI",폴링레이트:"8,000Hz",연결:"유선",버튼:"5버튼 광 스위치"}},
{id:"ms5",cat:"periph",sub:"mouse",name:"무선 8K 하이엔드 게이밍 마우스",price:17.9,perf:94,wl:1,poll:8000,sum:"선 없이 가장 빠르게",desc:"무선인데도 1초에 8,000번 위치를 알려줘요",uses:["게이밍"],key:"무선 · 60g · 8000Hz",sp:{무게:"60g",센서:"광학 44,000DPI",폴링레이트:"8,000Hz",연결:"2.4GHz (8K 수신기)",버튼:"5버튼 광 스위치"}},
{id:"ms2",cat:"periph",sub:"mouse",name:"초경량 무선 게이밍 마우스",price:12.9,perf:88,wl:1,poll:4000,sum:"가벼운 FPS용 마우스",desc:"55g라 빠르게 조준하기 좋아요",uses:["게이밍"],key:"55g · 무선 · 4000Hz",sp:{무게:"55g",센서:"광학 32,000DPI",폴링레이트:"4,000Hz",연결:"2.4GHz",버튼:"5버튼 광 스위치"}},
{id:"g1",cat:"part",sub:"gpu",name:"지포스 RTX 5060 8GB 그래픽카드",price:49,perf:55,sum:"FHD 게이밍용 그래픽카드",desc:"FHD에서 대부분 게임을 높은 옵션으로 돌려요",uses:["게이밍"],key:"8GB · 권장 파워 550W",sp:{메모리:"GDDR7 8GB",권장파워:"550W",길이:"240mm",특징:"DLSS 4 지원"}},
{id:"g2",cat:"part",sub:"gpu",name:"지포스 RTX 5070 12GB 그래픽카드",price:89,perf:72,sum:"QHD 게이밍용 그래픽카드",desc:"QHD 고주사율에 가장 많이 고르는 급이에요",uses:["게이밍","영상 작업"],key:"12GB · 권장 파워 650W",sp:{메모리:"GDDR7 12GB",권장파워:"650W",길이:"300mm",특징:"DLSS 4 지원"}},
{id:"g3",cat:"part",sub:"gpu",name:"라데온 RX 9070 XT 16GB 그래픽카드",price:99,perf:76,sum:"메모리 넉넉한 QHD 카드",desc:"16GB라 고해상도 텍스처에 여유 있어요",uses:["게이밍","3D 렌더링"],key:"16GB · 권장 파워 750W",sp:{메모리:"GDDR6 16GB",권장파워:"750W",길이:"320mm",특징:"FSR 4 지원"}},
{id:"c1",cat:"part",sub:"cpu",name:"AMD 라이젠5 9600X 프로세서",price:29,perf:55,sum:"가성비 6코어 CPU",desc:"게임과 일반 작업에 무난해요",uses:["게이밍","사무용"],key:"6코어 12스레드 · AM5",sp:{"코어·스레드":"6코어 12스레드",최대클럭:"5.4GHz",소켓:"AM5",내장그래픽:"있음"}},
{id:"c2",cat:"part",sub:"cpu",name:"AMD 라이젠7 9800X3D 프로세서",price:69,perf:86,sum:"게이밍 최강 CPU",desc:"3D V-Cache로 프레임이 높게 나와요",uses:["게이밍","방송"],key:"8코어 16스레드 · AM5",sp:{"코어·스레드":"8코어 16스레드",최대클럭:"5.2GHz",소켓:"AM5",내장그래픽:"있음"}},
{id:"c3",cat:"part",sub:"cpu",name:"인텔 코어 울트라7 265K 프로세서",price:49,perf:78,sum:"작업에 강한 20코어 CPU",desc:"영상 인코딩과 멀티태스킹에 강해요",uses:["영상 작업","3D 렌더링","게이밍"],key:"20코어 20스레드 · LGA1851",sp:{"코어·스레드":"20코어 20스레드",최대클럭:"5.5GHz",소켓:"LGA1851",내장그래픽:"있음"}},
{id:"r1",cat:"part",sub:"ram",name:"DDR5-6000 32GB (16GB×2) 메모리",price:15,perf:70,sum:"게임·작업 표준 메모리",desc:"요즘 PC에 가장 많이 쓰는 구성이에요",uses:["게이밍","영상 작업"],key:"32GB · 6000MHz",sp:{용량:"32GB (16GB×2)",속도:"DDR5 6000MHz",타이밍:"CL30"}},
{id:"s1",cat:"part",sub:"ssd",name:"NVMe Gen4 SSD 1TB",price:13,perf:60,sum:"빠른 기본 저장장치",desc:"부팅과 게임 로딩이 빨라요",uses:["사무용","게이밍"],key:"1TB · 읽기 7000MB/s",sp:{용량:"1TB",인터페이스:"PCIe 4.0 NVMe",읽기:"7,000MB/s",쓰기:"6,000MB/s"}},
{id:"s2",cat:"part",sub:"ssd",name:"NVMe Gen5 SSD 2TB",price:34,perf:90,sum:"초고속 대용량 저장장치",desc:"대용량 영상 파일 작업에 좋아요",uses:["영상 작업","3D 렌더링"],key:"2TB · 읽기 14000MB/s",sp:{용량:"2TB",인터페이스:"PCIe 5.0 NVMe",읽기:"14,000MB/s",쓰기:"12,000MB/s"}}
];

/* ---------- 구성 조합별 매물 생성 ---------- */
const BASE_BR={pc1:"한성",pc2:"한성",pc3:"ASUS",pc4:"ASUS",pc5:"한성",pc6:"ASUS",lt1:"LG",lt2:"삼성",lt3:"한성",lt4:"ASUS",lt5:"ASUS",lt6:"한성",m1:"LG",m7:"한성",m2:"LG",m6:"ASUS",m3:"삼성",m4:"BenQ",m5:"LG",k1:"한성",k3:"로지텍",k2:"로지텍",k4:"로지텍",ms1:"로지텍",ms4:"로지텍",ms3:"로지텍",ms5:"로지텍",ms2:"로지텍",g1:"ASUS",g2:"ASUS",g3:"ASUS",s1:"삼성",s2:"삼성"};
BASEP.forEach(p=>{const b=BASE_BR[p.id];if(b){p.brand=b;if(!p.name.startsWith(b))p.name=b+" "+p.name}});
const P=BASEP.slice();
const man=w=>Math.round(w/1000)/10;            // 원 → 만원 (소수 1자리)
const pick=(arr,i)=>arr[i%arr.length];
// 조립 PC: CPU 4 × 그래픽 4
const PC_CPU=[["라이젠5 8600G","AMD 라이젠5 8600G (6코어)",0,26,"office"],["라이젠7 9800X3D","AMD 라이젠7 9800X3D (8코어)",420000,72,"game"],["코어 울트라7 265K","인텔 코어 울트라7 265K (20코어)",300000,66,"video"],["라이젠9 9950X3D","AMD 라이젠9 9950X3D (16코어)",700000,84,"3d"]];
const PC_GPU=[["내장 그래픽","내장 Radeon 그래픽",0,18],["RTX 5060","RTX 5060 8GB",450000,55],["RTX 5070","RTX 5070 12GB",850000,74],["RTX 5080","RTX 5080 16GB",1600000,91]];
const PC_NAME=["스탠다드","크리에이터","프로","하이퍼"],PC_BR=["한성","ASUS"];
PC_CPU.forEach((c,i)=>PC_GPU.forEach((g,j)=>{
  const w=590000+c[2]+g[2];const perf=Math.min(99,Math.max(c[3],g[3])+Math.round(Math.min(c[3],g[3])*0.08));
  const uses=[];if(g[2]>0||c[4]==="game")uses.push("게이밍");if(c[4]==="video"||c[4]==="3d")uses.push(c[4]==="video"?"영상 작업":"3D 렌더링");if(c[4]==="office"&&!g[2])uses.push("사무용","학업용");if(!uses.length)uses.push("사무용");
  const ram=perf>70?"DDR5 32GB":"DDR5 16GB";
  const br=PC_BR[(i+j)%2];P.push({id:`gpc${i}${j}`,cat:"pc",gen:1,brand:br,name:`${br} ${c[0]} + ${g[0]} ${PC_NAME[j]} PC`,price:man(w),perf,cpu:c[0],gpu:g[0],
    sum:g[2]?`${g[0]} 탑재 ${uses[0]} PC`:`${c[0]} 기반 ${uses[0]} PC`,desc:g[2]?`${["FHD","FHD","QHD","4K"][j]} 화면에서 게임이 부드러워요`:"그래픽카드 없이 CPU 내장 그래픽으로 화면을 출력해요",
    uses,key:`${g[0]} · ${ram.replace("DDR5 ","")} · SSD ${perf>70?"1TB":"500GB"}`,
    sp:{CPU:c[1],그래픽:g[1],메모리:ram,저장장치:`NVMe SSD ${perf>70?"1TB":"500GB"}`,파워:j>=2?"850W 80+ 골드":"600W 80+ 브론즈"}});
}));
// 노트북: 성능 4 × 화면 4
const LT_B=[["코어 울트라5","내장 그래픽",0,30,"office","사무용"],["라이젠 AI 7","RTX 5050",420000,58,"video","영상 작업"],["코어 울트라7","RTX 5060",650000,62,"game","게이밍"],["코어 울트라9","RTX 5070 Ti",1250000,78,"game","게이밍"]];
const LT_D=[[15.6,"FHD",144,0,"15.6인치 FHD 144Hz",2.0],[16,"QHD",165,190000,"16인치 QHD+ 165Hz",2.2],[16,"QHD",240,450000,"16인치 QHD+ OLED 240Hz",2.1],[18,"QHD",240,620000,"18인치 QHD+ 240Hz",3.0]];
const LT_BR=["LG","삼성","ASUS","한성"];
LT_B.forEach((b,i)=>LT_D.forEach((d,j)=>{
  const w=890000+b[2]+d[3];const br=i===0?pick(["LG","삼성"],j):pick(["ASUS","한성","ASUS","삼성"],i+j);
  P.push({id:`glt${i}${j}`,cat:"laptop",gen:1,brand:br,name:`${br} ${d[0]}인치 ${b[5]} 노트북 (${b[1]==="내장 그래픽"?b[0]:b[1]})`,price:man(w),perf:b[3],inch:Math.round(d[0]),res:d[1],hz:d[2],cpu:b[0],gpu:b[1],
    sum:`${d[4]} ${b[5]} 노트북`,desc:i===0?"가볍게 들고 다니며 쓰기 좋아요":`${b[1]}로 ${b[5]==="영상 작업"?"편집 프로그램이 끊기지 않아요":"인기 게임을 높은 옵션으로 즐겨요"}`,
    uses:i===0?["사무용","학업용"]:i===1?["영상 작업","디자인"]:["게이밍","영상 작업"],key:`${b[1]} · ${d[4].replace(/^\S+ /,"")} · ${d[5]}kg`,
    sp:{CPU:b[0],그래픽:b[1],메모리:i>=2?"DDR5 32GB":"16GB",저장장치:"SSD 1TB",화면:d[4],무게:`${d[5]}kg`}});
}));
// 모니터: 크기 3 × 화질 4 × 패널 3 × 끊김방지 3
const MO_S=[[24,0],[27,80000],[32,220000]],MO_R=[["FHD",100,0,"FHD 1920×1080"],["QHD",180,110000,"QHD 2560×1440"],["QHD",240,260000,"QHD 2560×1440"],["4K",144,330000,"4K 3840×2160"]];
const MO_P=[["IPS",40000],["VA",0],["OLED",450000]],MO_Y=[["",0,"없음"],["compat",20000,"G-SYNC 호환"],["module",150000,"G-SYNC 정품 모듈"]];
const MO_BR=["LG","삼성","BenQ","ASUS","한성"];
MO_S.forEach(([sz,sp_],a)=>MO_R.forEach((r,b)=>MO_P.forEach((pn,c)=>MO_Y.forEach((y,d)=>{
  const w=150000+sp_+r[2]+pn[1]+y[1];
  const perf=Math.min(98,Math.round(18+(r[1]-100)*0.22+(r[0]==="4K"?22:r[0]==="QHD"?10:0)+(pn[0]==="OLED"?14:pn[0]==="IPS"?4:0)+(y[0]==="module"?4:0)));
  const game=r[1]>=165||y[0];
  const br=pick(MO_BR,a*7+b*3+c*2+d);P.push({id:`gmo${a}${b}${c}${d}`,cat:"monitor",gen:1,brand:br,name:`${br} ${sz}인치 ${r[0]} ${pn[0]} ${r[1]}Hz${y[0]?(y[0]==="module"?" G-SYNC":" 게이밍"):""} 모니터`,price:man(w),perf,inch:sz,res:r[0],hz:r[1],panel:pn[0],sync:y[0],
    sum:game?`${r[1]}Hz ${pn[0]} 게이밍 모니터`:`${sz}인치 ${pn[0]} 모니터`,
    desc:pn[0]==="IPS"?"어느 각도에서 봐도 색이 같아요":pn[0]==="OLED"?"검은색이 완벽하고 반응이 아주 빨라요":"검은색이 진해서 영상 보기 좋아요",
    uses:game?["게이밍","영상 감상"]:r[0]==="4K"?["영상 작업","디자인"]:["사무용","학업용"],key:`${sz}인치 · ${r[0]} · ${r[1]}Hz · ${pn[0]}`,
    sp:{크기:`${sz}인치`,해상도:r[3],주사율:`${r[1]}Hz`,패널:pn[0],끊김방지:y[2],응답속도:pn[0]==="OLED"?"0.03ms":r[1]>=165?"1ms":"5ms"}});
}))));
// 키보드: 스위치 4 × 연결 3 × 배열 3
const KB_SW=[["적축","리니어 (부드럽게 쑥)",0],["갈축","택타일 (살짝 걸림)",0],["청축","클릭 (딸깍 소리)",0],["자석축","래피드 트리거 (초고속 입력)",90000]];
const KB_C=[["유선",0,0,1000],["무선 3모드",30000,1,1000],["유선 8K",40000,0,8000]],KB_L=[["텐키리스","텐키리스 87키",0],["풀배열","풀배열 104키",20000],["75%","75% 82키",10000]];
KB_SW.forEach((s,i)=>KB_C.forEach((c,j)=>KB_L.forEach((l,k)=>{
  const w=49000+s[2]+c[1]+l[2];const game=i===3||c[3]>1000;
  const br=(i+j+k)%2?"로지텍":"한성";P.push({id:`gkb${i}${j}${k}`,cat:"periph",sub:"keyboard",gen:1,brand:br,name:`${br} ${l[0]} ${c[0]} ${s[0]} 기계식 키보드`,price:man(w),perf:Math.min(95,30+(i===3?35:0)+(c[3]>1000?20:0)+(c[2]?8:0)+(k===1?4:0)),wl:c[2],poll:c[3],sw:s[0],
    sum:game?"게이밍 특화 키보드":c[2]?"선 없이 깔끔한 키보드":"기본에 충실한 키보드",desc:`${s[1].split(" (")[0]} 스위치라 ${s[1].match(/\((.+)\)/)[1]} 느낌이에요`,
    uses:game?["게이밍"]:["사무용","학업용"],key:`${l[1].split(" ")[1]||l[1]} · ${s[0]} · ${c[0]}`,
    sp:{배열:l[1],스위치:`${s[0]} · ${s[1]}`,연결:c[2]?"2.4GHz · 블루투스 · 유선":"USB-C 유선",폴링레이트:`${c[3].toLocaleString()}Hz`,키캡:"PBT"}});
})));
// 마우스: 모양 3 × 폴링 4 × 연결 3
const MS_S=[["기본형","대칭형 85g",0,85],["초경량","초경량 55g",40000,55],["인체공학","인체공학형 110g",20000,110]];
const MS_P=[[125,"4,000DPI",0],[1000,"26,000DPI",20000],[4000,"32,000DPI",50000],[8000,"32,000DPI",70000]],MS_C=[["유선",0,0],["무선",30000,1],["무선+충전독",60000,1]];
MS_S.forEach((s,i)=>MS_P.forEach((p,j)=>MS_C.forEach((c,k)=>{
  const w=29000+s[2]+p[2]+c[1];const game=i===1||p[0]>=1000;
  P.push({id:`gms${i}${j}${k}`,cat:"periph",sub:"mouse",gen:1,brand:"로지텍",name:`로지텍 ${s[0]} ${c[0]} ${p[0]>=1000?"게이밍 ":""}마우스 ${p[0]>=1000?(p[0]/1000)+"K":""}`.trim(),price:man(w),perf:Math.min(96,25+j*18+(i===1?10:0)+(c[2]?4:0)),wl:c[2],poll:p[0],weight:s[3],
    sum:game?`${p[0].toLocaleString()}Hz ${c[2]?"무선":"유선"} 게이밍 마우스`:`${s[0]} ${c[2]?"무선":"유선"} 마우스`,desc:`1초에 ${p[0].toLocaleString()}번 위치를 알려줘요`,
    uses:game?["게이밍"]:["사무용","학업용"],key:`${c[0]} · ${s[3]}g · ${p[0].toLocaleString()}Hz`,
    sp:{무게:`${s[3]}g`,센서:`광학 ${p[1]}`,폴링레이트:`${p[0].toLocaleString()}Hz`,연결:c[2]?"2.4GHz, 블루투스":"유선",모양:s[1]}});
})));

const THUMB={pc:"pc",laptop:"laptop",monitor:"monitor",keyboard:"keyboard",mouse:"mouse",gpu:"gpu",cpu:"cpu",ram:"ram",ssd:"ssd"};
function thumb(p){const k=p.cat==="periph"||p.cat==="part"?p.sub:p.cat;return THUMB[k]?`<img src="media/thumb_${THUMB[k]}.jpg" alt="" loading="lazy">`:icon(p)}
function icon(p){
  const k=p.cat==="part"||p.cat==="periph"?p.sub:p.cat;
  const a={
  pc:`<rect x="38" y="6" width="44" height="78" rx="6" fill="var(--ic1)"/><rect x="38" y="6" width="44" height="78" rx="6" fill="none" stroke="var(--ic2)" stroke-width="1"/><rect x="44" y="12" width="32" height="66" rx="3" fill="#0d1b33"/>${[24,42,60].map(y=>`<circle cx="60" cy="${y}" r="8" fill="none" stroke="var(--ic3)" stroke-width="2.5"/><circle cx="60" cy="${y}" r="2.5" fill="var(--ic4)"/>`).join("")}<rect x="40" y="84" width="10" height="3" rx="1" fill="var(--ic2)"/><rect x="70" y="84" width="10" height="3" rx="1" fill="var(--ic2)"/>`,
  laptop:`<path d="M26 12h68a4 4 0 0 1 4 4v46H22V16a4 4 0 0 1 4-4z" fill="var(--ic1)"/><rect x="27" y="17" width="66" height="40" rx="2" fill="#0d1b33"/><path d="M27 57l30-40h36v6L45 57z" fill="var(--ic3)" opacity=".25"/><path d="M12 62h96l-6 10H18z" fill="var(--ic2)"/><rect x="50" y="62" width="20" height="3" rx="1.5" fill="var(--ic1)" opacity=".4"/>`,
  monitor:`<rect x="12" y="8" width="96" height="58" rx="5" fill="var(--ic1)"/><rect x="16" y="12" width="88" height="50" rx="2" fill="#0d1b33"/><path d="M16 62l40-50h48v10L64 62z" fill="var(--ic3)" opacity=".22"/><rect x="54" y="66" width="12" height="12" fill="var(--ic2)"/><rect x="38" y="78" width="44" height="5" rx="2.5" fill="var(--ic2)"/>`,
  keyboard:`<rect x="8" y="26" width="104" height="40" rx="7" fill="var(--ic1)"/>${Array.from({length:36},(_,i)=>{const r=Math.floor(i/12),c=i%12;return `<rect x="${14+c*8}" y="${31+r*9}" width="6.5" height="7" rx="1.5" fill="${(r===0&&c<2)?"var(--ic3)":"var(--ic2)"}"/>`}).join("")}<rect x="32" y="58" width="56" height="5" rx="1.5" fill="var(--ic2)"/>`,
  mouse:`<path d="M60 10c18 0 26 14 26 34v12c0 18-12 28-26 28S34 74 34 56V44c0-20 8-34 26-34z" fill="var(--ic1)"/><path d="M60 10v30" stroke="var(--ic2)" stroke-width="1.5"/><rect x="57" y="20" width="6" height="12" rx="3" fill="var(--ic3)"/><path d="M38 60c8 4 36 4 44 0" stroke="var(--ic3)" stroke-width="2" fill="none" opacity=".6"/>`,
  gpu:`<rect x="8" y="22" width="104" height="42" rx="6" fill="var(--ic1)"/>${[34,86].map(x=>`<circle cx="${x}" cy="43" r="16" fill="#0d1b33"/><circle cx="${x}" cy="43" r="16" fill="none" stroke="var(--ic3)" stroke-width="2"/>${[0,60,120,180,240,300].map(d=>`<path d="M${x} 43 l0 -13" stroke="var(--ic2)" stroke-width="3" transform="rotate(${d} ${x} 43)"/>`).join("")}<circle cx="${x}" cy="43" r="4" fill="var(--ic4)"/>`).join("")}<rect x="14" y="64" width="40" height="6" fill="#c9a227"/>`,
  cpu:`${Array.from({length:8},(_,i)=>`<rect x="${34+i*7}" y="8" width="3" height="10" fill="#c9a227"/><rect x="${34+i*7}" y="72" width="3" height="10" fill="#c9a227"/>`).join("")}<rect x="26" y="16" width="68" height="58" rx="5" fill="var(--ic2)"/><rect x="38" y="26" width="44" height="38" rx="3" fill="var(--ic1)"/><rect x="38" y="26" width="44" height="38" rx="3" fill="none" stroke="var(--ic3)" stroke-width="1.5"/><circle cx="32" cy="22" r="2" fill="var(--ic3)"/>`,
  ram:`<rect x="6" y="28" width="108" height="30" rx="3" fill="var(--ic1)"/>${Array.from({length:8},(_,i)=>`<rect x="${12+i*13}" y="33" width="10" height="16" rx="1" fill="#0d1b33"/>`).join("")}<rect x="6" y="54" width="108" height="8" fill="#c9a227"/><rect x="56" y="54" width="4" height="8" fill="var(--bg)"/><rect x="6" y="22" width="108" height="6" rx="2" fill="var(--ic3)"/>`,
  ssd:`<rect x="10" y="32" width="100" height="26" rx="3" fill="var(--ic1)"/><rect x="104" y="32" width="6" height="26" fill="#c9a227"/><rect x="22" y="37" width="22" height="16" rx="1.5" fill="#0d1b33"/><rect x="50" y="37" width="18" height="16" rx="1.5" fill="#0d1b33"/><rect x="74" y="37" width="18" height="16" rx="1.5" fill="#0d1b33"/><circle cx="16" cy="45" r="3" fill="var(--bg)"/><rect x="22" y="37" width="22" height="3" fill="var(--ic3)"/>`};
  return `<svg viewBox="0 0 120 90" aria-hidden="true">${a[k]||a.pc}</svg>`;
}

/* ---------- 저장 (localStorage → sessionStorage → window.name) ---------- */
const KEY="dnw-proto-v1";
function readAll(){
  for(const st of [()=>localStorage,()=>sessionStorage]){try{const v=st().getItem(KEY);if(v)return JSON.parse(v)}catch(e){}}
  try{if(window.name.startsWith("DNW:"))return JSON.parse(window.name.slice(4))}catch(e){}
  return {};
}
function writeAll(o){
  const s=JSON.stringify(o);let ok=false;
  for(const st of [()=>localStorage,()=>sessionStorage]){try{st().setItem(KEY,s);ok=true}catch(e){}}
  try{window.name="DNW:"+s}catch(e){}
  return ok;
}
const store={
  get(k,d){const o=readAll();return o[k]!==undefined?o[k]:d},
  set(k,v){const o=readAll();o[k]=v;writeAll(o)},
  cart(){return store.get("cart",[])},
  setCart(c){store.set("cart",c)},
  add(id,sid,guide){const c=store.cart();const it=c.find(x=>x.id===id);if(it){it.sid=sid;it.qty=Math.min(9,it.qty+1)}else c.push({id,sid,qty:1,g:guide||null});store.setCart(c);return c},
  count(){return store.cart().reduce((a,x)=>a+x.qty,0)}
};

/* ---------- 판매처 (가격·배송·구매자 수는 예시 값, 상품마다 고정) ---------- */
const MARKETS=[{name:"쿠팡",logo:"coupang",kind:"market",fast:1,pop:1.6},{name:"11번가",logo:"11st",kind:"market",cheap:1,pop:1.1},{name:"네이버 플러스스토어",logo:"naver",kind:"market",pop:1.5}];
const OFFICIAL={LG:{name:"LG전자 공식몰",logo:"lg"},"삼성":{name:"삼성전자 공식몰",logo:"samsung"},BenQ:{name:"BenQ 공식스토어",logo:"benq"},ASUS:{name:"ASUS 공식스토어",logo:"asus"},"한성":{name:"한성컴퓨터 공식몰",logo:"hansung"},"로지텍":{name:"로지텍 공식스토어",logo:"logitech"}};
const SHOPS=["컴피아몰","하이텍스토어","PC플러스","디지털파크","메가컴","테크마트","굿바이트","에이스디지털"];
function rng(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
const cache={};
function sellers(p){
  if(cache[p.id])return cache[p.id];
  const r=rng(p.id),base=Math.round(p.price*10000/100)*100;
  const list=MARKETS.map(m=>({...m}));
  if(p.brand&&OFFICIAL[p.brand])list.push({...OFFICIAL[p.brand],kind:"official",trust:1});
  const fill=SHOPS.slice().sort(()=>r()-.5).slice(0,(6+Math.floor(r()*3))-list.length);
  fill.forEach(n=>list.push({name:n,kind:"shop"}));
  let L=list.map((m,i)=>{
    let price=base*(0.975+r()*0.1);if(m.cheap)price*=0.985;if(m.kind==="official")price*=1.02;if(m.kind==="shop")price*=0.99;
    price=Math.round(price/10)*10;
    const fee=m.kind==="market"&&m.fast?0:m.kind==="official"?0:(r()<0.6?0:(r()<0.5?2500:3000));
    const days=m.fast?(r()<0.6?0:1):m.kind==="official"?2+Math.floor(r()*2):1+Math.floor(r()*4);
    let buyers=Math.round(Math.pow(r(),2)*2600*(m.pop||0.6)+20);if(m.kind==="official")buyers=Math.round(buyers*0.8+300);
    const rating=Math.round(Math.min(4.95,(4.1+r()*0.8+(m.kind==="official"?0.15:0)))*10)/10;
    return {sid:"s"+i,name:m.name,logo:m.logo||null,kind:m.kind,price,fee,total:price+fee,days,buyers,rating,reviews:Math.round(buyers*(0.18+r()*0.25))};
  });
  L.sort((a,b)=>a.total-b.total||a.days-b.days);
  const low=L[0];
  const fastF=()=>L.reduce((a,b)=>b.days<a.days||(b.days===a.days&&b.total<a.total)?b:a);
  if(fastF()===low){low.days=Math.max(low.days,3);if(L[1].days>=low.days)L[1].days=Math.max(0,low.days-2)}
  const trustF=()=>L.reduce((a,b)=>trustScore(b)>trustScore(a)?b:a);
  if(trustF()===low){low.buyers=Math.round(low.buyers*0.25)+12;low.reviews=Math.round(low.buyers*0.2)}
  if(trustF()===fastF()){const t=L.filter(x=>x!==low&&x!==fastF()).sort((a,b)=>b.buyers-a.buyers)[0];if(t){t.buyers=fastF().buyers+420;t.rating=Math.max(t.rating,4.7);t.reviews=Math.round(t.buyers*0.34)}}
  if(trustF()===fastF()){const f=fastF();f.buyers=Math.round(f.buyers*0.3)+40;f.rating=Math.min(f.rating,4.4);f.reviews=Math.round(f.buyers*0.2)}
  return cache[p.id]=L;
}
function sellerMark(s,size){
  size=size||"m";
  if(s.logo)return `<span class="smark ${size}"><img src="media/logos/${s.logo}.png" alt="${s.name}"></span>`;
  return `<span class="smark ${size} txt">${s.name.slice(0,2)}</span>`;
}
function trustScore(s){return Math.log10(s.buyers+1)*1.0+(s.rating-4)*1.6+Math.log10(s.reviews+1)*0.35}
function picks(p){
  const L=sellers(p);
  const low=L[0];
  const fast=L.reduce((a,b)=>b.days<a.days||(b.days===a.days&&b.total<a.total)?b:a);
  const trust=L.reduce((a,b)=>trustScore(b)>trustScore(a)?b:a);
  const most=L.reduce((a,b)=>b.buyers>a.buyers?b:a);
  const minT=low.total,maxT=Math.max(...L.map(x=>x.total)),maxTr=Math.max(...L.map(trustScore)),minTr=Math.min(...L.map(trustScore));
  const score=s=>0.42*(1-(s.total-minT)/Math.max(1,maxT-minT))+0.25*(1-Math.min(s.days,4)/4)+0.33*((trustScore(s)-minTr)/Math.max(.01,maxTr-minTr));
  const best=L.reduce((a,b)=>score(b)>score(a)?b:a);
  return {low,fast,trust,most,best,score};
}
const DAYN=["일","월","화","수","목","금","토"];
function arrive(days,short){
  const d=new Date();d.setDate(d.getDate()+days);
  const w=DAYN[d.getDay()];
  if(days===0)return short?"오늘":"오늘 도착";
  if(days===1)return short?`내일(${w})`:`내일(${w}) 도착`;
  return short?`${d.getMonth()+1}/${d.getDate()}(${w})`:`${d.getMonth()+1}/${d.getDate()}(${w}) 도착`;
}
const won=v=>Math.round(v).toLocaleString("ko-KR");
const byId=id=>P.find(x=>x.id===id);
function catName(p){return p.cat==="periph"?{keyboard:"키보드",mouse:"마우스"}[p.sub]:{pc:"조립 PC",laptop:"노트북",monitor:"모니터",part:"부품"}[p.cat]}

/* ---------- AI 요약 (규칙 기반 프로토타입) ---------- */
const USE_TXT={office:"문서·학업",video:"영상 편집",["3d"]:"3D 작업",game:"게이밍"};
function usesOf(p,g){
  if(g&&g.use)return [g.use];
  const u=p.uses||[],r=[];
  if(u.includes("게이밍"))r.push("game");if(u.includes("영상 작업"))r.push("video");if(u.includes("3D 렌더링"))r.push("3d");
  return r.length?r:["office"];
}
function itemLine(p){
  const panelTxt={IPS:"어느 각도에서 봐도 색이 같은 IPS 패널",OLED:"검은색이 완벽한 OLED 패널",VA:"명암이 진한 VA 패널"};
  const resTxt={FHD:"FHD",QHD:"QHD","4K":"4K"};
  if(p.cat==="monitor"){
    const hz=p.hz||parseInt(p.sp.주사율);const pn=p.panel||(p.sp.패널||"").replace("Fast ","").replace("QD-","");
    let s=`${hz>=144?"부드러운 화면을 위해 ":""}${hz}Hz 주사율에 ${panelTxt[pn]||pn+" 패널"}을 쓴 ${p.inch}인치 모니터를 고르셨어요.`;
    if(p.sync==="module")s+=" 전용 칩으로 화면 끊김까지 막아줘요.";else if(p.sync==="compat")s+=" 게임할 때 화면이 찢어지지 않게 G-SYNC도 지원해요.";
    return s;
  }
  if(p.cat==="pc"){const g=p.gpu||p.sp.그래픽,c=p.cpu||p.sp.CPU;return /내장/.test(g)?`${c} 하나로 화면까지 처리하는 조용한 구성이에요.`:`${c}와 ${g} 조합이라 ${/5080/.test(g)?"4K에서도":/5070/.test(g)?"QHD 고주사율에서":"FHD 게임에서"} 여유 있게 돌아가요.`}
  if(p.cat==="laptop")return `${p.inch}인치 ${resTxt[p.res]} ${p.hz}Hz 화면에 ${p.gpu||p.sp.그래픽}가 들어간 노트북이에요.`;
  if(p.sub==="keyboard"){const sw=p.sw||p.sp.스위치;return `${sw.split(" ")[0]} 스위치 ${/무선/.test(p.sp.연결)||p.wl?"무선":"유선"} 키보드라 ${/자석/.test(sw)?"손을 떼는 순간 입력이 풀려 반응이 빨라요":/청축/.test(sw)?"딸깍딸깍 경쾌하게 칠 수 있어요":/갈축/.test(sw)?"살짝 걸리는 느낌으로 오타가 줄어요":"부드럽고 조용하게 칠 수 있어요"}.`}
  if(p.sub==="mouse"){const poll=p.poll||parseInt((p.sp.폴링레이트||"125").replace(/,/g,""));return `1초에 ${poll.toLocaleString()}번 위치를 알려주는 ${p.wl?"무선":"유선"} 마우스라 ${poll>=1000?"커서가 손을 바로 따라와요":"문서 작업에 딱 맞아요"}.`}
  return `${p.sum}을 고르셨어요.`;
}
function aiSummary(items){
  // items: [{p,g,s}] s = 선택한 판매처
  const uses=[...new Set(items.flatMap(x=>usesOf(x.p,x.g)))].map(u=>USE_TXT[u]);
  const head=uses.length?`${uses.join(" 및 ")}${uses.length>1?"을":/[가-힣]$/.test(uses[0])&&((uses[0].charCodeAt(uses[0].length-1)-0xac00)%28)?"을":"를"} 목적으로 하시네요.`:"";
  const lines=items.map(x=>itemLine(x.p));
  const maxD=Math.max(...items.map(x=>x.s?x.s.days:2));
  const tail=items.length?`${items.length>1?"모두 ":""}${arrive(maxD)}${maxD<=1?"할 예정이라 금방 받아보실 수 있어요.":" 예정이에요."}`:"";
  return {head,lines,tail};
}

function josa(w,a,b){const c=w.charCodeAt(w.length-1);const has=c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28>0;return w+(has?a:b)}
  
/* ---------- 적합도 (내 조건 ↔ 제품) ---------- */
const GK={pubg:2.4,fc:4.5,lol:7,ow:3.2,valo:6,lostark:3,maple:5,sudden:5.5,sc:6,mine:3.5,gta:2.8,diablo:2.6,bf6:2,cyber:1.3,mhw:1.1};
const RESF={FHD:1,QHD:1.45,"4K":2.4};
const USE_NEED={office:22,study:22,video:55,"3d":72};
function needOf(a){
  if(!a)return null;
  if(a.cat==="pc"||a.cat==="laptop"||(a.cat==="part"&&(a.sub==="gpu"||a.sub==="cpu"))){
    if(a.use==="game"){
      const gs=a.games&&a.games.length?a.games:["lol"];
      const hz=a.hz||60,rf=RESF[a.res||"FHD"];
      return Math.min(100,Math.round(Math.max(...gs.map(g=>hz*rf/(GK[g]||3)))));
    }
    return USE_NEED[a.use]||null;
  }
  return null;
}
function fitInfo(p,a){
  if(!a||!a.cat||p.cat!==a.cat)return null;
  if((a.cat==="periph"||a.cat==="part")&&a.sub&&p.sub!==a.sub)return null;
  let s=100;const good=[],bad=[];
  const n=needOf(a);
  if(n!=null){
    if(p.perf<n){s-=Math.min(45,(n-p.perf)*1.3+10);bad.push("원하는 작업에 비해 성능이 조금 부족해요")}
    else{s-=Math.min(8,(p.perf-n)*.2);good.push(p.perf-n>25?"성능이 조건보다 넉넉해요":"원하는 작업에 맞는 성능이에요")}
  }
  if(a.cat==="monitor"){
    const o=["FHD","QHD","4K"];
    if(a.size==="wide"){if(!p.wide){s-=16;bad.push("와이드 모니터가 아니에요")}else good.push("원하던 와이드 화면이에요")}
    else if(a.size){if(p.inch<+a.size){s-=14;bad.push("원하는 크기보다 작아요")}else good.push(`${p.inch}인치로 크기가 맞아요`)}
    if(a.res){const d=o.indexOf(a.res)-o.indexOf(p.res);if(d>0){s-=14*d;bad.push("원하는 화질보다 낮아요")}else good.push(`${p.res} 화질이에요`)}
    if(a.hz){if(p.hz<a.hz){s-=Math.min(20,Math.round((a.hz-p.hz)/a.hz*40)+6);bad.push("원하는 부드러움보다 낮아요")}else good.push(`${p.hz}Hz로 부드러워요`)}
    if(a.panel){if(!(p.panel||"").includes(a.panel)){s-=12;bad.push(`${a.panel} 패널이 아니에요`)}else good.push(`${a.panel} 패널이에요`)}
    if(a.sync){if(!(p.sync==="module"||(a.sync==="compat"&&p.sync==="compat"))){s-=12;bad.push("화면 끊김 방지 기능이 없어요")}else good.push("화면 끊김 방지를 지원해요")}
  }
  if(a.cat==="laptop"&&a.lsize){const [lo,hi]=a.lsize.split("-").map(Number);if(p.inch<lo||p.inch>hi){s-=7;bad.push("화면 크기가 조건과 달라요")}else good.push("원하던 화면 크기예요")}
  if(a.cat==="periph"){
    if(a.use){const g=a.use==="game";if(g&&!p.uses.includes("게이밍")){s-=20;bad.push("게이밍용이 아니에요")}else if(!g&&!p.uses.some(u=>u==="사무용"||u==="학업용")){s-=14;bad.push("게이밍 특화 제품이에요")}else good.push(g?"게이밍용이에요":"사무·학업용으로 알맞아요")}
    if(a.poll){if((p.poll||0)<a.poll){s-=12;bad.push("반응 속도가 조건보다 느려요")}else good.push("반응 속도가 빨라요")}
    if(a.wl){if(!p.wl){s-=15;bad.push("무선이 아니에요")}else good.push("무선이에요")}
  }
  if(a.budget&&a.budget!=="any"){
    const [lo,hi]=a.budget.split("-").map(Number);
    if(p.price>hi){s-=Math.min(30,Math.round((p.price-hi)/hi*60)+8);bad.push("예산보다 비싸요")}else good.push("예산 안이에요")}
  return {score:Math.max(12,Math.min(99,Math.round(s))),good,bad,need:n};
}
function fitLine(p,a){
  const f=fitInfo(p,a);if(!f)return "";
  if(f.score>=90)return `내 조건에 거의 딱 맞아요. ${f.good.slice(0,2).join(", ")}.`;
  if(f.score>=70)return f.bad.length?`대부분 맞아요. 다만 ${f.bad[0]}.`:`조건에 잘 맞아요. ${f.good.slice(0,2).join(", ")}.`;
  return `조건과 차이가 있어요. ${f.bad.slice(0,2).join(", ")}.`;
}

/* ---------- 사양을 쉬운 말로 ---------- */
const num=(v,re)=>{const m=String(v).replace(/,/g,"").match(re);return m?parseFloat(m[1]):null};
function specSay(k,v,p){
  v=String(v||"");
  switch(k){
    case"CPU":{const c=num(v,/(\d+)코어/);return c?`${c}코어라 여러 작업을 동시에 해도 버벅이지 않아요`:/HX|X3D|울트라9|i9/.test(v)?"고사양 게임·작업용 빠른 두뇌예요":"일상 작업과 게임을 무난하게 처리해요"}
    case"그래픽":if(/내장/.test(v))return "문서·영상 시청엔 충분, 게임은 가벼운 것만";
      if(/5050|5060(?! Ti)/.test(v))return "대부분 게임을 FHD로 부드럽게 돌려요";
      if(/5060 Ti|5070(?! Ti)/.test(v))return "QHD 게임도 높은 옵션으로 즐겨요";
      return "4K·고주사율 게임까지 여유로워요";
    case"메모리":{const g=num(v,/(\d+)GB/);if(/GDDR/.test(v))return g>=16?"고화질 게임 텍스처도 넉넉히 담아요":"FHD~QHD 게임에 알맞은 용량이에요";return g>=64?"무거운 3D·영상 작업도 넉넉해요":g>=32?"영상 편집까지 여유 있어요":"웹서핑·게임을 동시에 해도 무난해요"}
    case"저장장치":case"용량":{const t=/TB/.test(v)?num(v,/(\d+)TB/)*1000:num(v,/(\d+)GB/);if(/×/.test(v))return "두 개를 같이 꽂아 더 빠르게 동작해요";return t>=2000?"사진·영상·게임을 걱정 없이 담아요":t>=1000?"게임 10개 정도는 넉넉히 설치해요":"게임 몇 개 설치하면 금방 차요"}
    case"파워":return /골드|플래티넘/.test(v)?"전기를 효율 좋게, 안정적으로 공급해요":"사양에 맞는 전기를 공급해요";
    case"권장파워":return `이 정도 파워가 있는 PC에 달아야 해요`;
    case"화면":return /OLED/.test(v)?"검은색이 진하고 색이 아주 선명해요":(num(v,/(\d+)Hz/)||60)>=144?"움직임이 부드러운 게이밍 화면이에요":"문서·영상용 기본 화면이에요";
    case"무게":{const w=num(v,/([\d.]+)kg/);if(w!=null)return w<1.5?"가방에 넣고 매일 들고 다니기 좋아요":w<2.1?"가끔 들고 다닐 만해요":"주로 책상에 두고 쓰기 좋아요";const g=num(v,/(\d+)g/);return g<=60?"초경량이라 손목 힘 없이 빠르게 움직여요":"적당한 무게감으로 안정적이에요"}
    case"배터리":{const h=num(v,/(\d+)시간/);return h>=14?"충전기 없이 하루 종일 써요":h>=8?"반나절 정도 버텨요":"충전기를 꽂고 쓰는 게 좋아요"}
    case"크기":return /커브드/.test(v)?"좌우로 넓게 감싸서 몰입감이 좋아요":(num(v,/(\d+)인치/)||24)>=32?"크고 시원하게 보여요":(num(v,/(\d+)인치/)||24)>=27?"가장 많이 쓰는 인기 크기예요":"책상이 좁아도 괜찮아요";
    case"해상도":return /4K/.test(v)?"글씨까지 아주 선명해요":/UW/.test(v)?"옆으로 넓어 창을 여러 개 띄우기 좋아요":/QHD/.test(v)?"27인치에서 가장 선명하고 인기 많아요":"가장 흔한 기본 화질이에요";
    case"주사율":{const h=num(v,/(\d+)Hz/);return h>=240?"FPS 게임도 잔상 없이 아주 부드러워요":h>=144?"게임 움직임이 부드러워요":"문서·영상용으로 충분해요"}
    case"패널":return /OLED/.test(v)?"완벽한 검은색과 빠른 반응":/IPS/.test(v)?"어느 각도에서 봐도 색이 같아요":"검은색이 진해 영화 보기 좋아요";
    case"끊김방지":return /모듈/.test(v)?"낮은 프레임에서도 매끄러워요":/호환/.test(v)?"게임 중 화면 찢어짐을 막아줘요":"게임 중 화면이 찢어질 수 있어요";
    case"응답속도":return (num(v,/([\d.]+)ms/)||5)<=1?"잔상이 거의 없어요":"일반 작업엔 충분해요";
    case"단자":return /USB-C/.test(v)?"노트북을 선 하나로 연결·충전해요":"PC·콘솔을 바로 연결해요";
    case"키캡":return /PBT/.test(v)?"번들거림이 적고 오래가요":"가볍고 매끈한 촉감이에요";
    case"스위치":return /저소음/.test(v)?"조용해서 사무실에서도 편해요":/자석/.test(v)?"누르는 깊이를 조절해 게임 입력이 가장 빨라요":/갈축/.test(v)?"살짝 걸리는 손맛이 있어요":"부드럽게 쑥 들어가요";
    case"연결":return /블루투스/.test(v)?"선 없이 여러 기기에 번갈아 연결해요":/2\.4/.test(v)?"무선이지만 끊김이 적어요":"선으로 연결해 끊김이 없어요";
    case"배열":return /풀배열/.test(v)?"숫자 키패드까지 다 있어요":/텐키리스/.test(v)?"숫자패드를 빼서 마우스 공간이 넓어요":"작고 깔끔해 책상이 넓어 보여요";
    case"폴링레이트":{const h=num(v,/([\d]+)Hz/);return `1초에 ${h?h.toLocaleString():""}번 입력을 보내요`}
    case"센서":return "작은 손 움직임도 정확하게 읽어요";
    case"버튼":return /광/.test(v)?"클릭이 빠르고 오래 써도 고장이 적어요":"엄지 버튼으로 앞·뒤 이동이 편해요";
    case"모양":return /인체공학/.test(v)?"손목이 편하게 감싸는 모양이에요":/초경량/.test(v)?"가벼워서 빠르게 움직여요":"양손 누구나 잡기 편해요";
    case"코어·스레드":return "여러 일을 나눠서 동시에 처리해요";
    case"최대클럭":return "순간 속도가 빨라 게임 프레임이 올라가요";
    case"읽기":return "게임·프로그램을 빠르게 열어요";
    case"쓰기":return "큰 파일도 빠르게 저장해요";
    case"길이":return "케이스에 들어가는 길이인지 꼭 확인해요";
    case"소켓":return "메인보드 소켓과 같아야 꽂을 수 있어요";
    case"내장그래픽":return "그래픽카드 없이도 화면이 나와요";
    case"속도":return "높을수록 데이터를 빨리 주고받아요";
    case"타이밍":return "숫자가 낮을수록 반응이 빨라요";
    case"인터페이스":return /5\.0/.test(v)?"가장 빠른 최신 규격이에요":"대부분 메인보드에 맞는 빠른 규격이에요";
    case"특징":return /DLSS|FSR/.test(v)?"AI로 프레임을 더 끌어올려요":"";
  }
  return "";
}

window.DNW={fitInfo,fitLine,needOf,specSay,sellerMark,josa,P,byId,icon,thumb,store,sellers,picks,trustScore,arrive,won,catName,aiSummary,itemLine};
})();
