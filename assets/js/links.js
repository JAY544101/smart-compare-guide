/* =====================================================================
   스마트비교 가이드 — 제휴 링크 중앙 설정 파일
   ---------------------------------------------------------------------
   ★ 제휴(디비센스) 가입 후 추적 링크를 받으면, 아래 links 안의
     해당 키에 주소만 붙여넣으면 사이트의 10개 글·모든 버튼에
     한 번에 반영됩니다. (다른 파일은 수정하지 않아도 됩니다.)

   사용 예)
   car_chadream: "https://제휴사가발급한-추적링크",

   - 값이 비어 있으면 버튼 클릭 시 깨진 페이지로 가지 않고
     "제휴 링크 준비 중" 안내 토스트가 표시됩니다.
   - 링크에 이미 쿼리(?a=b)가 있어도 아래 값이 자동으로 붙습니다.
       sub_id      : 글별·버튼별 고유값 (예: rent-no-deposit_primary)
       utm_source  : smartcompare
       utm_medium  : cpa
       utm_campaign: 캠페인 키 (예: car_chadream)
       utm_content : sub_id 와 동일
   - sub_id 를 플랫폼이 다른 이름(예: aff_id, click_id)으로 받는다면
     아래 subIdParam 값을 바꾸면 됩니다.
   ===================================================================== */

window.SMART_COMPARE_LINKS = {
  updatedAt: "2026-12-25",
  utmSource: "smartcompare",
  subIdParam: "sub_id",

  /* ▼▼▼ 제이님이 디비센스에서 발급받은 링크를 여기에 붙여넣으세요 ▼▼▼ */
  links: {
    car_chadream: "https://len3h3jfh8.sens.kr",        // 장기렌트/리스 차드림 (47,000원)
    car_shinchadream: "https://p3o6jdqnyx.sens.kr",    // 장기렌트/리스 신차드림 (30,000원)
    tire_nexen_normal: "https://nex1xe5kfd.sens.kr",   // (일반차량) 넥센 타이어 렌탈 (22,000원)
    tire_nexen_winter: "https://hfb9xom5ri.sens.kr",   // (윈터타이어) 넥센타이어 렌탈 (22,000원)
    demolition_muchon: "https://wd6qjt40pi.sens.kr",   // 철거업체 철거견적 전국비교, 무촌철거 (24,000원)
    copier_ja: "https://jt0kv8k51o.sens.kr",           // 복합기 렌탈, 제이에이솔루션 (20,000원)
    copier_ok2: "https://cfxdjwisfr.sens.kr"           // 복합기렌탈, 오케이프린팅 II (24,000원)
  },
  /* ▲▲▲ 링크가 연결되면 위 빈 문자열만 채우면 됩니다 ▲▲▲ */

  /* 캠페인 정보 — 안내 문구·버튼 매칭에 사용 (이름을 바꿔도 사이트 동작에는 영향 없음) */
  campaigns: {
    car_chadream: {
      name: "장기렌트·리스 차드림",
      category: "장기렌트·리스",
      reward: "47,000원",
      approval: "80%"
    },
    car_shinchadream: {
      name: "장기렌트·리스 신차드림",
      category: "장기렌트·리스",
      reward: "30,000원",
      approval: "96%"
    },
    tire_nexen_normal: {
      name: "넥센 타이어 렌탈 (일반차량)",
      category: "타이어 렌탈",
      reward: "22,000원",
      approval: "98%"
    },
    tire_nexen_winter: {
      name: "넥센 타이어 렌탈 (윈터타이어)",
      category: "타이어 렌탈",
      reward: "22,000원",
      approval: "97%"
    },
    demolition_muchon: {
      name: "무촌철거 철거견적 전국비교",
      category: "철거 견적",
      reward: "24,000원",
      approval: "98%"
    },
    copier_ja: {
      name: "제이에이솔루션 복합기 렌탈",
      category: "복합기 렌탈",
      reward: "20,000원",
      approval: "83%"
    },
    copier_ok2: {
      name: "오케이프린팅 II 복합기 렌탈",
      category: "복합기 렌탈",
      reward: "24,000원",
      approval: "64%"
    }
  }
};
