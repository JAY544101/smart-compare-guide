/* =========================================================
   스마트비교 가이드 — 공통 동작 스크립트
   - 제휴 링크 중앙 설정(links.js)을 읽어 CTA 버튼에 주입
   - 글별·버튼별 sub_id / utm_content 자동 생성
   - 링크 미설정 시 안내 토스트
   - 홈 카테고리 필터 (?cat= 지원)
   ========================================================= */
(function () {
  "use strict";

  var config = window.SMART_COMPARE_LINKS || {};
  var links = config.links || {};
  var campaigns = config.campaigns || {};
  var pageId = document.body.getAttribute("data-page-id") || "home";

  function clean(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function buildUrl(raw, key, slot) {
    var subId = pageId + "_" + slot;
    var params = {
      utm_source: config.utmSource || "smartcompare",
      utm_medium: "cpa",
      utm_campaign: key,
      utm_content: subId
    };
    var subParam = config.subIdParam || "sub_id";
    params[subParam] = subId;

    try {
      var url = new URL(raw, window.location.href);
      Object.keys(params).forEach(function (name) {
        if (!url.searchParams.has(name)) {
          url.searchParams.set(name, params[name]);
        } else if (name === subParam) {
          // 기존 sub_id 가 있으면 뒤에 글 식별자를 붙여 구분한다
          var existing = url.searchParams.get(name);
          if (existing && existing.indexOf(subId) === -1) {
            url.searchParams.set(name, existing + "_" + subId);
          }
        }
      });
      return url.toString();
    } catch (err) {
      var joiner = raw.indexOf("?") === -1 ? "?" : "&";
      return (
        raw +
        joiner +
        Object.keys(params)
          .map(function (name) {
            return encodeURIComponent(name) + "=" + encodeURIComponent(params[name]);
          })
          .join("&")
      );
    }
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function getToast() {
    var toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    return toast;
  }

  function showToast(message) {
    var toast = getToast();
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3600);
  }

  /* ---------- CTA binding ---------- */
  function applyAffiliateLinks() {
    var buttons = document.querySelectorAll("[data-affiliate]");
    Array.prototype.forEach.call(buttons, function (btn) {
      var key = btn.getAttribute("data-affiliate");
      var slot = btn.getAttribute("data-slot") || "cta";
      var raw = clean(links[key]);

      if (raw) {
        btn.setAttribute("href", buildUrl(raw, key, slot));
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener sponsored");
        btn.removeAttribute("aria-disabled");
        btn.classList.remove("is-pending");
      } else {
        btn.setAttribute("href", "#pending-affiliate-link");
        btn.removeAttribute("target");
        btn.setAttribute("rel", "nofollow");
        btn.setAttribute("aria-disabled", "true");
        btn.classList.add("is-pending");
      }
    });

    // 링크가 아직 없는 캠페인의 "준비 중" 표시만 노출
    var notes = document.querySelectorAll("[data-pending-note]");
    Array.prototype.forEach.call(notes, function (note) {
      var key = note.getAttribute("data-pending-note");
      note.hidden = !!clean(links[key]);
    });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("[data-affiliate]") : null;
    if (!link) return;

    var key = link.getAttribute("data-affiliate");
    if (!clean(links[key])) {
      event.preventDefault();
      var info = campaigns[key];
      var name = info && info.name ? info.name : "제휴 상담";
      showToast(
        "「" + name + "」 제휴 링크를 준비 중입니다. 링크가 연결되면 바로 상담 신청 페이지로 이동합니다."
      );
    }
  });

  /* ---------- Home category filter ---------- */
  function initFilter() {
    var filterBar = document.querySelector("[data-filter-bar]");
    if (!filterBar) return;

    var buttons = Array.prototype.slice.call(
      filterBar.querySelectorAll("[data-filter]")
    );
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("[data-guide-cat]")
    );
    var emptyNote = document.querySelector("[data-empty-note]");

    function setFilter(cat, opts) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = cat === "all" || card.getAttribute("data-guide-cat") === cat;
        card.hidden = !match;
        if (match) shown += 1;
      });

      buttons.forEach(function (btn) {
        var active = btn.getAttribute("data-filter") === cat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      if (emptyNote) emptyNote.style.display = shown === 0 ? "block" : "none";

      if (opts && opts.updateUrl && window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        if (cat === "all") url.searchParams.delete("cat");
        else url.searchParams.set("cat", cat);
        url.hash = "";
        window.history.replaceState(null, "", url.toString());
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilter(btn.getAttribute("data-filter"), { updateUrl: true });
      });
    });

    var params = new URLSearchParams(window.location.search);
    var initial = params.get("cat");
    var valid = buttons.some(function (btn) {
      return btn.getAttribute("data-filter") === initial;
    });
    setFilter(valid && initial ? initial : "all", { updateUrl: false });

    // 헤더에서 ?cat=... 로 들어올 때마다 필터 적용
    window.addEventListener("popstate", function () {
      var p = new URLSearchParams(window.location.search);
      var c = p.get("cat") || "all";
      setFilter(c, { updateUrl: false });
    });
  }

  /* ---------- Header nav active state ---------- */
  function markActiveNav() {
    var links = document.querySelectorAll(".main-nav a[data-nav]");
    var params = new URLSearchParams(window.location.search);
    var cat = params.get("cat");
    if (!cat) return;
    Array.prototype.forEach.call(links, function (a) {
      if (a.getAttribute("data-nav") === cat) a.classList.add("is-active");
    });
  }

  /* ---------- Footer year ---------- */
  function setYear() {
    var els = document.querySelectorAll("[data-year]");
    Array.prototype.forEach.call(els, function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    applyAffiliateLinks();
    initFilter();
    markActiveNav();
    setYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
