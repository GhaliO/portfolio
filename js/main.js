/* Page behavior: theme, mobile menu, project cards, case-study pop-up, scroll effects.
   Project content is in js/projects.js; you should rarely need to edit this file. */
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const root = document.documentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Small DOM helpers ---------- */

  // el("a", { class: "btn", href: "#" }, "Text", otherElement)
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (value !== null && value !== undefined && value !== false) {
        node.setAttribute(name, value === true ? "" : value);
      }
    }
    node.append(...children.filter((child) => child !== null && child !== undefined));
    return node;
  }

  function icon(name) {
    const holder = document.createElement("template");
    holder.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
    return holder.content.firstChild;
  }

  function externalLink({ label, href }, className) {
    return el(
      "a",
      { class: className, href, target: "_blank", rel: "noopener", "aria-label": `${label} (opens in a new tab)` },
      label,
      icon("external")
    );
  }

  const tagList = (tools) => el("ul", { class: "tags", "aria-label": "Tools" }, ...tools.map((t) => el("li", {}, t)));

  /* ---------- Theme ---------- */

  const themeToggle = $("#theme-toggle");
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try { return localStorage.getItem("theme"); } catch { return null; }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim();
  }

  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch { /* storage blocked: applies to this visit only */ }
  });

  // Follow the system setting until the visitor picks a theme.
  systemDark.addEventListener("change", (event) => {
    if (!savedTheme()) applyTheme(event.matches ? "dark" : "light");
  });

  /* ---------- Mobile menu ---------- */

  const nav = $("#site-nav");
  const navToggle = $("#nav-toggle");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  const menuIsOpen = () => navToggle.getAttribute("aria-expanded") === "true";

  navToggle.addEventListener("click", () => {
    setMenu(!menuIsOpen());
    // The links come before this button in the page, so take keyboard users to them.
    if (menuIsOpen()) $("a", nav).focus();
  });
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (event) => {
    if (menuIsOpen() && !event.target.closest(".site-header")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuIsOpen()) {
      setMenu(false);
      navToggle.focus();
    }
  });

  /* ---------- Project cards ---------- */

  const HASH_PREFIX = "#project-";
  const findProject = (hash) =>
    hash.startsWith(HASH_PREFIX) ? PROJECTS.find((p) => p.id === hash.slice(HASH_PREFIX.length)) : undefined;

  function cardMedia(project) {
    if (project.thumb) {
      return el(
        "div",
        { class: "card-media" },
        el("img", { src: project.thumb.src, alt: project.thumb.alt, width: 720, height: 450, loading: "lazy", decoding: "async" })
      );
    }
    const media = el("div", { class: "card-media card-art", "aria-hidden": "true" });
    media.innerHTML = `<svg viewBox="0 0 400 236" focusable="false">${ILLUSTRATIONS[project.art] || ILLUSTRATIONS.line}</svg><span class="art-tag">illustration</span>`;
    return media;
  }

  function projectCard(project) {
    // Only the title is a real button; CSS stretches it over the whole card, so
    // the card is clickable while the links inside it still work on their own.
    const open = el("button", { class: "card-open", type: "button", "aria-haspopup": "dialog" }, project.title);
    open.addEventListener("click", () => openCase(project, open));

    const cardLinks = (project.links || []).filter((link) => link.card);

    return el(
      "article",
      { class: "card reveal", id: `project-${project.id}` },
      cardMedia(project),
      el(
        "div",
        { class: "card-body" },
        el("p", { class: "tag-label" }, project.context),
        el(project.featured ? "h3" : "h4", { class: "card-title" }, open),
        el("p", { class: "card-summary" }, project.summary),
        project.result ? el("p", { class: "card-result" }, el("span", {}, "Result"), project.result) : null,
        tagList(project.tools),
        el(
          "div",
          { class: "card-links" },
          el("span", { class: "card-cta", "aria-hidden": "true" }, "Case study", icon("arrow")),
          ...cardLinks.map((link) => externalLink(link, "card-link"))
        )
      )
    );
  }

  $("#featured-projects").append(...PROJECTS.filter((p) => p.featured).map(projectCard));
  $("#other-projects").append(...PROJECTS.filter((p) => !p.featured).map(projectCard));

  applyTheme(root.dataset.theme || "light"); // after the cards exist, so styles are only worked out once

  /* ---------- Case-study pop-up ---------- */

  const dialog = $("#case-study");
  const caseBody = $("#case-body");
  let returnFocusTo = null;
  let closing = false; // true while the browser is going back to close the pop-up

  function caseMedia(project) {
    const items = [];
    if (project.video) {
      items.push(
        el("iframe", {
          class: "case-video",
          src: `https://www.youtube-nocookie.com/embed/${project.video}`,
          title: `${project.title} demo video`,
          allow: "encrypted-media; picture-in-picture; fullscreen",
          referrerpolicy: "strict-origin-when-cross-origin",
          loading: "lazy",
        })
      );
    }
    for (const shot of project.screenshots || []) {
      items.push(
        el(
          "figure",
          {},
          el(
            "a",
            { href: shot.src, target: "_blank", rel: "noopener" },
            el("img", { src: shot.src, alt: `${shot.alt} (opens full size)`, width: shot.width, height: shot.height, loading: "lazy", decoding: "async" })
          ),
          el("figcaption", {}, `${shot.caption ? shot.caption + ". " : ""}Select the image to see it full size.`)
        )
      );
    }
    if (!items.length && project.pending) {
      items.push(el("p", { class: "case-pending" }, project.pending));
    }
    return items.length ? el("div", { class: "case-media" }, ...items) : null;
  }

  function renderCase(project) {
    const block = (title, ...content) => el("section", { class: "case-block" }, el("h3", {}, title), el("div", {}, ...content));

    $("#case-context").textContent = project.context;
    caseBody.replaceChildren(
      el("h2", { id: "case-title" }, project.title),
      el("p", { class: "case-summary" }, project.summary),
      ...[
        block("Problem", el("p", {}, project.problem)),
        block("What I built", el("ul", {}, ...project.built.map((item) => el("li", {}, item)))),
        project.teamBuilt
          ? block("What the team built", el("ul", {}, ...project.teamBuilt.map((item) => el("li", {}, item))))
          : null,
        block("Result", el("p", {}, project.outcome)),
        block("Tools", tagList(project.tools)),
        project.links && project.links.length
          ? block("Links", el("div", { class: "case-links" }, ...project.links.map((link) => externalLink(link, "btn btn-small"))))
          : null,
        caseMedia(project),
        project.note && project.screenshots.length ? el("p", { class: "case-note" }, project.note) : null,
      ].filter(Boolean)
    );
  }

  function showCase(project) {
    renderCase(project);
    if (!dialog.open) dialog.showModal();
    caseBody.scrollTop = 0;
  }

  // Opening a case study adds a history entry, so the browser's back button
  // (and the back gesture on phones) closes it, and each one has its own link.
  function openCase(project, trigger) {
    if (closing) return; // the previous pop-up is still on its way out
    returnFocusTo = trigger;
    history.pushState({ caseStudy: true }, "", HASH_PREFIX + project.id);
    showCase(project);
  }

  function requestClose() {
    if (closing) return;
    if (history.state && history.state.caseStudy) {
      closing = true;
      history.back(); // popstate closes the pop-up
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      dialog.close();
    }
  }

  function syncWithUrl() {
    closing = false;
    const project = findProject(location.hash);
    if (project) {
      returnFocusTo = $(".card-open", document.getElementById(`project-${project.id}`));
      showCase(project);
    } else if (dialog.open) {
      dialog.close();
    }
  }

  $("#case-close").addEventListener("click", requestClose);
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); requestClose(); }); // Esc key
  // Close on a backdrop click, but not when a text selection ends there or on the
  // second half of a double-click on a card.
  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", (event) => { pressedBackdrop = event.target === dialog; });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && pressedBackdrop && event.detail < 2) requestClose();
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return; // another case study was opened before this event arrived
    caseBody.replaceChildren(); // also stops the video
    if (findProject(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    if (returnFocusTo) returnFocusTo.focus({ preventScroll: true });
    returnFocusTo = null;
  });

  window.addEventListener("popstate", syncWithUrl);

  // The cards did not exist when the browser first looked for the #hash, so scroll again.
  if (location.hash.length > 1) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    syncWithUrl();
  }

  /* ---------- Scroll effects ---------- */

  // Fade in content that starts below the fold. Anything already on screen is left
  // alone, so nothing flickers and nothing stays hidden if this script fails.
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const revealer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) {
            target.classList.add("will-reveal");
          } else {
            target.classList.add("is-visible");
            revealer.unobserve(target);
          }
        }
      },
      // The huge top margin counts everything above the screen as seen, so jumping
      // down the page (nav links, the End key) never leaves blank gaps behind.
      { rootMargin: "100000px 0px -8% 0px" }
    );
    // Every item gets one callback straight away, which hides it only if it is off screen.
    for (const item of document.querySelectorAll(".reveal")) revealer.observe(item);
  }
})();
