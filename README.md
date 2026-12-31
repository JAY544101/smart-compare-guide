# 스마트비교 가이드 — CPA 비교 사이트

장기렌트·리스와 틈새 렌탈(타이어·철거·복합기)의 **계약 전 조건 비교 가이드 13편**을 담은 정적 웹사이트입니다.
GitHub Pages로 무료 배포되며, 개인정보(이름·전화번호)를 수집하는 입력 폼 없이 **제휴사 공식 상담 페이지로 아웃링크**만 사용합니다.

- 라이브 주소: https://jay544101.github.io/smart-compare-guide/
- 저장소: https://github.com/JAY544101/smart-compare-guide
- 기준일: 2026-12-31

---

## 1. 제휴 링크 교체 방법 (한 곳만 수정)

모든 글의 상담 버튼은 **`assets/js/links.js`** 한 파일만 수정하면 전체에 반영됩니다.
디비센스 가입 후 발급받은 추적 링크를 아래 7개 키의 빈 문자열(`""`) 자리에 붙여넣고 저장 → 커밋·푸시하면 끝입니다.

```js
links: {
  car_chadream: "https://...",        // 장기렌트/리스 차드림 (47,000원)
  car_shinchadream: "https://...",    // 장기렌트/리스 신차드림 (30,000원)
  tire_nexen_normal: "https://...",   // (일반차량) 넥센 타이어 렌탈 (22,000원)
  tire_nexen_winter: "https://...",   // (윈터타이어) 넥센타이어 렌탈 (22,000원)
  demolition_muchon: "https://...",   // 철거업체 철거견적 전국비교, 무촌철거 (24,000원)
  copier_ja: "https://...",           // 복합기 렌탈, 제이에이솔루션 (20,000원)
  copier_ok2: "https://..."           // 복합기렌탈, 오케이프린팅 II (24,000원)
}
```

- 값이 비어 있으면 버튼 클릭 시 깨진 페이지(404)로 가지 않고 **"제휴 링크 준비 중" 안내 토스트**가 표시됩니다.
- 링크에 쿼리(`?a=b`)가 이미 있어도 아래 추적 파라미터가 자동으로 붙습니다.

| 파라미터 | 값 예시 | 설명 |
|---|---|---|
| `sub_id` | `rent-no-deposit_primary` | 글 ID + 버튼 위치(`primary`/`secondary`/`aside`/`mobile`) |
| `utm_source` | `smartcompare` | 고정 |
| `utm_medium` | `cpa` | 고정 |
| `utm_campaign` | `car_chadream` | 캠페인 키 |
| `utm_content` | `rent-no-deposit_primary` | `sub_id`와 동일 |

> 플랫폼이 `sub_id` 대신 다른 파라미터명을 받는다면 `links.js`의 `subIdParam` 값을 바꾸면 됩니다.

### 캠페인 키 ↔ 사용 글

| 키 | 캠페인 | 단가(2026-12-23 확인) | 사용 글 |
|---|---|---:|---|
| `car_chadream` | 장기렌트/리스 차드림 | 47,000원 | 장기렌트·리스 5편 전부 (주력) |
| `car_shinchadream` | 장기렌트/리스 신차드림 | 30,000원 | 장기렌트·리스 5편 전부 (보조/주력 혼용) |
| `tire_nexen_normal` | (일반차량) 넥센 타이어 렌탈 | 22,000원 | 타이어 2편 |
| `tire_nexen_winter` | (윈터타이어) 넥센타이어 렌탈 | 22,000원 | 타이어 2편 |
| `demolition_muchon` | 철거업체 철거견적 전국비교, 무촌철거 | 24,000원 | 철거 1편 |
| `copier_ja` | 복합기 렌탈, 제이에이솔루션 | 20,000원 | 복합기 2편 |
| `copier_ok2` | 복합기렌탈, 오케이프린팅 II | 24,000원 | 복합기 2편 |

---

## 2. 글 13편 목록

| # | 카테고리 | 제목 | 파일 |
|---|---|---|---|
| 1 | 장기렌트·리스 | 무보증 장기렌트 승인 조건과 거절 시 대안 | `articles/no-deposit-long-term-rent.html` |
| 2 | 장기렌트·리스 | 장기렌트 보증금·선수금 차이 비교 | `articles/deposit-vs-advance-payment.html` |
| 3 | 장기렌트·리스 | 개인사업자 장기렌트 비용처리 한도와 세무 확인 사항 | `articles/business-rent-tax-guide.html` |
| 4 | 장기렌트·리스 | 장기렌트 vs 오토리스 사업자 유리한 조건 비교 | `articles/rent-vs-auto-lease-business.html` |
| 5 | 장기렌트·리스 | 장기렌트 만기 인수·반납 유리한 기준 및 중도해지 위약금 줄이는 법 | `articles/maturity-return-early-termination.html` |
| 6 | 타이어 렌탈 | 넥센타이어 렌탈 구매 vs 렌탈 총비용 비교 (일반차량 기준) | `articles/nexen-tire-rental-vs-purchase.html` |
| 7 | 타이어 렌탈 | 윈터타이어 렌탈 장단점과 겨울철 교체·보관 체크리스트 | `articles/winter-tire-rental-checklist.html` |
| 8 | 철거 견적 | 상가·원상복구 철거 견적 비교 체크리스트 | `articles/demolition-quote-checklist.html` |
| 9 | 복합기 렌탈 | 소규모 사무실 복합기 렌탈 vs 구매 비용 비교 | `articles/office-copier-rental-vs-buy.html` |
| 10 | 복합기 렌탈 | 복합기 렌탈 계약 전 확인해야 할 매수 초과요금·AS 기준 | `articles/copier-rental-overage-as-guide.html` |
| 11 | 타이어 렌탈 | 넥센 타이어 렌탈 중도해지·위약금·제휴카드 조건, 계약 전 확인할 6가지 | `articles/nexen-tire-rental-contract-check.html` |
| 12 | 철거 견적 | 2027 소상공인 폐업철거 지원금(공식 기준 600만원) 준비와 원상복구 견적 비교 순서 | `articles/store-closure-demolition-subsidy-2027.html` |
| 13 | 복합기 렌탈 | 소규모 사무실·스타트업 복합기 단기 vs 장기 렌탈, 지역별 상담 가능 기준 정리 | `articles/small-office-copier-short-term-vs-long.html` |

모든 글은 공통 4블록 템플릿으로 구성됩니다.
**① 조건 지정형 제목·도입부 → ② 핵심 비교표(모바일 가로 스크롤) → ③ 계약 전 필수 체크리스트 4가지 → ④ CTA 버튼 + 표시광고법 필수 고지 문구**

---

## 2-1. 무료 계산기·자가진단 도구 3종 (2027-01-01 추가)

| # | 도구 | 파일 | 주요 기능 |
|---|---|---|---|
| 1 | 타이어 구매 vs 렌탈 손익분기 계산기 | `tools/tire-calculator.html` | 구매 총액·월 렌탈료·약정 개월(24/36/48)·연 관리비·'제휴카드 사용시' 할인가 → 총비용 비교·차액·손익분기 |
| 2 | 폐업철거 지원금 10초 자가진단기 | `tools/demolition-check.html` | 5문항(폐업 상태·소상공인·원상복구·평수·지역) → 결과 요약·공식 기준 600만원·견적 전 필수 체크 5항목 |
| 3 | 사무실 복합기 월 출력량 요금 시뮬레이터 | `tools/copier-simulator.html` | 월 흑백·컬러 출력량·기본료·포함 매수·초과 단가·구매가·월 유지비 → 월 예상 요금·3년(36개월) 구매 vs 렌탈 비교·지역/기간 안내 |

- 모두 정적 HTML+CSS+JS(서버 없음)이고, 입력값은 브라우저에서만 계산되며 서버로 전송되지 않습니다.
- 상담 버튼은 기존 `assets/js/links.js`의 추적 링크를 그대로 사용합니다(`sub_id` 예: `tool-tire-calculator_primary`).
- 모든 도구에 제휴 고지 문구와 "가정 예시 계산" 안내가 들어갑니다.

---

## 3. 폴더 구조

```
cpa-compare-site/
├─ index.html                  # 홈 (카테고리 필터 · 무료 도구 3종 · 13편 카드 · FAQ)
├─ articles/                   # 롱테일 글 13편
├─ tools/                      # 무료 계산기·자가진단 도구 3종
├─ assets/
│  ├─ css/style.css            # 공통 디자인 (다크 네이비 + 화이트 + 포인트 블루)
│  ├─ css/tools.css            # 도구 페이지·홈 도구 섹션 스타일
│  ├─ js/links.js              # ★ 제휴 링크 중앙 설정 (여기만 수정)
│  ├─ js/app.js                # CTA 링크 주입·sub_id 자동 생성·토스트·카테고리 필터
│  └─ img/                     # favicon.svg · og-cover.png(1200×630)
├─ 404.html
├─ robots.txt
├─ sitemap.xml
└─ README.md
```

SEO 기본기: 페이지별 고유 `<title>`·`description`·Open Graph·canonical, JSON-LD(Article + FAQPage + BreadcrumbList / 홈 WebSite + FAQPage + ItemList), `sitemap.xml`, `robots.txt`.

---

## 4. 운영 원칙

- **표시광고법 고지**: 모든 글의 CTA 하단과 푸터에 아래 문구가 고정되어 있습니다.
  > 이 페이지는 제휴 마케팅 활동의 일환으로, 링크를 통한 상담 신청 시 일정액의 수수료를 제공받을 수 있습니다. 실제 월 납입금·승인 여부·계약 조건은 각 업체 심사 기준에 따라 달라질 수 있습니다.
- **개인정보 미수집**: 자체 입력 폼이 없고 제휴사 공식 페이지로 이동만 합니다.
- **낚시성 표현 금지**: "무조건 승인", "최저가 보장" 같은 표현을 쓰지 않았습니다.
- **금액 표기**: 글 속 금액은 구조 이해를 위한 **가정 예시**이며 실제 견적이 아님을 표와 각주에 명시했습니다.
- **세무·법률 정보**: 일반 정보 제공 목적이며 자문이 아님을 본문·푸터에 고지했습니다.

## 5. 로컬 미리보기 (개발용)

```bash
cd cpa-compare-site
python3 -m http.server 8000
# http://localhost:8000
```

정적 HTML을 직접 수정해도 되고, 생성 스크립트(`_build/`, 저장소에는 포함하지 않음)로 다시 빌드해도 됩니다.
