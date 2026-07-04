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

const makeFiles = (prefix, count) => Array.from({ length: count }, (_, index) => {
  return `${prefix}-${String(index + 1).padStart(2, "0")}.jpeg`;
});

function titleFromFile(file) {
  const name = file.split("/").pop().replace(/\.[^.]+$/, "");
  const conciseLabels = [
    ["residential-elevation-concept", "Elevation Concept"],
    ["modular-cupboard-work", "Cupboard Work"],
    ["bedroom-interior-render", "Bedroom Interior"],
    ["pooja-unit-design", "Pooja Unit"],
    ["ceiling-roof-work", "Ceiling Work"],
    ["upvc-storage-work", "UPVC Storage"],
    ["interior-design-render", "Interior Design"],
    ["prakash-structure-progress", "Prakash Site"],
    ["sankagiri-site-progress", "Sankagiri Site"]
  ];

  for (const [prefix, label] of conciseLabels) {
    if (name.startsWith(`${prefix}-`)) {
      return `${label} ${name.slice(prefix.length + 1)}`;
    }
  }

  const oneOffNames = {
    "muthunayakanpatty-site-material-yard": "Site Material Yard",
    "muthunayakanpatty-completed-exterior-front": "Completed Exterior Front",
    "muthunayakanpatty-interior-finishing-work": "Interior Finishing",
    "muthunayakanpatty-balcony-facade-detail": "Balcony Facade",
    "pannapatty-brickwork-stage": "Brickwork Stage",
    "pannapatty-structure-progress": "Structure Progress",
    "pannapatty-foundation-formwork": "Foundation Formwork",
    "pannapatty-site-earthwork": "Site Earthwork"
  };

  if (oneOffNames[name]) return oneOffNames[name];

  return name
    .split("-")
    .map((word) => {
      if (word.toLowerCase() === "upvc") return "UPVC";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

const galleryFolders = [
  {
    folder: "Designs",
    label: "Designs",
    caption: "Residential elevation concept for planning and facade decisions.",
    filters: ["All", "Designs"],
    featured: [1, 3, 7, 16, 19, 23, 31, 33],
    wide: [3, 16, 31],
    files: makeFiles("residential-elevation-concept", 34)
  },
  {
    folder: "Interiors",
    label: "Interiors",
    caption: "Interior finish, kitchen, cupboard, ceiling, and pooja unit reference.",
    filters: ["All", "Interiors"],
    featured: [8, 10, 19, 22, 44, 45, 47, 49, 55, 58, 62, 64],
    wide: [44, 47, 50, 58],
    files: [
      ...makeFiles("Cupboards/modular-cupboard-work", 8),
      ...makeFiles("Interior_2/bedroom-interior-render", 11),
      ...makeFiles("Pooja Unit/pooja-unit-design", 6),
      ...makeFiles("Roofing/ceiling-roof-work", 5),
      ...makeFiles("UPVC Cardboard Works/upvc-storage-work", 14),
      ...makeFiles("interior-design-render", 22)
    ]
  },
  {
    folder: "Muthunayakanpatty",
    label: "Muthunayakanpatty",
    caption: "Finished exterior, balcony, and interior finishing references.",
    filters: ["All", "Site Projects", "Muthunayakanpatty"],
    featured: [1, 3],
    wide: [1],
    files: [
      "muthunayakanpatty-site-material-yard.jpeg",
      "muthunayakanpatty-completed-exterior-front.jpeg",
      "muthunayakanpatty-interior-finishing-work.jpeg",
      "muthunayakanpatty-balcony-facade-detail.jpeg"
    ]
  },
  {
    folder: "Pannapatty",
    label: "Pannapatty",
    caption: "Foundation, brickwork, and structure progress references.",
    filters: ["All", "Site Projects", "Pannapatty"],
    featured: [1, 2],
    files: [
      "pannapatty-brickwork-stage.jpeg",
      "pannapatty-structure-progress.jpeg",
      "pannapatty-foundation-formwork.jpeg",
      "pannapatty-site-earthwork.jpeg"
    ]
  },
  {
    folder: "Prakash",
    label: "Prakash",
    caption: "Structure-stage progress and supervised site execution.",
    filters: ["All", "Site Projects", "Prakash"],
    featured: [0, 1, 4, 6],
    wide: [1, 4],
    files: makeFiles("prakash-structure-progress", 7)
  },
  {
    folder: "Sankagiri",
    label: "Sankagiri",
    caption: "Site preparation, structure, and completed exterior references.",
    filters: ["All", "Site Projects", "Sankagiri"],
    featured: [4, 7, 8],
    wide: [7, 8],
    files: makeFiles("sankagiri-site-progress", 9)
  }
];

const galleryItems = galleryFolders.flatMap((folder) => {
  const featured = new Set(folder.featured || []);
  const wide = new Set(folder.wide || []);

  return folder.files.map((file, index) => {
    const sequence = String(index + 1).padStart(2, "0");
    return {
      type: "image",
      src: `assets/${folder.folder}/${file}`,
      title: titleFromFile(file),
      caption: folder.caption,
      category: folder.label,
      filters: folder.filters,
      size: wide.has(index) ? "is-wide" : "",
      alt: `${folder.label} project image ${sequence}`,
      featured: featured.has(index)
    };
  });
});

document.addEventListener("DOMContentLoaded", () => {
  initReducedMotion();
  registerGsap();
  setCurrentYear();
  renderGallery();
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
  initCursorGraphReveal();
  initGalleryFilters();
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
  const yearNode = document.querySelector("[data-year]");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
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

  if (location.pathname.toLowerCase().endsWith("gallery.html")) {
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href")?.includes("gallery.html"));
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

function initGalleryFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  const jumps = document.querySelectorAll("[data-gallery-jump]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      setGalleryFilter(filter);
    });
  });

  jumps.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.galleryJump;
      setGalleryFilter(filter);
    });
  });
}

function setGalleryFilter(filter) {
  state.activeFilter = filter;
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  renderGallery(filter);
  initLightbox();
  initSvgLineAnimations();
  if (window.ScrollTrigger) {
    ScrollTrigger.refresh();
  }
}

function renderGallery(filter = state.activeFilter) {
  const items = galleryItems.filter((item) => item.filters.includes(filter));
  state.filteredImages = items.filter((item) => item.type === "image");
  const grids = document.querySelectorAll("[data-gallery-grid], [data-full-gallery-grid]");
  if (!grids.length) return;

  grids.forEach((grid) => {
    const limit = Number(grid.dataset.galleryLimit || 0);
    const isPreview = grid.hasAttribute("data-gallery-preview");
    let visibleItems = items;

    if (isPreview && filter === "All") {
      const featuredItems = items.filter((item) => item.featured);
      visibleItems = featuredItems.length ? featuredItems : items;
    }

    if (limit > 0) {
      visibleItems = visibleItems.slice(0, limit);
    }

    renderGalleryGrid(grid, visibleItems);
  });
}

function renderGalleryGrid(grid, items) {
  grid.innerHTML = items.map((item, index) => {
    if (item.type === "image") {
      return `
        <article class="gallery-card has-image ${item.size}" data-gallery-index="${index}" data-image-src="${item.src}" data-image-alt="${item.alt}" data-image-title="${item.title}">
          <img src="${item.src}" alt="${item.alt}" loading="lazy">
          <div class="gallery-card__shade"></div>
          <div class="gallery-card__content">
            <h3>${item.title}</h3>
          </div>
        </article>
      `;
    }

    return `
      <article class="gallery-card gallery-card--drawing ${item.size}">
        <div class="gallery-drawing">
          <div class="blueprint-grid" aria-hidden="true"></div>
          ${getGalleryDrawing(item.variant)}
        </div>
        <div class="gallery-card__content">
          <h3>${item.title}</h3>
        </div>
      </article>
    `;
  }).join("");

  if (window.gsap && !state.reducedMotion) {
    gsap.fromTo(grid.children, { autoAlpha: 0, y: 18 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.42,
      stagger: 0.04,
      ease: "power2.out"
    });
  }
}

function getGalleryDrawing(variant) {
  const drawings = {
    site: `
      <svg class="line-draw" viewBox="0 0 180 140" aria-hidden="true">
        <path d="M20 120H160M36 120V48L90 18L144 48V120M90 18V120M56 76h22M102 76h22M56 98h68"></path>
        <path d="M20 120l16-72M144 48l16 72M36 48h108"></path>
      </svg>
    `,
    interior: `
      <svg class="line-draw" viewBox="0 0 180 140" aria-hidden="true">
        <path d="M24 106h132M38 106V46h104v60M52 58h76M52 74h34M100 74h28M64 106V86h52v20"></path>
        <path d="M38 46l22-22h82M142 46l14-18M54 106v14M126 106v14"></path>
      </svg>
    `,
    design: `
      <svg class="line-draw" viewBox="0 0 180 140" aria-hidden="true">
        <rect x="26" y="22" width="128" height="96"></rect>
        <path d="M26 58h54V22M80 58v60M80 88h74M118 88v30M42 72h22M102 38h34M102 54h34"></path>
        <path d="M18 118h144M26 22L18 14M154 22l8-8M26 118l-8 8M154 118l8 8"></path>
      </svg>
    `
  };

  return drawings[variant] || drawings.site;
}

function initLightbox() {
  const cards = document.querySelectorAll(".gallery-card.has-image");
  const lightbox = document.querySelector("[data-lightbox]");
  if (!lightbox) return;

  cards.forEach((card) => {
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
  const workSelect = document.querySelector("#estimate-work");
  const result = document.querySelector("[data-estimate-result]");
  const whatsapp = document.querySelector("[data-estimate-whatsapp]");

  if (!form || !areaInput || !packageSelect || !workSelect || !result || !whatsapp) return;

  const calculate = () => {
    const area = Number(areaInput.value);
    const packageType = packageSelect.value;
    const workType = workSelect.value;

    if (!area || area <= 0) {
      result.querySelector("strong").textContent = "\u20B90";
      result.querySelector("p").textContent = "Enter built-up area to calculate.";
      whatsapp.classList.add("disabled");
      whatsapp.setAttribute("aria-disabled", "true");
      whatsapp.setAttribute("href", "#");
      return;
    }

    const rate = getPackageRate(packageType, workType, area);
    const amount = area * rate;
    const packageLabel = packageType === "mid" ? "MID Package" : "TOP Package";
    const workLabel = workType === "material" ? "Material + Labour" : "Labour Only";
    const formattedAmount = formatCurrency(amount);
    const formula = `${area} sq.ft x ${formatCurrency(rate)} = ${formattedAmount}`;
    const message = [
      "Hello Magudam Builders, I would like to discuss this quick estimate.",
      `Package: ${packageLabel}`,
      `Area: ${area} sq.ft`,
      `Work type: ${workLabel}`,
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

function getPackageRate(packageType, workType, area) {
  if (packageType === "mid") {
    if (area >= 600 && area <= 1200) {
      return workType === "material" ? 2550 : 910;
    }
    return workType === "material" ? 2350 : 900;
  }

  return workType === "material" ? 2500 : 920;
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
