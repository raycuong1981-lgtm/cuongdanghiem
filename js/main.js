/* ============================================================
   Cường Đa Nghiệm — shared site script
   ============================================================ */

/* ⚠️ SỐ ZALO NHẬN ĐƠN & LIÊN HỆ — sửa 1 chỗ duy nhất ở đây */
const SITE = {
  zalo: "0905713413",
  zaloLink: "https://zalo.me/0905713413",
  email: "hotro@cuongdanghiem.vn",
};

/* ============================================================
   Bộ icon SVG — tự động thay thế emoji trong HTML.
   Nhờ vậy không phải sửa markup, và nếu JS lỗi thì emoji vẫn hiện
   (giảm chất lượng chứ không vỡ giao diện).
   ============================================================ */
const ICONS = {
  "📣": '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  "📦": '<path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/>',
  "💬": '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.4-8.4h.6a8.4 8.4 0 0 1 8 8v.4z"/>',
  "🤖": '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 4.5v3.5"/><circle cx="12" cy="3" r="1"/><path d="M9 13h.01M15 13h.01M9.5 17h5"/>',
  "🏪": '<path d="M3 9h18l-1.5-5.5a1 1 0 0 0-1-.5h-13a1 1 0 0 0-1 .5L3 9z"/><path d="M4 9v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M9.5 21v-6h5v6"/>',
  "🎯": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  "💰": '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v7M10 11.8h3.2M10.5 14.8h3"/><path d="M8 4.5h8"/>',
  "💵": '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  "🎨": '<path d="M12 3a9 9 0 0 0 0 18c1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.3-9-7.3z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="8.5" r="1"/>',
  "🗓": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  "🔔": '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  "📊": '<path d="M3 21h18"/><path d="M6.5 18v-6M12 18V8M17.5 18V4"/>',
  "📈": '<path d="m3 17 6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
  "⭐": '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z"/>',
  "⚡": '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  "🔒": '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  "✍": '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
  "🤝": '<path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 20v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  "🌱": '<path d="M12 21V11"/><path d="M12 11C12 7 9 5 5 5c0 4 3 6 7 6z"/><path d="M12 13c0-3 2.5-5 6-5 0 3-2.5 5-6 5z"/>',
  "🎒": '<path d="M5 21V9a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v12z"/><path d="M9.5 4V3h5v1"/><path d="M8.5 13h7v4h-7z"/>',
  "🎓": '<path d="m12 4 10 5-10 5L2 9l10-5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  "🚀": '<path d="M5 13c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M14.5 4.5C17 2 21 2 21 2s0 4-2.5 6.5L14 13l-3-3 3.5-5.5z"/><path d="M11 10 8 9l-3 3 3 1"/><path d="m14 13 1 3 3-3-1-3"/>',
  "🏡": '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z"/><path d="M9.5 21v-7h5v7"/>',
  "📍": '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  "📞": '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2z"/>',
  "✉": '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
  "🌐": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
  "📘": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  "📕": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  "🎁": '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9"/><path d="M12 8v13"/><path d="M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5"/>',
  "💼": '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  "🕘": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  "✦": '<path d="m12 3 2 6.5L20.5 12 14 14l-2 6.5L10 14 3.5 12 10 9.5 12 3z"/>',
  "↑": '<path d="M12 20V5"/><path d="m5 12 7-7 7 7"/>',
  "☰": '<path d="M3 6h18M3 12h18M3 18h18"/>',
  "✕": '<path d="M18 6 6 18M6 6l12 12"/>',
};
const ICON_ALIASES = { "🗓️": "🗓", "✍️": "✍", "✉️": "✉", "⭐️": "⭐", "⚡️": "⚡" };

function svgIcon(key, cls) {
  const inner = ICONS[key] || ICONS[ICON_ALIASES[key]];
  if (!inner) return null;
  return (
    '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    inner + "</svg>"
  );
}

// Bắt emoji kể cả khi có ký tự biến thể U+FE0F đi kèm
const EMOJI_RE = /([←-⇿☀-➿⬀-⯿\u{1F300}-\u{1FAFF}]️?)/gu;

function initIcons() {
  // 1) Icon dạng khối: nội dung chỉ là một emoji duy nhất
  document.querySelectorAll(".icon, .product-thumb, .float-top").forEach((el) => {
    const t = el.textContent.trim().replace(/️/g, "");
    if (t.length && t.length <= 2 && (ICONS[t] || ICON_ALIASES[t])) {
      const html = svgIcon(t);
      if (html) el.innerHTML = html;
    }
  });

  // 2) Emoji nằm lẫn trong chữ (pill, dòng tin cậy, meta tin tuyển dụng)
  const inlineScopes = document.querySelectorAll(".pill, .trust-row span, .job-meta span");
  inlineScopes.forEach((scope) => {
    scope.childNodes.forEach((node) => {
      if (node.nodeType !== 3 || !EMOJI_RE.test(node.nodeValue)) return;
      EMOJI_RE.lastIndex = 0;
      const frag = document.createElement("span");
      frag.innerHTML = node.nodeValue.replace(EMOJI_RE, (m) => {
        const key = m.replace(/️/g, "");
        return svgIcon(key, "ic-inline") || m;
      });
      node.replaceWith(...frag.childNodes);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initNav();
  initHeaderScroll();
  initReveal();
  initCounters();
  initFaq();
  initBackToTop();
  initForms();
  initZaloLinks();
});

/* ---------- mobile navigation ---------- */
function initNav() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav.main-nav");
  if (!toggle || !nav) return;

  const backdrop = document.createElement("div");
  backdrop.className = "nav-backdrop";
  document.body.appendChild(backdrop);

  const ICON_MENU = svgIcon("☰") || "☰";
  const ICON_CLOSE = svgIcon("✕") || "✕";

  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    backdrop.classList.toggle("show", open);
    toggle.innerHTML = open ? ICON_CLOSE : ICON_MENU;
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.innerHTML = ICON_MENU;
  toggle.setAttribute("aria-label", "Mở menu");
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  backdrop.addEventListener("click", () => setOpen(false));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ---------- header shadow + reading bar ---------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  let bar = document.getElementById("reading-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "reading-bar";
    document.body.appendChild(bar);
  }

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);

    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = max > 0 ? Math.min(100, (y / max) * 100) + "%" : "0%";
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("in"));
    return;
  }
  let fired = false;
  const io = new IntersectionObserver(
    (entries) => {
      fired = true;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((e) => io.observe(e));

  // Lưới an toàn: nếu observer không chạy (môi trường lạ, tab nền, lỗi trình duyệt),
  // hiện toàn bộ nội dung thay vì để trang trắng.
  setTimeout(() => {
    if (!fired) els.forEach((e) => e.classList.add("in"));
  }, 2500);
}

/* ---------- animated counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-target]");
  const render = (el, value) => {
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    let out = decimals > 0 ? value.toFixed(decimals).replace(".", ",") : Math.round(value).toString();
    if (el.dataset.sep === "dot") out = out.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    el.textContent = out;
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach((el) => render(el, parseFloat(el.dataset.target)));
    return;
  }

  let fired = false;
  const io = new IntersectionObserver(
    (entries) => {
      fired = true;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const duration = 1100;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          render(el, target * eased);
          if (p < 1) requestAnimationFrame(tick);
          else render(el, target);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => io.observe(el));

  // Lưới an toàn: không để số đếm kẹt ở 0 nếu observer không chạy.
  setTimeout(() => {
    if (!fired) counters.forEach((el) => render(el, parseFloat(el.dataset.target)));
  }, 2500);
}

/* ---------- FAQ accordion ---------- */
function initFaq() {
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
}

/* ---------- back to top ---------- */
function initBackToTop() {
  const btn = document.querySelector(".float-top");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener(
    "scroll",
    () => btn.classList.toggle("show", window.scrollY > 500),
    { passive: true }
  );
}

/* ---------- apply Zalo number to links ---------- */
function initZaloLinks() {
  document.querySelectorAll("[data-zalo-link]").forEach((a) => (a.href = SITE.zaloLink));
  document.querySelectorAll("[data-zalo-tel]").forEach((a) => (a.href = "tel:" + SITE.zalo));
  document.querySelectorAll("[data-zalo-text]").forEach((el) => (el.textContent = SITE.zalo));
}

/* ---------- forms → gửi đơn qua Zalo ---------- */
function initForms() {
  document.querySelectorAll("form[data-zalo-form]").forEach((form) => {
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fields = [...form.querySelectorAll("[data-label]")];
      let firstBad = null;
      fields.forEach((f) => {
        const bad = f.hasAttribute("required") && !f.value.trim();
        f.classList.toggle("field-error", bad);
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) {
        firstBad.focus();
        showToast("Vui lòng điền đủ các ô có dấu *");
        return;
      }

      const title = form.dataset.zaloForm || "LIÊN HỆ";
      const lines = [`【 ${title} 】`];
      fields.forEach((f) => {
        const v = f.value.trim();
        if (v) lines.push(`${f.dataset.label}: ${v}`);
      });
      lines.push("— Gửi từ website Cường Đa Nghiệm —");
      const message = lines.join("\n");

      copyText(message);
      openOrderModal(message);
      form.reset();
      fields.forEach((f) => f.classList.remove("field-error"));
    });
  });
}

/* ---------- order modal ---------- */
function openOrderModal(message) {
  let modal = document.getElementById("zalo-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "zalo-modal";
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true">
        <div class="tick">✓</div>
        <h3>Đã ghi nhận thông tin!</h3>
        <p>Nội dung dưới đây <strong>đã được sao chép sẵn</strong>. Bấm “Mở Zalo”, dán vào khung chat và gửi — Cường Đa Nghiệm sẽ phản hồi trong ngày.</p>
        <div class="order-preview" id="zalo-modal-text"></div>
        <div class="modal-actions">
          <a class="btn btn-primary" id="zalo-modal-open" target="_blank" rel="noopener">Mở Zalo →</a>
          <a class="btn btn-outline" id="zalo-modal-call">Gọi điện</a>
        </div>
        <button class="btn btn-outline btn-block" style="margin-top:10px" id="zalo-modal-close">Đóng</button>
      </div>`;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeOrderModal();
    });
    modal.querySelector("#zalo-modal-close").addEventListener("click", closeOrderModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeOrderModal();
    });
  }

  modal.querySelector("#zalo-modal-text").textContent = message;
  modal.querySelector("#zalo-modal-open").href = SITE.zaloLink;
  modal.querySelector("#zalo-modal-call").href = "tel:" + SITE.zalo;
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  const modal = document.getElementById("zalo-modal");
  if (modal) modal.classList.remove("show");
  document.body.style.overflow = "";
}

/* ---------- helpers ---------- */
function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const t = document.createElement("textarea");
  t.value = text;
  t.style.position = "fixed";
  t.style.opacity = "0";
  document.body.appendChild(t);
  t.select();
  try {
    document.execCommand("copy");
  } catch (e) {
    /* ignore */
  }
  document.body.removeChild(t);
}

function showToast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}
