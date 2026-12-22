/* 上海君澜律师事务所 · 俞强律师 —— 站点交互 */
(function () {
  "use strict";

  // 移动端导航
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
      }
    });
  }

  // 页头滚动态
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 滚动显现
  var items = document.querySelectorAll(".reveal");
  if (items.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      items.forEach(function (el, i) {
        el.style.transitionDelay = (i % 4) * 70 + "ms";
        io.observe(el);
      });
    } else {
      items.forEach(function (el) {
        el.classList.add("in");
      });
    }
  }

  // 年份
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 咨询表单（静态站点：仅做前端校验 + 生成邮件草稿）
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]') || {}).value || "";
      var phone = (form.querySelector('[name="phone"]') || {}).value || "";
      var topic = (form.querySelector('[name="topic"]') || {}).value || "";
      var msg = (form.querySelector('[name="message"]') || {}).value || "";
      var hint = form.querySelector("[data-form-hint]");
      if (!name.trim() || !phone.trim() || !msg.trim()) {
        if (hint) {
          hint.textContent = "请填写姓名、联系电话与简要案情后再提交。";
          hint.style.color = "#8f1d1f";
        }
        return;
      }
      var subject = "网站咨询预约：" + topic + " - " + name;
      var body =
        "姓名：" + name + "\n联系电话：" + phone + "\n咨询类型：" + topic + "\n\n案情简述：\n" + msg;
      window.location.href =
        "mailto:13918043509@139.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      if (hint) {
        hint.textContent = "已为您打开邮件客户端，请确认发送；也可直接致电 139 1804 3509。";
        hint.style.color = "#2b3038";
      }
    });
  }
})();
