/* 공통 푸터 — 모든 페이지에 한 번만 붙입니다 */
(function(){
  if(document.querySelector(".sitefoot"))return;
  const ico={
    ig:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    yt:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/></svg>',
    blog:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/></svg>',
    app:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>'
  };
  const col=(t,items)=>`<div><h4>${t}</h4><ul>${items.map(([n,h])=>`<li><a href="${h||"#"}">${n}</a></li>`).join("")}</ul></div>`;
  const f=document.createElement("footer");
  f.className="sitefoot";
  f.innerHTML=`<div class="fw">
    <div class="ftop">
      <div class="fbrand"><img src="media/danawa-logo.png" alt="danawa"><p>부품을 몰라도, 하는 일만 고르면<br>맞는 PC와 가장 좋은 구매처까지.</p>
        <div class="fsns"><a href="#" aria-label="인스타그램">${ico.ig}</a><a href="#" aria-label="유튜브">${ico.yt}</a><a href="#" aria-label="블로그">${ico.blog}</a><a href="#" aria-label="앱 다운로드">${ico.app}</a></div></div>
      ${col("서비스",[["구성하기","index.html"],["전체 상품","explore.html?cat=all"],["장바구니","cart.html"],["디자인 규칙","components.html"]])}
      ${col("카테고리",[["조립 PC","index.html#pc"],["노트북","index.html#laptop"],["모니터","index.html#monitor"],["키보드","index.html#keyboard"],["마우스","index.html#mouse"]])}
      ${col("고객지원",[["공지사항"],["자주 묻는 질문"],["1:1 문의"],["주문·배송 조회"],["오류 신고"]])}
      ${col("파트너",[["판매처 입점 문의"],["제휴 문의"],["광고 문의"],["API 서비스"]])}
      <div class="fcs"><small>고객센터</small><strong>1600-0000</strong><p>평일 09:00 – 18:00 · 점심 12:00 – 13:00<br>주말·공휴일 휴무</p>
        <div class="fbtns"><a class="p" href="#">1:1 문의하기</a><a class="g" href="#">자주 묻는 질문</a></div></div>
    </div>
    <nav class="flegal" aria-label="약관 및 정책"><a href="#">회사소개</a><a href="#">이용약관</a><a class="fb" href="#">개인정보처리방침</a><a href="#">청소년보호정책</a><a href="#">전자금융거래약관</a><a href="#">판매처 이용약관</a><a href="#">채용</a></nav>
    <p class="finfo"><b>가격비교 서비스 안내</b> · 이 서비스는 통신판매중개자로서 거래 당사자가 아니며, 상품 정보와 거래에 대한 책임은 각 판매처에 있습니다. 결제·배송·환불은 판매처의 약관을 따릅니다.<br>
    <b>사업자 정보</b> · 상호 (예시) 다나와 리디자인 스튜디오 · 대표 (예시) · 사업자등록번호 000-00-00000 · 통신판매업 신고 제0000-서울-0000호 · 주소 (예시) 경기도 시흥시</p>
    <div class="fbot"><span>© 2026 Danawa Redesign Prototype</span><span class="proto">비공식 학생 프로토타입 — 실제 다나와와 무관하며 상품·가격·판매처 정보는 모두 예시예요.</span></div>
  </div>`;
  document.body.appendChild(f);
})();

/* 레이아웃 보조 — 내비 현재 위치, 목록 다크 존, 큰 숫자 하이라이트 */
(function(){
  const page=document.body.dataset.page;
  document.querySelectorAll(".hdnav a").forEach(a=>{
    const h=a.getAttribute("href")||"";
    if((page==="explore"&&/#list|explore/.test(h))||(page==="index"&&/index/.test(h)))a.classList.add("on");
  });
  if(page==="explore"){
    const grid=document.getElementById("grid");
    if(grid&&!grid.closest(".darkzone")){
      const z=document.createElement("section");z.className="darkzone";
      const tabs=document.getElementById("tabs");tabs.before(z);
      ["tabs","list","cmpmsg","grid"].forEach(id=>{const n=document.getElementById(id);if(n)z.appendChild(n)});
    }
    const gt=document.getElementById("gtext");
    const mark=()=>{const h=gt&&gt.querySelector("h1");if(!h||h.querySelector(".nhl"))return;
      const nx=h.innerHTML.replace(/(\d[\d,]*)(개)/,'<span class="nhl">$1</span>$2');if(nx!==h.innerHTML)h.innerHTML=nx};
    if(gt){mark();new MutationObserver(mark).observe(gt,{childList:true,subtree:true})}
  }
})();

/* 좁은 화면에서는 검색 안내 문구를 짧게 */
(function(){
  const i=document.querySelector(".search input");if(!i)return;
  const full=i.getAttribute("placeholder")||"";
  const fit=()=>{i.setAttribute("placeholder",innerWidth<760?"검색":full)};
  fit();addEventListener("resize",fit);
})();
