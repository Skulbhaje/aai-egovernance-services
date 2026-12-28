"use strict";

// The service data and translations are loaded from data.js before this script.
const byId = (id) => document.getElementById(id);
const mobileMenu = document.querySelector(".menu-toggle");
const enquiryForm = byId("enquiry-form");
const feedbackForm = byId("feedback-form");

let lang = "mr";
let filter = "all";
let currentService = null;
let slideIndex = 0;
let slidePaused = matchMedia("(prefers-reduced-motion: reduce)").matches;
let slideHover = false;

try {
  if (localStorage.getItem(SITE_CONFIG.languageStorageKey) === "en") lang = "en";
} catch {
  // The site remains usable when browser storage is disabled.
}

const languageIndex = () => (lang === "mr" ? 0 : 1);
const translate = (pair) => pair[languageIndex()];
const t = (key) => dictionary[key]?.[languageIndex()] ?? key;
const getService = (id) => services.find((service) => service.id === id);

// Use textContent for dynamic text rather than injecting visitor input as HTML.
function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = lang === "mr"
    ? "AAISAHEB e-Governance Services | आळंदी, पुणे"
    : "AAISAHEB e-Governance Services | Alandi, Pune";

  try { localStorage.setItem(SITE_CONFIG.languageStorageKey, lang); } catch {}

  document.querySelectorAll("[data-t]").forEach((node) => {
    node.textContent = t(node.dataset.t);
  });
  document.querySelectorAll("[data-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.placeholder);
  });
  byId("mr").setAttribute("aria-pressed", String(lang === "mr"));
  byId("en").setAttribute("aria-pressed", String(lang === "en"));

  renderCarousel();
  renderFilters();
  renderServices();
  renderOptions();
  renderDocuments();
  renderFaq();
  if (byId("service-dialog").open && currentService) renderDialog(currentService);
  byId("form-alert").hidden = true;
  byId("name").setCustomValidity("");
  byId("phone").setCustomValidity("");
}

// Featured service slideshow. Auto-rotation pauses on hover, keyboard focus,
// when the tab is hidden, and for visitors who prefer reduced motion.
function renderCarousel() {
  const service = getService(primeIds[slideIndex]);
  const host = byId("prime-slide");
  const marker = element("div", "prime-icon", service.icon);
  marker.setAttribute("aria-hidden", "true");

  const actions = element("div", "prime-actions");
  const enquire = element("button", "btn primary", t("enquireNow"));
  const detail = element("button", "btn outline", t("details"));
  enquire.type = detail.type = "button";
  enquire.addEventListener("click", () => selectEnquiry(service.id));
  detail.addEventListener("click", () => openService(service));
  actions.append(enquire, detail);

  host.replaceChildren(
    marker,
    element("h3", "prime-title", translate(service.name)),
    element("p", "prime-desc", translate(service.desc)),
    actions
  );

  const dots = byId("slide-dots");
  dots.replaceChildren();
  primeIds.forEach((id, index) => {
    const dot = element("button", "slide-dot");
    dot.type = "button";
    dot.setAttribute("aria-label", translate(getService(id).name));
    dot.setAttribute("aria-current", String(index === slideIndex));
    dot.addEventListener("click", () => {
      slideIndex = index;
      renderCarousel();
      byId("slide-dots").children[index].focus();
    });
    dots.append(dot);
  });

  byId("slide-prev").setAttribute("aria-label", t("slidePrev"));
  byId("slide-next").setAttribute("aria-label", t("slideNext"));
  byId("slide-pause").setAttribute("aria-label", t(slidePaused ? "slidePlay" : "slidePause"));
  byId("slide-pause").textContent = slidePaused ? "▶" : "Ⅱ";
  byId("prime-carousel").setAttribute("aria-label", t("popular"));
}

function moveSlide(step) {
  slideIndex = (slideIndex + step + primeIds.length) % primeIds.length;
  renderCarousel();
}

byId("slide-prev").addEventListener("click", () => moveSlide(-1));
byId("slide-next").addEventListener("click", () => moveSlide(1));
byId("slide-pause").addEventListener("click", () => {
  slidePaused = !slidePaused;
  renderCarousel();
});
byId("prime-carousel").addEventListener("mouseenter", () => { slideHover = true; });
byId("prime-carousel").addEventListener("mouseleave", () => { slideHover = false; });

setInterval(() => {
  if (
    !slidePaused && !slideHover && !document.hidden &&
    !byId("prime-carousel").contains(document.activeElement) &&
    !byId("service-dialog").open
  ) moveSlide(1);
}, SITE_CONFIG.slideIntervalMs);

// Service directory and filtering.
const filters = [
  ["all", "filterAll"],
  ["personal", "filterPersonal"],
  ["business", "filterBusiness"],
  ["rental", "filterRental"],
  ["finance", "filterFinance"]
];

function serviceIcon(service) {
  const icon = element("span", "service-icon", service.icon);
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function renderFilters() {
  const host = byId("filters");
  host.replaceChildren();
  filters.forEach(([id, key]) => {
    const button = element("button", "filter", t(key));
    button.type = "button";
    button.setAttribute("aria-pressed", String(id === filter));
    button.addEventListener("click", () => {
      filter = id;
      renderFilters();
      renderServices();
    });
    host.append(button);
  });
}

function renderServices() {
  const query = byId("service-search").value.trim().toLocaleLowerCase();
  const matched = services.filter((service) => {
    const correctCategory = filter === "all" || service.cat === filter;
    const searchText = [...service.name, ...service.desc, service.keywords].join(" ").toLocaleLowerCase();
    return correctCategory && (!query || searchText.includes(query));
  });

  const host = byId("service-grid");
  host.replaceChildren();
  byId("service-count").textContent = lang === "mr"
    ? matched.length + " सेवा उपलब्ध"
    : matched.length + (matched.length === 1 ? " service available" : " services available");
  byId("empty-state").hidden = matched.length !== 0;

  matched.forEach((service) => {
    const title = translate(service.name);
    const card = element("article", "service-card" + (primeIds.includes(service.id) ? " prime-card" : ""));
    const actions = element("div", "card-actions");
    const detail = element("button", "", t("details"));
    const enquire = element("button", "card-enquire", t("enquireSmall"));
    detail.type = enquire.type = "button";
    detail.setAttribute("aria-label", t("details") + ": " + title);
    enquire.setAttribute("aria-label", t("enquireSmall") + ": " + title);
    detail.addEventListener("click", () => openService(service));
    enquire.addEventListener("click", () => selectEnquiry(service.id));
    actions.append(detail, enquire);
    card.append(
      serviceIcon(service),
      element("h3", "", title),
      element("p", "", translate(service.desc)),
      actions
    );
    host.append(card);
  });
}

// Populate the enquiry and document dropdowns from one shared service list.
function makeOption(value, label) {
  const option = element("option", null, label);
  option.value = value;
  return option;
}

function renderOptions() {
  const documentSelect = byId("doc-select");
  const enquirySelect = byId("service-select");
  const selectedDocument = documentSelect.value || "pan";
  const selectedEnquiry = enquirySelect.value;

  documentSelect.replaceChildren();
  enquirySelect.replaceChildren(makeOption("", t("choose")));
  services.forEach((service) => {
    documentSelect.append(makeOption(service.id, translate(service.name)));
    enquirySelect.append(makeOption(service.id, translate(service.name)));
  });
  enquirySelect.append(makeOption("other", t("other")));
  documentSelect.value = selectedDocument;
  enquirySelect.value = selectedEnquiry;
}

function documentList(service) {
  const list = element("ul");
  service.docs.forEach((document) => list.append(element("li", null, translate(document))));
  return list;
}

function renderDocuments() {
  const service = getService(byId("doc-select").value) || services[0];
  byId("doc-results").replaceChildren(
    element("h3", null, translate(service.name)),
    documentList(service)
  );
}

function renderDialog(service) {
  byId("dialog-content").replaceChildren(
    serviceIcon(service),
    element("h2", null, translate(service.name)),
    element("p", null, translate(service.desc)),
    element("h3", null, t("preliminary")),
    documentList(service),
    element("p", "small-note", t("docNote"))
  );
}

function openService(service) {
  currentService = service;
  renderDialog(service);
  byId("service-dialog").showModal();
}

function selectEnquiry(id) {
  byId("service-select").value = id;
  byId("form-alert").hidden = true;
  byId("enquiry").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
  byId("name").focus({ preventScroll: true });
}

function renderFaq() {
  const host = byId("faq-list");
  host.replaceChildren();
  faq.forEach(([question, answer]) => {
    const details = element("details");
    details.append(
      element("summary", null, translate(question)),
      element("p", null, translate(answer))
    );
    host.append(details);
  });
}

// Shared WhatsApp helper. It prepares a click-to-chat message; the visitor
// must still press Send in WhatsApp. No server stores or transmits form data.
function sendViaWhatsApp(lines) {
  const url = "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" +
    encodeURIComponent(lines.join("\n"));
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
}

function normalizePhone(raw) {
  return raw
    .replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x966))
    .replace(/[\s()-]/g, "")
    .replace(/^\+91(?=\d{10}$)/, "")
    .replace(/^91(?=\d{10}$)/, "")
    .replace(/^0(?=\d{10}$)/, "");
}

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = byId("name").value.trim();
  const phone = normalizePhone(byId("phone").value);
  const service = getService(byId("service-select").value);
  const message = byId("message").value.trim();

  if (!name) {
    byId("name").setCustomValidity(t("invalidName"));
    byId("name").reportValidity();
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    byId("phone").setCustomValidity(t("invalidPhone"));
    byId("phone").reportValidity();
    return;
  }
  if (!enquiryForm.reportValidity()) return;

  const serviceName = service ? translate(service.name) : t("other");
  const lines = lang === "mr"
    ? ["नमस्कार AAISAHEB e-Governance Services,",
      "मला खालील सेवेबाबत चौकशी करायची आहे.", "",
      "नाव: " + name, "मोबाईल: +91 " + phone,
      "सेवा: " + serviceName, "संदेश: " + (message || "—")]
    : ["Hello AAISAHEB e-Governance Services,",
      "I would like to enquire about a service.", "",
      "Name: " + name, "Mobile: +91 " + phone,
      "Service: " + serviceName, "Message: " + (message || "—")];

  byId("form-alert").hidden = false;
  byId("form-alert").textContent = t("formReady");
  sendViaWhatsApp(lines);
});

["name", "phone"].forEach((id) => {
  byId(id).addEventListener("input", () => byId(id).setCustomValidity(""));
});

// Feedback uses the same WhatsApp helper. The Google review link remains
// available to every visitor regardless of their rating.
function updateStars() {
  const value = Number(feedbackForm.querySelector('input[name="rating"]:checked')?.value || 0);
  feedbackForm.querySelectorAll(".stars label").forEach((label, index) => {
    label.classList.toggle("rated", index < value);
  });
  byId("rating-label").textContent = value ? value + " / 5" : "";
}

feedbackForm.querySelectorAll('input[name="rating"]').forEach((radio) => {
  radio.addEventListener("change", updateStars);
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!feedbackForm.reportValidity()) return;
  const rating = feedbackForm.querySelector('input[name="rating"]:checked').value;
  const name = byId("feedback-name").value.trim();
  const message = byId("feedback-message").value.trim();
  const lines = lang === "mr"
    ? ["AAISAHEB e-Governance Services — अभिप्राय",
      "रेटिंग: " + rating + "/5", "नाव: " + (name || "—"),
      "अभिप्राय: " + (message || "—")]
    : ["AAISAHEB e-Governance Services — Feedback",
      "Rating: " + rating + "/5", "Name: " + (name || "—"),
      "Feedback: " + (message || "—")];
  sendViaWhatsApp(lines);
});

// Page controls and accessible dialog behaviour.
byId("mr").addEventListener("click", () => setLanguage("mr"));
byId("en").addEventListener("click", () => setLanguage("en"));
byId("service-search").addEventListener("input", renderServices);
byId("doc-select").addEventListener("change", renderDocuments);
byId("doc-enquire").addEventListener("click", () => selectEnquiry(byId("doc-select").value));
byId("dialog-enquire").addEventListener("click", () => {
  byId("service-dialog").close();
  if (currentService) selectEnquiry(currentService.id);
});
byId("privacy-link").addEventListener("click", () => byId("privacy-dialog").showModal());
document.querySelectorAll(".dialog-close,.dialog-dismiss").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

mobileMenu.addEventListener("click", () => {
  const isOpen = mobileMenu.getAttribute("aria-expanded") === "true";
  mobileMenu.setAttribute("aria-expanded", String(!isOpen));
  byId("nav-list").classList.toggle("open", !isOpen);
});
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-list a").forEach((item) => item.classList.toggle("active", link === item));
    byId("nav-list").classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  });
});

// Initialize contact links and the default language.
document.querySelectorAll("[data-email]").forEach((link) => {
  link.textContent = SITE_CONFIG.email;
  link.href = "mailto:" + SITE_CONFIG.email;
});
byId("year").textContent = new Date().getFullYear();
setLanguage(lang);
