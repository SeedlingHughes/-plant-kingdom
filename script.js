const app = document.querySelector("#app");
const rootElement = document.documentElement;
const themeButton = document.querySelector("#themeButton");
const yearElement = document.querySelector("#year");
const footerNameElement = document.querySelector("#footerName");
const footerNoteElement = document.querySelector("#footerNote");
const navLinks = Array.from(document.querySelectorAll("[data-nav]"));

const content = window.SITE_CONTENT;
const profile = content.profile;
const rootSection = content.root;
const branchSection = content.branches;

const nodeMap = new Map();

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderImage(src, alt, className = "", eager = false) {
  if (!src) {
    return `<div class="image-fallback ${className}" aria-label="暂无图片">NO IMAGE</div>`;
  }

  return `
    <img
      class="${className}"
      src="${escapeHtml(src)}"
      alt="${escapeHtml(alt || "网站图片")}"
      loading="${eager ? "eager" : "lazy"}"
      decoding="async"
      onerror="this.classList.add('image-error'); this.alt='图片没有加载出来，请检查 content.js 里的图片路径';"
    >
  `;
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function arrowIcon() {
  return `
    <span class="pixel-arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges">
        <path d="M2 7h8V4h2v2h2v2h2v2h-2v2h-2v2H8v-3H2z" fill="currentColor"/>
      </svg>
    </span>
  `;
}

function pixelFolderSmall() {
  return `
    <span class="pixel-folder-icon" aria-hidden="true">
      <i></i>
    </span>
  `;
}

function pixelGlyph(type) {
  const glyphs = {
    folder: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="9" width="10" height="5" fill="#f0d775"/>
        <rect x="9" y="5" width="10" height="5" fill="#f0d775"/>
        <rect x="3" y="12" width="26" height="15" fill="#f7e69a"/>
        <rect x="7" y="18" width="18" height="4" fill="#d9bf64"/>
      </svg>`,
    camera: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="9" y="5" width="10" height="5" fill="#4d8a61"/>
        <rect x="3" y="9" width="26" height="18" fill="#5b9a6a"/>
        <rect x="8" y="12" width="16" height="12" fill="#fff8de"/>
        <rect x="12" y="14" width="8" height="8" fill="#f2aebc"/>
        <rect x="23" y="11" width="4" height="4" fill="#f7e69a"/>
      </svg>`,
    heart: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="5" y="7" width="8" height="5" fill="#e9869c"/>
        <rect x="19" y="7" width="8" height="5" fill="#e9869c"/>
        <rect x="3" y="12" width="26" height="7" fill="#f39bb0"/>
        <rect x="7" y="19" width="18" height="5" fill="#f39bb0"/>
        <rect x="11" y="24" width="10" height="4" fill="#e9869c"/>
        <rect x="15" y="26" width="2" height="3" fill="#c96f84"/>
      </svg>`,
    land: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="22" y="5" width="5" height="5" fill="#f0d775"/>
        <rect x="4" y="20" width="10" height="8" fill="#77b17d"/>
        <rect x="9" y="15" width="8" height="13" fill="#77b17d"/>
        <rect x="17" y="18" width="11" height="10" fill="#4f8a61"/>
        <rect x="13" y="25" width="8" height="3" fill="#f7e69a"/>
      </svg>`,
    art: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="12" y="4" width="8" height="24" fill="#4d8a61"/>
        <rect x="5" y="11" width="22" height="10" fill="#f7e69a"/>
        <rect x="8" y="8" width="4" height="16" fill="#f2aebc"/>
        <rect x="20" y="8" width="4" height="16" fill="#b9dfb1"/>
      </svg>`,
    film: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" fill="#3d7454"/>
        <rect x="7" y="9" width="18" height="12" fill="#b9dfb1"/>
        <rect x="18" y="11" width="5" height="5" fill="#f7e69a"/>
        <rect x="7" y="23" width="4" height="2" fill="#f5c5d0"/>
        <rect x="14" y="23" width="4" height="2" fill="#f5c5d0"/>
        <rect x="21" y="23" width="4" height="2" fill="#f5c5d0"/>
      </svg>`,
    novel: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="6" width="10" height="20" fill="#fff8de"/>
        <rect x="18" y="6" width="10" height="20" fill="#fff8de"/>
        <rect x="15" y="7" width="2" height="19" fill="#b99e66"/>
        <rect x="7" y="11" width="5" height="2" fill="#9db59a"/>
        <rect x="7" y="16" width="5" height="2" fill="#9db59a"/>
        <rect x="20" y="11" width="5" height="2" fill="#9db59a"/>
        <rect x="20" y="16" width="5" height="2" fill="#9db59a"/>
      </svg>`,
    script: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="6" y="4" width="18" height="24" fill="#fff8de"/>
        <rect x="9" y="9" width="12" height="2" fill="#9db59a"/>
        <rect x="9" y="14" width="12" height="2" fill="#9db59a"/>
        <rect x="9" y="19" width="8" height="2" fill="#9db59a"/>
        <rect x="24" y="5" width="3" height="22" fill="#4d8a61"/>
        <rect x="24" y="3" width="3" height="4" fill="#f2aebc"/>
      </svg>`,
    members: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="7" y="6" width="7" height="7" fill="#f7e69a"/>
        <rect x="5" y="13" width="11" height="10" fill="#4d8a61"/>
        <rect x="18" y="8" width="7" height="7" fill="#f5c5d0"/>
        <rect x="16" y="15" width="11" height="10" fill="#77b17d"/>
        <rect x="10" y="23" width="4" height="4" fill="#3d7454"/>
        <rect x="20" y="25" width="4" height="4" fill="#3d7454"/>
      </svg>`
  };

  return `<span class="pixel-glyph">${glyphs[type] || glyphs.folder}</span>`;
}

function countPhotos(node) {
  const own = Array.isArray(node.entries) ? node.entries.length : 0;
  const children = Array.isArray(node.items)
    ? node.items.reduce((sum, item) => sum + countPhotos(item), 0)
    : 0;
  return own + children;
}

function toneFor(node) {
  const tones = {
    land: "mint",
    art: "yellow",
    film: "sky",
    novel: "sage",
    script: "pink",
    camera: "sky",
    members: "sage",
    folder: "mint",
    heart: "pink"
  };
  return tones[node.pixelType] || "mint";
}

function flattenItems(sectionKey, items, mother = null) {
  items.forEach((node, index) => {
    const record = {
      node,
      sectionKey,
      mother,
      siblings: items,
      index
    };
    nodeMap.set(node.slug, record);
    if (Array.isArray(node.items)) {
      flattenItems(sectionKey, node.items, record);
    }
  });
}

function buildTrail(record) {
  const trail = [];
  let cursor = record.mother;
  while (cursor) {
    trail.unshift(cursor);
    cursor = cursor.mother;
  }
  return trail;
}

function renderBreadcrumb(items) {
  return `
    <nav class="pixel-breadcrumb" aria-label="面包屑导航">
      ${items
        .map((item, index) => {
          const last = index === items.length - 1;
          const current = last
            ? `<span aria-current="page">${escapeHtml(item.label)}</span>`
            : `<a href="${escapeAttr(item.href)}">${escapeHtml(item.label)}</a>`;
          return current + (last ? "" : '<span class="crumb-sep" aria-hidden="true">›</span>');
        })
        .join("")}
    </nav>
  `;
}

function renderFolderPath(path) {
  return `
    <div class="folder-path">
      ${pixelFolderSmall()}
      <code>${escapeHtml(path)}</code>
    </div>
  `;
}

function renderFolderCard(node) {
  const isFolder = node.kind === "folder";
  const description = typeof node.description === "string" ? node.description.trim() : "";

  return `
    <a class="pixel-folder-card tone-${toneFor(node)}" href="#/${escapeAttr(node.slug)}">
      <div class="folder-card-top">
        <span class="folder-card-icon">${pixelGlyph(node.pixelType)}</span>
      </div>
      <div class="folder-card-copy">
        <p class="pixel-kicker">${escapeHtml(node.english || node.id)}</p>
        <h2>${escapeHtml(node.title)}</h2>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      <div class="folder-card-meta">
        ${arrowIcon()}
      </div>
    </a>
  `;
}

function renderPortalCard(sectionKey, section) {
  return `
    <a class="pixel-portal-card portal-${escapeAttr(sectionKey)}" href="#/${escapeAttr(sectionKey)}">
      <div class="portal-card-head">
        <span class="portal-index">${sectionKey === "root" ? "STAGE 01" : "STAGE 02"}</span>
        <span class="portal-badge">${sectionKey === "root" ? "向下扎根" : "向外伸展"}</span>
      </div>
      <div class="portal-card-title">
        <span class="portal-folder-icon">${pixelGlyph(sectionKey === "root" ? "land" : "members")}</span>
        <div>
          <p class="pixel-kicker">${escapeHtml(section.eyebrow)}</p>
          <h3>${escapeHtml(section.title)}</h3>
        </div>
      </div>
      <p class="portal-description">${escapeHtml(section.description)}</p>
      <div class="pixel-folder-tree">
        ${section.items
          .map(
            (item) => `
            <div class="tree-row">
              <span class="tree-branch" aria-hidden="true">├─</span>
              <span class="tree-glyph">${pixelGlyph(item.pixelType)}</span>
              <span class="tree-name">${escapeHtml(item.title)}</span>
            </div>
          `
          )
          .join("")}
      </div>
    </a>
  `;
}

function renderHome() {
  return `
    <section class="pixel-hero container">
      <div class="pixel-hero-copy">
        <p class="pixel-badge"><span class="pixel-heart-mini" aria-hidden="true"></span>${escapeHtml(profile.tag)}</p>
        <h1 class="pixel-hero-title">
          <span class="pixel-title-line">${escapeHtml(profile.title)}</span><br>
          <span class="pixel-title-line">${escapeHtml(profile.titleSecond)}</span><br>
          <em class="pixel-title-line pixel-title-accent">${escapeHtml(profile.titleAccent)}</em>
        </h1>
        <p class="pixel-lead">${escapeHtml(profile.intro)}</p>
        <div class="pixel-actions">
          <a class="pixel-button primary" href="#/root">走进根脉 <span aria-hidden="true">→</span></a>
          <a class="pixel-button ghost" href="#/branches">查看枝叶 <span aria-hidden="true">→</span></a>
        </div>
        <p class="pixel-status"><span class="pixel-leaf-mini" aria-hidden="true"></span>${escapeHtml(profile.hint)}</p>
      </div>

      <div class="pixel-hero-visual">
        <div class="pixel-game-window">
          <div class="pixel-window-bar">
            <span>PLAYER_01</span>
            <span>HP ∞</span>
          </div>
          <div class="pixel-window-screen">
            ${renderImage(profile.portrait, profile.portraitAlt, "pixel-hero-image", true)}
          </div>
          <div class="pixel-window-caption">
            <span>NOW GROWING</span>
            <strong>今天也在可爱发芽</strong>
          </div>
        </div>
        <div class="pixel-side-note">
          <span class="pixel-heart-mini" aria-hidden="true"></span>
          <span>把开心种进口袋。</span>
        </div>
      </div>
    </section>

    <section class="pixel-home-portals container" aria-labelledby="portals-title">
      <div class="pixel-section-heading">
        <div>
          <p class="pixel-kicker">SELECT YOUR PATH</p>
          <h2 id="portals-title">请探索植物王国吧</h2>
        </div>
        <p>向下是根脉，向外是枝叶。页面层级和真实文件夹一一对应，点开文件夹就能继续探索。</p>
      </div>
      <div class="portal-grid">
        ${renderPortalCard("root", rootSection)}
        ${renderPortalCard("branches", branchSection)}
      </div>
    </section>

    <section class="pixel-about container" id="about" aria-labelledby="about-title">
      <div class="pixel-section-heading">
        <div>
          <p class="pixel-kicker">PLAYER PROFILE</p>
          <h2 id="about-title">${escapeHtml(profile.aboutTitle)}</h2>
        </div>
      </div>
      <div class="about-grid">
        <div class="pixel-dialogue-box">
          <span class="dialogue-cursor" aria-hidden="true">▶</span>
          <div>
            ${profile.aboutParagraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
          </div>
        </div>
        <aside class="pixel-stats-card" aria-label="关于禾苗的小档案">
          <p class="stats-title">SAVE DATA</p>
          <dl>
            ${profile.facts
              .map(
                (fact) => `
                <div class="stat-row">
                  <dt>${escapeHtml(fact.label)}</dt>
                  <dd>${escapeHtml(fact.value)}</dd>
                </div>
              `
              )
              .join("")}
          </dl>
        </aside>
      </div>
    </section>

    <section class="pixel-contact-banner container" aria-labelledby="contact-banner-title">
      <div>
        <p class="pixel-kicker">PRIVATE MESSAGE</p>
        <h2 id="contact-banner-title">${escapeHtml(profile.contactTitle)}</h2>
        <p>${escapeHtml(profile.contactText)}</p>
      </div>
      <a class="pixel-button light" href="#/contact">打开方式 <span aria-hidden="true">→</span></a>
    </section>
  `;
}

function renderSectionOverview(sectionKey, section) {
  return `
    <section class="pixel-page-header container">
      ${renderBreadcrumb([
        { label: "首页", href: "#/" },
        { label: section.title }
      ])}
      <div class="pixel-title-row">
        <div class="pixel-icon-box tone-${sectionKey === "root" ? "yellow" : "mint"}">
          ${pixelGlyph(sectionKey === "root" ? "art" : "members")}
        </div>
        <div class="pixel-title-copy">
          <p class="pixel-kicker">${escapeHtml(section.eyebrow)}</p>
          <h1>${escapeHtml(section.title)}<span class="pixel-dot">.</span></h1>
          <p class="page-lead">${escapeHtml(section.description)}</p>
          ${renderFolderPath(section.folder)}
        </div>
      </div>
    </section>

    <section class="pixel-content-section container" aria-label="${escapeAttr(section.title)}下的文件夹">
      <div class="pixel-section-bar">
        <h2>选择文件夹</h2>
      </div>
      <div class="folder-grid">
        ${section.items.map((item) => renderFolderCard(item)).join("")}
      </div>
    </section>

    <section class="container pixel-back-row">
      <a class="pixel-button ghost" href="#/">← 返回首页</a>
    </section>
  `;
}

function renderEmptyFolder(node) {
  return `
    <section class="pixel-content-section container">
      <div class="pixel-empty-state">
        <img src="./assets/images/pixel-empty.svg" alt="等待内容发芽的小苗">
        <p class="pixel-kicker">EMPTY SLOT</p>
        <h2>这个文件夹还在发芽</h2>
        <p>${escapeHtml(node.description)}</p>
        ${renderFolderPath(node.folder)}
      </div>
    </section>
  `;
}

function renderGallery(node) {
  const entries = Array.isArray(node.entries) ? node.entries : [];
  if (!entries.length) {
    return renderEmptyFolder(node);
  }

  const gridClass = entries.length === 1
    ? "gallery-grid single-photo"
    : entries.length === 2
      ? "gallery-grid few-photos"
      : "gallery-grid";

  return `
    <section class="pixel-content-section container" aria-labelledby="gallery-title">
      <div class="pixel-section-bar">
        <h2 id="gallery-title">照片存档</h2>
      </div>
      <div class="${gridClass}">
        ${entries
          .map((entry, index) => {
            const hasTitle = typeof entry.title === "string" && entry.title.trim();
            const hasText = typeof entry.text === "string" && entry.text.trim();
            const hasCopy = Boolean(hasTitle || hasText);
            return `
              <article class="pixel-photo-card">
                <div class="pixel-photo-frame ${entry.fit === "contain" ? "fit-contain" : ""}">
                  ${renderImage(entry.image, entry.imageAlt, "", index === 0)}
                  <span class="photo-index">#${String(index + 1).padStart(2, "0")}</span>
                </div>
                ${hasCopy
                  ? `<div class="pixel-photo-copy">
                      ${hasTitle ? `<h3>${escapeHtml(entry.title)}</h3>` : ""}
                      ${hasText ? `<p>${escapeHtml(entry.text)}</p>` : ""}
                    </div>`
                  : ""}
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderNodePage(record) {
  const { node, sectionKey, mother } = record;
  const section = sectionKey === "root" ? rootSection : branchSection;
  const trail = buildTrail(record);
  const breadcrumbs = [
    { label: "首页", href: "#/" },
    { label: section.title, href: `#/${sectionKey}` },
    ...trail.map((item) => ({ label: item.node.title, href: `#/${item.node.slug}` })),
    { label: node.title }
  ];

  const isFolder = node.kind === "folder";
  const description = typeof node.description === "string" ? node.description.trim() : "";

  return `
    <section class="pixel-page-header container">
      ${renderBreadcrumb(breadcrumbs)}
      <div class="pixel-title-row">
        <div class="pixel-icon-box tone-${toneFor(node)}">
          ${pixelGlyph(node.pixelType)}
        </div>
        <div class="pixel-title-copy">
          <p class="pixel-kicker">${escapeHtml(section.eyebrow)} / ${escapeHtml(node.english || node.id)}</p>
          <h1>${escapeHtml(node.title)}<span class="pixel-dot">.</span></h1>
          ${description ? `<p class="page-lead">${escapeHtml(description)}</p>` : ""}
          ${renderFolderPath(node.folder)}
        </div>
      </div>
    </section>

    ${isFolder
      ? `
        <section class="pixel-content-section container" aria-label="${escapeAttr(node.title)}的子文件夹">
          <div class="pixel-section-bar">
            <h2>子文件夹</h2>
          </div>
          <div class="folder-grid">
            ${node.items.map((child) => renderFolderCard(child)).join("")}
          </div>
        </section>
      `
      : renderGallery(node)}

    <section class="container pixel-back-row">
      <a class="pixel-button ghost" href="${mother ? `#/${escapeAttr(mother.node.slug)}` : `#/${escapeAttr(sectionKey)}`}">
        ${mother ? `← 返回母文件夹：${escapeHtml(mother.node.title)}` : `← 返回${escapeHtml(section.title)}总览`}
      </a>
      <a class="pixel-button primary" href="${mother ? `#/${escapeAttr(sectionKey === "root" ? "root" : "branches")}` : "#/"}">
        ${mother ? `回到${escapeHtml(section.title)}总览` : "回到首页"}
      </a>
    </section>
  `;
}

function renderContact() {
  return `
    <section class="pixel-contact-page container">
      ${renderBreadcrumb([
        { label: "首页", href: "#/" },
        { label: profile.contactLabel }
      ])}
      <div class="pixel-contact-box">
        <div class="pixel-contact-copy">
          <p class="pixel-kicker">CONTACT / 方式</p>
          <h1>${escapeHtml(profile.contactTitle)}<span class="pixel-dot">.</span></h1>
          <p class="page-lead">${escapeHtml(profile.contactText)}</p>
          <a class="pixel-button primary" href="mailto:${escapeAttr(profile.contactEmail)}">
            ${escapeHtml(profile.contactEmail)} <span aria-hidden="true">→</span>
          </a>
          <p class="pixel-contact-hint"><span>♥</span> 每一封信都会认真读完</p>
        </div>
        <div class="pixel-envelope" aria-hidden="true">
          <div class="envelope-flap"></div>
          <div class="envelope-letter">
            <span>TO: 未来的朋友</span>
            <i></i><i></i><i></i>
            <b class="pixel-seal">♥</b>
          </div>
          <div class="envelope-front"></div>
        </div>
      </div>
    </section>
  `;
}

function getRouteKey() {
  const raw = window.location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (!raw || raw === "home") {
    return "home";
  }
  return raw;
}

function setActiveNavigation(navKey) {
  navLinks.forEach((link) => {
    const active = link.dataset.nav === navKey;
    link.classList.toggle("is-active", active);
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function resolveRoute(routeKey) {
  if (routeKey === "home") {
    return {
      title: "禾苗的植物王国",
      render: renderHome,
      nav: "home"
    };
  }

  if (routeKey === "root") {
    return {
      title: "根脉｜禾苗的植物王国",
      render: () => renderSectionOverview("root", rootSection),
      nav: "root"
    };
  }

  if (routeKey === "branches") {
    return {
      title: "枝叶｜禾苗的植物王国",
      render: () => renderSectionOverview("branches", branchSection),
      nav: "branches"
    };
  }

  if (routeKey === "contact") {
    return {
      title: "方式｜禾苗的植物王国",
      render: renderContact,
      nav: "contact"
    };
  }

  const record = nodeMap.get(routeKey);
  if (record) {
    const sectionTitle = record.sectionKey === "root" ? "根脉" : "枝叶";
    return {
      title: `${record.node.title}｜${sectionTitle}｜禾苗的植物王国`,
      render: () => renderNodePage(record),
      nav: record.sectionKey
    };
  }

  return resolveRoute("home");
}

function renderRoute() {
  const route = resolveRoute(getRouteKey());
  app.innerHTML = route.render();
  app.classList.remove("view-enter");
  void app.offsetWidth;
  app.classList.add("view-enter");

  document.title = route.title;
  setActiveNavigation(route.nav);
  window.scrollTo(0, 0);
}

function applyTheme(theme, persist = true) {
  if (theme === "dark") {
    rootElement.dataset.theme = "dark";
    themeButton.setAttribute("aria-label", "切换到浅色模式");
    themeButton.setAttribute("title", "切换到浅色模式");
  } else {
    delete rootElement.dataset.theme;
    themeButton.setAttribute("aria-label", "切换到深色模式");
    themeButton.setAttribute("title", "切换到深色模式");
  }

  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      // 本地文件预览时浏览器可能禁用存储，不影响本次切换。
    }
  }
}

function initializeTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch (error) {
    savedTheme = rootElement.dataset.theme === "dark" ? "dark" : "light";
  }
  applyTheme(savedTheme, false);
}

flattenItems("root", rootSection.items);
flattenItems("branches", branchSection.items);

themeButton.addEventListener("click", () => {
  const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

window.addEventListener("hashchange", renderRoute);

initializeTheme();
yearElement.textContent = new Date().getFullYear();
footerNameElement.textContent = profile.name;
footerNoteElement.textContent = profile.footerNote;

if (!window.location.hash) {
  try {
    window.history.replaceState(null, "", "#/");
  } catch (error) {
    // 直接双击本地 HTML 时，个别浏览器不允许改写地址，不影响显示。
  }
}

renderRoute();
