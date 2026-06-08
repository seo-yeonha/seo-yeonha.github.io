const ROOT_PREFIX = document.body.dataset.root || ".";

const refs = {
  coverImage: document.getElementById("coverImage"),
  avatarImage: document.getElementById("avatarImage"),
  avatarFallback: document.getElementById("avatarFallback"),
  profileName: document.getElementById("profileName"),
  profileHandle: document.getElementById("profileHandle"),
  profileBio: document.getElementById("profileBio"),
  linksList: document.getElementById("linksList"),
  profileNote: document.getElementById("profileNote"),
};

function safeText(value, fallback = "") {
  const text = String(value || "").trim();
  return text || fallback;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function hexToRgb(hex) {
  const normalized = String(hex || "#2793ff").replace("#", "");
  const short = normalized.length === 3
    ? normalized.split("").map((char) => char + char).join("")
    : normalized;
  const numeric = Number.parseInt(short, 16);

  return {
    r: (numeric >> 16) & 255,
    g: (numeric >> 8) & 255,
    b: numeric & 255,
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function resolveAssetUrl(path) {
  const value = String(path || "").trim();

  if (!value) {
    return "";
  }

  if (/^(https?:|data:|blob:)/i.test(value)) {
    return value;
  }

  return new URL(`${ROOT_PREFIX}/${value.replace(/^\/+/, "")}`, window.location.href).toString();
}

function applyTheme(theme = {}) {
  const accent = theme.accent || "#2793ff";
  const pageColor = theme.pageColor || "#eef4ff";
  const pageColorDeep = theme.pageColorDeep || rgba(accent, 0.18);
  const root = document.documentElement;

  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-soft", rgba(accent, 0.16));
  root.style.setProperty("--accent-shadow", rgba(accent, 0.3));
  root.style.setProperty("--page-color", pageColor);
  root.style.setProperty("--page-color-deep", pageColorDeep);
  root.style.setProperty("--lavender-glow", theme.lavenderGlow || "#F2E9FF");
  root.style.setProperty("--peach-glow", theme.peachGlow || "#FFE8D6");
}

function applySeo(seo = {}, profile = {}) {
  const title = safeText(seo.title, safeText(profile.name, "Creator Landing"));
  const description = safeText(seo.description, safeText(profile.bio, ""));
  const faviconUrl = resolveAssetUrl(seo.faviconUrl || "favicon.ico");

  document.title = title;

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.setAttribute("content", description);
  }

  const icon = document.querySelector('link[rel="icon"]');
  if (icon && faviconUrl) {
    icon.href = faviconUrl;
  }
}

function renderProfile(profile = {}) {
  const name = safeText(profile.name, "Creator");
  const bio = safeText(profile.bio, "");
  const avatarUrl = resolveAssetUrl(profile.avatarUrl);
  const coverUrl = resolveAssetUrl(profile.coverUrl);

  refs.profileName.textContent = name;
  refs.profileHandle.textContent = safeText(profile.handle, "");
  refs.profileBio.textContent = bio;
  refs.profileNote.textContent = safeText(profile.note, "");
  refs.avatarFallback.textContent = name.slice(0, 1).toUpperCase();

  if (avatarUrl) {
    refs.avatarImage.src = avatarUrl;
    refs.avatarImage.style.display = "block";
    refs.avatarFallback.style.display = "none";
  } else {
    refs.avatarImage.removeAttribute("src");
    refs.avatarImage.style.display = "none";
    refs.avatarFallback.style.display = "grid";
  }

  if (coverUrl) {
    refs.coverImage.style.backgroundImage = `linear-gradient(180deg, rgba(255,255,255,0.05), rgba(20,29,47,0.2)), url("${coverUrl}")`;
  } else {
    refs.coverImage.style.removeProperty("background-image");
  }
}

function renderLinkIconMarkup(link) {
  if (link.iconImage) {
    return `<img src="${escapeHtml(resolveAssetUrl(link.iconImage))}" alt="" loading="lazy" />`;
  }

  return `<span>${escapeHtml(link.emoji || "+")}</span>`;
}

function renderLinks(links = []) {
  refs.linksList.innerHTML = links.map((link) => {
    const url = String(link.url || "").trim();
    const disabledClass = url ? "" : " link-card--disabled";
    const featuredClass = ["telegram-link", "content-link"].includes(link.id)
      ? " link-card--featured"
      : "";
    const tag = url ? "a" : "div";
    const attributes = url
      ? ` href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"`
      : ' aria-disabled="true"';

    return `
    <${tag} class="link-card${featuredClass}${disabledClass}"${attributes}>
      <div class="link-icon">${renderLinkIconMarkup(link)}</div>
      <div class="link-copy">
        <h2 class="editable link-title">${escapeHtml(link.title)}</h2>
        <p class="editable link-subtitle">${escapeHtml(link.subtitle)}</p>
      </div>
      <div class="link-side">
        ${link.badge ? `<span class="link-badge">${escapeHtml(link.badge)}</span>` : ""}
        <span class="link-meta" aria-hidden="true">&#8599;</span>
      </div>
    </${tag}>
  `;
  }).join("");
}

async function loadContent() {
  const response = await fetch(`${ROOT_PREFIX}/data/content.json`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Unable to load content (${response.status}).`);
  }

  return response.json();
}

async function bootstrap() {
  try {
    const data = await loadContent();
    applyTheme(data.theme);
    applySeo(data.seo, data.profile);
    renderProfile(data.profile);
    renderLinks(data.links);
  } catch (error) {
    refs.profileName.textContent = "Yeonha";
    refs.profileBio.textContent = "Official links are temporarily unavailable.";
    console.error(error);
  }
}

void bootstrap();
