/**
 * Shared site interactions: mobile navigation, scroll reveal, and FAQ accordion.
 */
(function () {
  "use strict";

  const MENU_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu h-6 w-6" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>';
  const CLOSE_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x h-6 w-6" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

  function initMobileNav() {
    const toggleBtn = document.querySelector("[data-mobile-menu-toggle]");
    const mobileNav = document.querySelector("[data-mobile-menu]");
    if (!toggleBtn || !mobileNav) return;

    function setOpen(open) {
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggleBtn.innerHTML = open ? CLOSE_ICON : MENU_ICON;
      mobileNav.hidden = !open;
    }

    toggleBtn.addEventListener("click", function () {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("in");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initFaqAccordion() {
    const root = document.querySelector("[data-faq-accordion]");
    if (!root) return;

    const items = Array.from(root.querySelectorAll("[data-faq-item]"));

    function setItemState(item, open) {
      const state = open ? "open" : "closed";
      const trigger = item.querySelector("[data-faq-trigger]");
      const heading = item.querySelector("[data-faq-heading]");
      const panel = item.querySelector("[data-faq-panel]");

      item.setAttribute("data-state", state);
      if (heading) heading.setAttribute("data-state", state);
      if (trigger) {
        trigger.setAttribute("data-state", state);
        trigger.setAttribute("aria-expanded", String(open));
      }
      if (panel) {
        panel.setAttribute("data-state", state);
        if (open) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      }
    }

    items.forEach(function (item) {
      const trigger = item.querySelector("[data-faq-trigger]");
      if (!trigger) return;

      trigger.addEventListener("click", function () {
        const currentlyOpen = item.getAttribute("data-state") === "open";
        items.forEach(function (other) {
          setItemState(other, other === item ? !currentlyOpen : false);
        });
      });
    });
  }

  const STAR_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star h-4 w-4 fill-current" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>';

  function initStars() {
    document.querySelectorAll("[data-stars]").forEach(function (el) {
      el.innerHTML = STAR_ICON.repeat(5);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStars();
    initMobileNav();
    initScrollReveal();
    initFaqAccordion();
  });
})();
