"use strict";

const state = {
  reducedMotion: false,
  lenis: null,
  activeFilter: "All",
  lightboxIndex: 0,
  filteredImages: []
};

const phones = {
  primary: "918825763632",
  sriBalaji: "8825763632",
  saravanan: "8838125001"
};

function assetUrl(folder, file) {
  return `./new_assets/${[folder, file].map((segment) => encodeURIComponent(segment)).join("/")}`;
}

function folderSlug(name) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function displayFolderName(name) {
  return name
    .replace(/\bsir\b/gi, "Sir")
    .replace(/\bsite\b/gi, "Site")
    .replace(/\bpvc\b/gi, "PVC")
    .replace(/\bupvc\b/gi, "UPVC");
}

function cleanAssetLabel(file, folder) {
  const folderLabel = displayFolderName(folder);
  let label = file
    .replace(/\.[^.]+$/, "")
    .replace(/\s*\(\d+\)\s*$/g, "")
    .replace(/(?:[-\s])\d{1,2}-\d{1,2}-\d{4}(?:-\d+)?$/g, "")
    .replace(/[-_\s]+\d+$/g, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (
    !label ||
    /^\d+$/.test(label) ||
    /^(img|fb img|file)\b/i.test(label) ||
    /^[a-f0-9]{12,}$/i.test(label) ||
    label.length > 54
  ) {
    if (/interior/i.test(folderLabel)) return "Interior Design";
    if (/kitchen/i.test(folderLabel)) return "Modular Kitchen";
    if (/wardrobe/i.test(folderLabel)) return "Wardrobe Design";
    if (/pooja/i.test(folderLabel)) return "Pooja Unit";
    if (/pvc|upvc/i.test(folderLabel)) return "PVC & UPVC Work";
    if (/elevation/i.test(folderLabel)) return "Elevation Design";
    return "Project View";
  }

  const acronyms = new Set(["PVC", "UPVC", "MS", "SS", "2D", "3D"]);
  return label
    .split(" ")
    .map((word) => {
      const upper = word.toUpperCase();
      if (acronyms.has(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

document.addEventListener("DOMContentLoaded", () => {
  initReducedMotion();
  registerGsap();
  setCurrentYear();
  initLucideIcons();
  initFolderGallery();
  initLenis();
  initPreloader();
  initNavbar();
  initMobileMenu();
  initSplitText();
  initScrollReveals();
  initSvgLineAnimations();
  initHeroParallax();
  initHeroAboutOverlap();
  initMagneticButtons();
  initInteractiveCards();
  initHoverLiftCards();
  initCursorGraphReveal();
  initLightbox();
  initPackageComparison();
  initEstimator();
  initProcessFlow();
  initHorizontalWhySection();
  initContactForm();
  initBackToTop();
});

function initReducedMotion() {
  state.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function registerGsap() {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.fps(120);
    gsap.defaults({ ease: "power3.out", duration: 0.9 });
  }
}

function setCurrentYear() {
  document.querySelectorAll("[data-year]").forEach((yearNode) => {
    yearNode.textContent = new Date().getFullYear();
  });
}

function initLucideIcons() {
  if (window.lucide?.createIcons) {
    window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  }
}

function initLenis() {
  if (state.reducedMotion || !window.Lenis) return;

  state.lenis = new Lenis({
    smoothWheel: true,
    lerp: 0.08
  });

  if (window.ScrollTrigger) {
    state.lenis.on("scroll", ScrollTrigger.update);
  }

  if (window.gsap) {
    gsap.ticker.add((time) => {
      state.lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      state.lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
}

function initPreloader() {
  const preloader = document.querySelector("[data-preloader]");
  if (!preloader) return;
  let completed = false;

  const finish = () => {
    if (completed) return;
    completed = true;
    preloader.style.display = "none";
    preloader.style.pointerEvents = "none";
    runHeroIntro();
  };

  if (state.reducedMotion || !window.gsap) {
    preloader.style.display = "none";
    finish();
    return;
  }

  const timeline = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: finish
  });

  timeline
    .from(".preloader__logo", { autoAlpha: 0, scale: 0.82, duration: 0.65 })
    .to(".preloader__line", { scaleX: 1, duration: 0.58 }, "-=0.25")
    .from(".preloader__title, .preloader__tagline", { autoAlpha: 0, y: 14, duration: 0.45, stagger: 0.08 }, "-=0.38")
    .to(preloader, { yPercent: -100, duration: 0.78, ease: "power4.inOut", delay: 0.18 });

  window.setTimeout(finish, 3800);
}

function runHeroIntro() {
  if (state.reducedMotion || !window.gsap) return;

  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  timeline
    .from(".site-header", { y: -28, autoAlpha: 0, duration: 0.55 })
    .to(".hero__image", { scale: 1.09, duration: 6, ease: "none" }, 0);
}

function initNavbar() {
  const header = document.querySelector("[data-header]");
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll(".section-anchor"));
  const progress = document.querySelector(".scroll-progress");
  const hero = document.querySelector(".hero");
  const about = document.querySelector("#about");

  const setActiveLink = (id) => {
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  };

  const updateHeader = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const headerHeight = header?.offsetHeight || 82;
    const isHeroTop = hero
      ? (about ? about.getBoundingClientRect().top > headerHeight + 8 : hero.getBoundingClientRect().bottom > headerHeight + 12)
      : false;

    header?.classList.toggle("hero-top", isHeroTop);
    header?.classList.toggle("scrolled", !isHeroTop);
    if (isHeroTop) {
      setActiveLink("home");
    } else if (sections.length) {
      const marker = headerHeight + 120;
      let activeId = sections[0].id;

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          activeId = section.id;
        }
      });

      setActiveLink(activeId);
    }

    if (progress) {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const amount = height > 0 ? (scrollY / height) * 100 : 0;
      progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);

  const currentPage = document.body.dataset.page;
  if (currentPage === "gallery" || currentPage === "packages") {
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href")?.includes(`${currentPage}.html`));
    });
  }

  if (!sections.length || !links.length) return;
}

function initMobileMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-nav-panel]");
  const links = document.querySelectorAll(".nav-link");

  if (!toggle || !panel) return;

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  const openMenu = () => {
    document.body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
  };

  toggle.addEventListener("click", () => {
    document.body.classList.contains("menu-open") ? closeMenu() : openMenu();
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function initSplitText() {
  if (state.reducedMotion || !window.SplitType) return;
  document.querySelectorAll(".split-title").forEach((title) => {
    const originalText = title.textContent.replace(/\s+/g, " ").trim();
    title.setAttribute("aria-label", originalText);
    title.setAttribute("role", "text");
    new SplitType(title, { types: "lines, words, chars" });
  });
}

function initScrollReveals() {
  if (state.reducedMotion || !window.gsap || !window.ScrollTrigger) {
    document.querySelectorAll(".reveal").forEach((node) => {
      node.style.opacity = 1;
      node.style.transform = "none";
    });
    return;
  }

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.from(element, {
      y: 42,
      autoAlpha: 0,
      duration: 0.82,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 84%",
        once: true
      }
    });
  });

  gsap.utils.toArray(".gallery-card, .visual-image, .visual-stack").forEach((element) => {
    if (element.closest("[data-full-gallery-grid]")) return;

    gsap.from(element, {
      clipPath: "inset(0 0 100% 0)",
      y: 22,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 86%",
        once: true
      }
    });
  });
}

function initSvgLineAnimations() {
  const lineElements = document.querySelectorAll(".line-draw path, .line-draw line, .line-draw polyline, .line-draw rect, .line-draw circle");

  lineElements.forEach((element) => {
    if (element.closest(".preloader")) return;
    prepareLineForDraw(element);

    if (state.reducedMotion || !window.gsap || !window.ScrollTrigger) {
      element.style.strokeDashoffset = "0";
      return;
    }

    gsap.to(element, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element.closest("section") || element,
        start: "top 78%",
        once: true
      }
    });
  });
}

function prepareLineForDraw(element) {
  if (typeof element.getTotalLength !== "function") return;
  try {
    const length = element.getTotalLength();
    element.style.strokeDasharray = length;
    element.style.strokeDashoffset = length;
  } catch (error) {
    element.style.strokeDashoffset = "0";
  }
}

function initHeroParallax() {
  const cards = document.querySelectorAll(".hero-card");
  if (state.reducedMotion || !window.gsap || !cards.length) return;

  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 24;
    const y = (event.clientY / window.innerHeight - 0.5) * 18;

    cards.forEach((card, index) => {
      gsap.to(card, {
        x: x * (0.18 + index * 0.05),
        y: y * (0.16 + index * 0.04),
        duration: 0.8,
        ease: "power3.out"
      });
    });
  }, { passive: true });
}

function initHeroAboutOverlap() {
  const hero = document.querySelector(".hero");
  const about = document.querySelector(".about");
  if (state.reducedMotion || !window.gsap || !window.ScrollTrigger || !hero || !about) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 761px)", () => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.7,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1
      }
    });

    timeline
      .fromTo(about, { yPercent: 12 }, { yPercent: 0, ease: "none" }, 0)
      .to(".hero__image", { scale: 1.08, ease: "none" }, 0)
      .to(".hero__copy", { y: -36, autoAlpha: 0.88, ease: "none" }, 0);

    return () => {
      timeline.kill();
      gsap.set([about, ".hero__image", ".hero__copy"], { clearProps: "all" });
    };
  });
}

function initMagneticButtons() {
  if (state.reducedMotion || !window.gsap) return;

  document.querySelectorAll("[data-magnetic]").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
      gsap.to(button, { x, y, duration: 0.28, ease: "power2.out" });
    });

    button.addEventListener("pointerleave", () => {
      gsap.to(button, { x: 0, y: 0, duration: 0.35, ease: "elastic.out(1, 0.45)" });
    });
  });
}

function initInteractiveCards() {
  if (state.reducedMotion) return;

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - py) * 5;
      const rotateY = (px - 0.5) * 5;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initHoverLiftCards() {
  const cards = document.querySelectorAll(".quick-card, .who-we-are__points article");
  const statCards = document.querySelectorAll(".who-we-are__stats article");
  if (!cards.length) return;

  if (state.reducedMotion || !window.gsap) {
    cards.forEach((card) => card.classList.add("hover-lift-fallback"));
    statCards.forEach((card) => card.classList.add("stat-hover-fallback"));
    return;
  }

  cards.forEach((card) => {
    const lift = () => {
      gsap.to(card, {
        y: -10,
        scale: 1.015,
        duration: 0.34,
        ease: "power3.out",
        overwrite: "auto"
      });
    };

    const settle = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.42,
        ease: "elastic.out(1, 0.6)",
        overwrite: "auto"
      });
    };

    card.addEventListener("pointerenter", lift);
    card.addEventListener("focusin", lift);
    card.addEventListener("pointerleave", settle);
    card.addEventListener("focusout", settle);
  });

  statCards.forEach((card) => {
    const number = card.querySelector("strong");
    const label = card.querySelector("span");

    const lift = () => {
      gsap.to(card, {
        y: -12,
        scale: 1.02,
        rotateX: -2,
        duration: 0.38,
        ease: "power3.out",
        overwrite: "auto"
      });

      gsap.to(number, {
        y: -5,
        scale: 1.055,
        duration: 0.38,
        ease: "back.out(1.8)",
        overwrite: "auto"
      });

      gsap.to(label, {
        y: 4,
        duration: 0.32,
        ease: "power2.out",
        overwrite: "auto"
      });
    };

    const settle = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        rotateX: 0,
        duration: 0.46,
        ease: "elastic.out(1, 0.58)",
        overwrite: "auto"
      });

      gsap.to([number, label], {
        y: 0,
        scale: 1,
        duration: 0.34,
        ease: "power3.out",
        overwrite: "auto"
      });
    };

    card.addEventListener("pointerenter", lift);
    card.addEventListener("focusin", lift);
    card.addEventListener("pointerleave", settle);
    card.addEventListener("focusout", settle);
  });
}

function initCursorGraphReveal() {
  const graphElements = document.querySelectorAll("[data-cursor-graph]");
  if (!graphElements.length) return;

  graphElements.forEach((element) => {
    const setCursor = (event) => {
      const rect = element.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      element.style.setProperty("--cursor-x", `${Math.min(100, Math.max(0, x))}%`);
      element.style.setProperty("--cursor-y", `${Math.min(100, Math.max(0, y))}%`);
      element.classList.add("is-cursor-active");
    };

    element.addEventListener("pointerenter", setCursor);
    element.addEventListener("pointermove", setCursor);
    element.addEventListener("pointerleave", () => {
      element.classList.remove("is-cursor-active");
    });
  });
}

function initFolderGallery() {
  const folderGrid = document.querySelector("[data-gallery-folder-grid]");
  const directory = document.querySelector("[data-gallery-directory]");
  const album = document.querySelector("[data-gallery-album]");
  const albumGrid = document.querySelector("[data-album-grid]");
  const albumTitle = document.querySelector("[data-album-title]");
  const albumCount = document.querySelector("[data-album-count]");
  const backButton = document.querySelector("[data-gallery-back]");
  const folders = (window.MAGUDAM_GALLERY_FOLDERS || []).filter((folder) => folder.files?.length);

  if (!folderGrid || !directory || !album || !albumGrid || !folders.length) return;

  const folderBySlug = new Map(folders.map((folder) => [folderSlug(folder.name), folder]));
  const totalImages = folders.reduce((total, folder) => total + folder.files.length, 0);
  const coverPreferences = {
    "Govindharaj Sir Site": "Roofing.jpg",
    "Interiors": "Living View-1.jpg",
    "Kakapalayam Site": "Final.jpg",
    "Karuppur site": "Final.png",
    "Muthunayakanpatty Site": "Final.jpg",
    "Omalur Site": "Final.jpg",
    "Pannapatty Site": "Final.jpg",
    "Prakash Sir Site": "Final (1).png",
    "Sankagiri Site": "Final (1).JPG",
    "SVR Grand Pondicherry": "Final (1).jpg",
    "Vimal Sir Site": "Final.jpg"
  };
  const coverOverrides = {
    "Sankagiri Site": "./new_assets/about.jpeg"
  };

  document.querySelector("[data-gallery-total]")?.replaceChildren(String(totalImages));
  document.querySelector("[data-gallery-folder-total]")?.replaceChildren(String(folders.length));

  const coverFor = (folder) => {
    const preferred = coverPreferences[folder.name];
    if (preferred && folder.files.includes(preferred)) return preferred;
    return folder.files.find((file) => /^final(?:\s*\(\d+\))?\./i.test(file)) || folder.files[0];
  };

  folderGrid.innerHTML = folders.map((folder) => {
    const slug = folderSlug(folder.name);
    const label = displayFolderName(folder.name);
    const cover = coverOverrides[folder.name] || assetUrl(folder.name, coverFor(folder));

    return `
      <button class="gallery-folder-card" type="button" data-folder-slug="${slug}" aria-label="Open ${label} folder">
        <span class="gallery-folder-card__media">
          <img src="${cover}" alt="" loading="lazy">
          <span class="gallery-folder-card__count">${folder.files.length} images</span>
        </span>
        <span class="gallery-folder-card__body">
          <small>Project folder</small>
          <strong>${label}</strong>
          <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </span>
      </button>
    `;
  }).join("");

  const showDirectory = ({ scroll = false } = {}) => {
    album.hidden = true;
    directory.hidden = false;
    state.filteredImages = [];
    if (scroll) {
      document.querySelector("#gallery")?.scrollIntoView({
        behavior: state.reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  };

  const openFolder = (folder, { updateHistory = true, scroll = false } = {}) => {
    const label = displayFolderName(folder.name);
    const items = folder.files.map((file) => ({
      src: assetUrl(folder.name, file),
      title: cleanAssetLabel(file, folder.name),
      alt: `${label}: ${cleanAssetLabel(file, folder.name)}`
    }));

    albumTitle.textContent = label;
    albumCount.textContent = String(items.length);
    albumGrid.innerHTML = items.map((item) => `
      <article class="gallery-card has-image" data-image-src="${item.src}" data-image-alt="${item.alt}" data-image-title="${item.title}">
        <img src="${item.src}" alt="${item.alt}" loading="lazy">
        <div class="gallery-card__shade"></div>
        <div class="gallery-card__content">
          <span>${label}</span>
          <h3>${item.title}</h3>
        </div>
      </article>
    `).join("");

    directory.hidden = true;
    album.hidden = false;

    if (updateHistory) {
      window.history.pushState({ galleryFolder: folderSlug(folder.name) }, "", `#${folderSlug(folder.name)}`);
    }

    initLightbox();
    initLucideIcons();

    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }

    if (scroll) {
      document.querySelector("#gallery")?.scrollIntoView({
        behavior: state.reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  };

  const syncFromHash = ({ scroll = false } = {}) => {
    const slug = decodeURIComponent(location.hash.slice(1));
    const folder = folderBySlug.get(slug);
    if (folder) {
      openFolder(folder, { updateHistory: false, scroll });
    } else {
      showDirectory({ scroll });
    }
  };

  folderGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-folder-slug]");
    if (!card) return;
    const folder = folderBySlug.get(card.dataset.folderSlug);
    if (folder) openFolder(folder, { scroll: true });
  });

  backButton?.addEventListener("click", () => {
    window.history.pushState({}, "", location.pathname + location.search);
    showDirectory({ scroll: true });
  });

  window.addEventListener("popstate", () => syncFromHash());
  syncFromHash();
  initLucideIcons();
}

function initLightbox() {
  const cards = Array.from(document.querySelectorAll(".gallery-card.has-image"));
  const lightbox = document.querySelector("[data-lightbox]");
  if (!lightbox) return;

  state.filteredImages = cards.map((card) => ({
    src: card.dataset.imageSrc,
    alt: card.dataset.imageAlt || "Magudam Builders project image",
    title: card.dataset.imageTitle || "Project image"
  }));

  cards.forEach((card) => {
    if (card.dataset.lightboxBound === "true") return;
    card.dataset.lightboxBound = "true";

    card.addEventListener("click", () => {
      const src = card.dataset.imageSrc;
      const index = state.filteredImages.findIndex((item) => item.src === src);
      openLightbox(index >= 0 ? index : 0);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${card.dataset.imageTitle}`);
  });

  lightbox.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox, { once: true });
  lightbox.querySelector("[data-lightbox-prev]")?.addEventListener("click", showPreviousImage, { once: true });
  lightbox.querySelector("[data-lightbox-next]")?.addEventListener("click", showNextImage, { once: true });
}

function openLightbox(index) {
  if (!state.filteredImages.length) return;
  state.lightboxIndex = index;
  updateLightbox();
  const lightbox = document.querySelector("[data-lightbox]");
  lightbox?.classList.add("open");
  lightbox?.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  bindLightboxControls();
}

function closeLightbox() {
  const lightbox = document.querySelector("[data-lightbox]");
  lightbox?.classList.remove("open");
  lightbox?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

function showPreviousImage() {
  if (!state.filteredImages.length) return;
  state.lightboxIndex = (state.lightboxIndex - 1 + state.filteredImages.length) % state.filteredImages.length;
  updateLightbox();
  bindLightboxControls();
}

function showNextImage() {
  if (!state.filteredImages.length) return;
  state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredImages.length;
  updateLightbox();
  bindLightboxControls();
}

function bindLightboxControls() {
  const lightbox = document.querySelector("[data-lightbox]");
  if (!lightbox) return;

  const close = lightbox.querySelector("[data-lightbox-close]");
  const prev = lightbox.querySelector("[data-lightbox-prev]");
  const next = lightbox.querySelector("[data-lightbox-next]");

  close?.replaceWith(close.cloneNode(true));
  prev?.replaceWith(prev.cloneNode(true));
  next?.replaceWith(next.cloneNode(true));

  lightbox.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox);
  lightbox.querySelector("[data-lightbox-prev]")?.addEventListener("click", showPreviousImage);
  lightbox.querySelector("[data-lightbox-next]")?.addEventListener("click", showNextImage);
}

function updateLightbox() {
  const item = state.filteredImages[state.lightboxIndex];
  const image = document.querySelector("[data-lightbox-image]");
  const caption = document.querySelector("[data-lightbox-caption]");
  if (!item || !image || !caption) return;

  image.src = item.src;
  image.alt = item.alt;
  caption.textContent = item.title;
}

window.addEventListener("keydown", (event) => {
  const isOpen = document.querySelector("[data-lightbox]")?.classList.contains("open");
  if (!isOpen) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPreviousImage();
  if (event.key === "ArrowRight") showNextImage();
});

function initPackageComparison() {
  const table = document.querySelector("[data-comparison-table]");
  const controls = document.querySelectorAll("[data-compare-focus]");
  if (!table || !controls.length) return;

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      const focus = control.dataset.compareFocus;
      controls.forEach((item) => item.classList.toggle("active", item === control));
      table.classList.toggle("focus-mid", focus === "mid");
      table.classList.toggle("focus-top", focus === "top");
    });
  });
}

function initEstimator() {
  const form = document.querySelector("[data-estimator-form]");
  const areaInput = document.querySelector("#estimate-area");
  const packageSelect = document.querySelector("#estimate-package");
  const result = document.querySelector("[data-estimate-result]");
  const whatsapp = document.querySelector("[data-estimate-whatsapp]");

  if (!form || !areaInput || !packageSelect || !result || !whatsapp) return;

  const calculate = () => {
    const area = Number(areaInput.value);
    const packageType = packageSelect.value;

    if (!area || area <= 0) {
      result.querySelector("strong").textContent = "\u20B90";
      result.querySelector("p").textContent = "Enter built-up area to calculate.";
      whatsapp.classList.add("disabled");
      whatsapp.setAttribute("aria-disabled", "true");
      whatsapp.setAttribute("href", "#");
      return;
    }

    const rate = getPackageRate(packageType);
    const amount = area * rate;
    const packageLabels = {
      basic: "Basic Package",
      elegant: "Elegant Package",
      luxury: "Luxury Package"
    };
    const packageLabel = packageLabels[packageType] || packageLabels.basic;
    const formattedAmount = formatCurrency(amount);
    const formula = `${area} sq.ft x ${formatCurrency(rate)} = ${formattedAmount}`;
    const message = [
      "Hello Magudam Builders, I would like to discuss this quick estimate.",
      `Package: ${packageLabel}`,
      `Area: ${area} sq.ft`,
      `Estimated amount: ${formattedAmount}`,
      `Formula: ${formula}`
    ].join("\n");

    result.querySelector("strong").textContent = formattedAmount;
    result.querySelector("p").textContent = `${formula}. Approximate estimate only.`;
    whatsapp.classList.remove("disabled");
    whatsapp.setAttribute("aria-disabled", "false");
    whatsapp.setAttribute("href", `https://wa.me/${phones.primary}?text=${encodeURIComponent(message)}`);
    whatsapp.setAttribute("target", "_blank");
    whatsapp.setAttribute("rel", "noopener");
  };

  ["input", "change"].forEach((eventName) => {
    form.addEventListener(eventName, calculate);
  });

  calculate();
}

function getPackageRate(packageType) {
  const rates = {
    basic: 2200,
    elegant: 2500,
    luxury: 2700
  };

  return rates[packageType] || rates.basic;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

function initProcessFlow() {
  if (state.reducedMotion || !window.gsap || !window.ScrollTrigger) return;

  const cards = gsap.utils.toArray(".process-card");
  if (!cards.length) return;

  gsap.from(cards, {
    y: 46,
    autoAlpha: 0,
    duration: 0.72,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".process-cards",
      start: "top 82%",
      once: true
    }
  });
}

function initHorizontalWhySection() {
  if (state.reducedMotion || !window.gsap || !window.ScrollTrigger) return;

  const track = document.querySelector("[data-why-track]");
  const progress = document.querySelector("[data-why-progress]");
  const viewport = document.querySelector(".why-viewport");
  if (!track || !viewport) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 981px)", () => {
    const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (getDistance() < 40) return undefined;

    const tween = gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: ".why",
        start: "top top",
        end: () => `+=${getDistance()}`,
        pin: ".why-pin",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progress) progress.style.width = `${self.progress * 100}%`;
        }
      }
    });

    return () => {
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
      if (progress) progress.style.width = "0%";
    };
  });
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      if (status) status.textContent = "Please fill the required project details.";
      return;
    }

    const data = new FormData(form);
    const message = [
      "Hello Magudam Builders, I would like to start a project enquiry.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Project location: ${data.get("location")}`,
      `Service required: ${data.get("service")}`,
      `Preferred package: ${data.get("package")}`,
      `Message: ${data.get("message") || "Not provided"}`
    ].join("\n");

    if (status) status.textContent = "Redirecting to WhatsApp...";
    window.open(`https://wa.me/${phones.primary}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

function initBackToTop() {
  const button = document.querySelector("[data-back-to-top]");
  if (!button) return;

  const toggleButton = () => {
    button.classList.toggle("visible", window.scrollY > 700);
  };

  button.addEventListener("click", () => {
    if (state.lenis) {
      state.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: state.reducedMotion ? "auto" : "smooth" });
    }
  });

  toggleButton();
  window.addEventListener("scroll", toggleButton, { passive: true });
}
