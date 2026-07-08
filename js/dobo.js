(function () {
  "use strict";

  const whatsappNumber = "919010555530";
  const robotName = "DOBO Robo Dog";
  const state = {
    eventType: "Wedding Entry",
    galleryFilter: "All",
    animationsReady: false,
  };

  function forceLightTheme() {
    document.documentElement.setAttribute("data-theme", "light");
    try {
      localStorage.setItem("theme", "light");
    } catch (error) {
      // Storage may be unavailable in private or restricted browser modes.
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function canUseGsap() {
    return !prefersReducedMotion() && window.gsap && window.ScrollTrigger;
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === "true") {
          resolve();
          return;
        }
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.dataset.doboInjected = "true";
      script.addEventListener("load", () => {
        script.dataset.loaded = "true";
        resolve();
      });
      script.addEventListener("error", reject);
      document.head.appendChild(script);
    });
  }

  async function ensureGsapReady() {
    if (canUseGsap()) return true;

    try {
      if (!window.gsap) await loadScriptOnce("/js/gsap.min.js");
      if (!window.ScrollTrigger) await loadScriptOnce("/js/ScrollTrigger.min.js");
    } catch (error) {
      return false;
    }

    return canUseGsap();
  }

  const features = [
    {
      icon: "fa-solid fa-wand-magic-sparkles",
      title: "Premium entry moment",
      text: "Use DOBO as a futuristic guest welcome, stage reveal, or high-energy arrival sequence.",
    },
    {
      icon: "fa-solid fa-camera-retro",
      title: "Photo friendly",
      text: "Built around the moments guests naturally record, share, and remember after the event.",
    },
    {
      icon: "fa-solid fa-bullhorn",
      title: "Brand crowd pull",
      text: "Ideal for launches, stalls, mall activations, and product zones where attention matters.",
    },
    {
      icon: "fa-solid fa-headset",
      title: "Assisted booking",
      text: "Every enquiry goes to WhatsApp with the robot name and event brief already prepared.",
    },
  ];

  const services = [
    {
      icon: "fa-solid fa-ring",
      title: "Wedding Entry",
      text: "A cinematic arrival for receptions, sangeet nights, luxury entries, and couple reveal sequences.",
    },
    {
      icon: "fa-solid fa-store",
      title: "Mall Activation",
      text: "A visual magnet for footfall, demos, influencer visits, and weekend crowd engagement.",
    },
    {
      icon: "fa-solid fa-rocket",
      title: "Brand Launch",
      text: "Add a tech-first reveal moment for product unveilings, showroom openings, and media days.",
    },
    {
      icon: "fa-solid fa-graduation-cap",
      title: "School and College Events",
      text: "Perfect for fests, workshops, STEM days, annual days, and interactive student showcases.",
    },
    {
      icon: "fa-solid fa-camera",
      title: "Photo Booth Partner",
      text: "Let guests pose with DOBO around branded frames, luxury backdrops, and reel stations.",
    },
    {
      icon: "fa-solid fa-building-columns",
      title: "Exhibitions and Private Events",
      text: "Bring a futuristic centerpiece to expos, corporate events, private parties, and experience zones.",
    },
  ];

  const capabilities = [
    {
      icon: "fa-solid fa-hand-sparkles",
      title: "Guest greeting",
      text: "Create a welcome moment where DOBO enters, pauses near guests, poses for cameras, and becomes the first conversation starter.",
      tag: "Welcome",
    },
    {
      icon: "fa-solid fa-heart",
      title: "Heart-shape moment",
      text: "Plan a romantic or brand-led heart cue around lighting, music, signage, or a couple entry shot for wedding reels.",
      tag: "Wedding",
    },
    {
      icon: "fa-solid fa-camera",
      title: "Photo booth pose",
      text: "Position DOBO beside guests, brand walls, or premium frames for shareable stills, short reels, and event aftermovies.",
      tag: "Photos",
    },
    {
      icon: "fa-solid fa-person-running",
      title: "Walk-in reveal",
      text: "Use a timed walk-in for launches, school demos, exhibitions, or stage reveals where the robot arrives like a performer.",
      tag: "Reveal",
    },
    {
      icon: "fa-solid fa-music",
      title: "Dance and crowd pull",
      text: "Build a short entertainment beat around music, emcee cues, audience circles, and camera-friendly movement paths.",
      tag: "Entertainment",
    },
    {
      icon: "fa-solid fa-qrcode",
      title: "Brand activation",
      text: "Pair DOBO with QR campaigns, product counters, influencer spots, launch stages, or custom branded costumes.",
      tag: "Brand",
    },
    {
      icon: "fa-solid fa-child-reaching",
      title: "Kids and school demo",
      text: "Create a safe, guided demonstration for schools, STEM sessions, college fests, and family events.",
      tag: "Education",
    },
    {
      icon: "fa-solid fa-shield-halved",
      title: "Patrol-style entry",
      text: "Use security-inspired movement for malls, campuses, sports venues, and tech showcases where futuristic presence matters.",
      tag: "Patrol",
    },
  ];

  const instagramProfileUrl =
    "https://www.instagram.com/robodog_hyd/?utm_source=ig_embed&ig_rid=AZqGVqPvZ7SIhaXAJeclpkl";

  const robodogReels = [
    {
      title: "TG20 warm-up mode",
      subtitle: "Recently uploaded by @robodog_hyd.",
      url: "https://www.instagram.com/reel/DafMNFKMORq/",
      embed: "https://www.instagram.com/reel/DafMNFKMORq/embed/",
    },
    {
      title: "Heart gesture reaction",
      subtitle: "Recently uploaded by @robodog_hyd.",
      url: "https://www.instagram.com/reel/DaZg9ieIYfX/",
      embed: "https://www.instagram.com/reel/DaZg9ieIYfX/embed/",
    },
    {
      title: "Rugby finals takeover",
      subtitle: "Recently uploaded by @robodog_hyd.",
      url: "https://www.instagram.com/reel/DZ-TyK5hkYv/",
      embed: "https://www.instagram.com/reel/DZ-TyK5hkYv/embed/",
    },
  ];

  const eventTypes = [
    "Wedding Entry",
    "Mall Activation",
    "Brand Launch",
    "School Event",
    "College Fest",
    "Exhibition",
    "Photo Booth",
    "Private Party",
    "Corporate Event",
    "Product Launch",
  ];

  const galleryItems = [
    { src: "../images/dobo/dobo-01.png", title: "Stage crowd moment", filter: "Events" },
    { src: "../images/dobo/dobo-07.png", title: "Product reveal floor", filter: "Launches" },
    { src: "../images/dobo/dobo-03.png", title: "Photo booth setup", filter: "Photo Booth" },
    { src: "../images/dobo/dobo-04.png", title: "Event floor interaction", filter: "Events" },
    { src: "../images/dobo/dobo-05.png", title: "Luxury venue walk", filter: "Weddings" },
    { src: "../images/dobo/dobo-06.png", title: "Audience attention", filter: "Events" },
    { src: "../images/dobo/dobo-11.png", title: "Launch stage reveal", filter: "Launches" },
    { src: "../images/dobo/dobo-14.png", title: "Premium show moment", filter: "Launches" },
  ];

  function encodeMessage(message) {
    return encodeURIComponent(message.replace(/\s+/g, " ").trim());
  }

  function openWhatsApp(intent, extra) {
    const message = `Hello, I want to ${intent || "book"} the Robot ${robotName}. ${extra || ""}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeMessage(message)}`, "_blank", "noopener");
  }

  function animateElements(selector, options) {
    if (!canUseGsap()) return false;

    const elements = window.gsap.utils.toArray(selector);
    if (!elements.length) return true;

    window.gsap.fromTo(
      elements,
      {
        y: options?.y ?? 44,
        opacity: 0,
        scale: options?.scale ?? 1,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: options?.duration ?? 0.9,
        ease: options?.ease ?? "power3.out",
        stagger: options?.stagger ?? 0.08,
        scrollTrigger: {
          trigger: options?.trigger || elements[0],
          start: options?.start || "top 82%",
          toggleActions: "play none none none",
        },
      }
    );

    return true;
  }

  function renderFeatures() {
    const grid = document.getElementById("dobo-feature-grid");
    if (!grid) return;
    grid.innerHTML = features
      .map(
        (item) => `
          <article class="dobo-feature-card dobo-reveal">
            <i class="${item.icon}" aria-hidden="true"></i>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </article>
        `
      )
      .join("");
  }

  function renderServices() {
    const grid = document.getElementById("dobo-service-grid");
    if (!grid) return;
    grid.innerHTML = services
      .map(
        (item) => `
          <article class="dobo-service-card dobo-reveal">
            <div>
              <i class="${item.icon}" aria-hidden="true"></i>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
            </div>
            <button type="button" data-service-book="${item.title}">Book this experience</button>
          </article>
        `
      )
      .join("");
  }

  function renderCapabilities() {
    const grid = document.getElementById("dobo-capability-grid");
    if (!grid) return;
    grid.innerHTML = capabilities
      .map(
        (item) => `
          <article class="dobo-capability-card dobo-reveal">
            <span class="dobo-capability-card__tag">${item.tag}</span>
            <i class="${item.icon}" aria-hidden="true"></i>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </article>
        `
      )
      .join("");
  }

  function renderReels() {
    const grid = document.getElementById("dobo-reel-grid");
    const links = document.getElementById("dobo-video-links");

    if (links) {
      links.innerHTML = `
        <a class="dobo-video-link dobo-video-link--profile" href="${instagramProfileUrl}" target="_blank" rel="noopener">
          <i class="fa-brands fa-instagram" aria-hidden="true"></i>
          View official @robodog_hyd videos
        </a>
      `;
    }

    if (!grid) return;
    grid.innerHTML = robodogReels
      .map(
        (item) => `
          <article class="dobo-reel-card dobo-reveal">
            <div class="dobo-reel-card__frame">
              <iframe
                src="${item.embed}"
                title="${item.title}"
                loading="lazy"
                allowtransparency="true"
                allowfullscreen
              ></iframe>
            </div>
            <div class="dobo-reel-card__content">
              <h3>${item.title}</h3>
              <p>${item.subtitle}</p>
              <a class="link" href="${item.url}" target="_blank" rel="noopener">Open reel</a>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderEventTypes() {
    const row = document.getElementById("dobo-event-types");
    if (!row) return;
    row.innerHTML = eventTypes
      .map(
        (type, index) => `
          <button class="dobo-chip${index === 0 ? " is-active" : ""}" type="button" data-event-type="${type}">
            ${type}
          </button>
        `
      )
      .join("");
  }

  function renderGalleryFilters() {
    const row = document.getElementById("dobo-gallery-filters");
    if (!row) return;
    const filters = ["All", ...new Set(galleryItems.map((item) => item.filter))];
    row.innerHTML = filters
      .map(
        (filter, index) => `
          <button class="dobo-filter${index === 0 ? " is-active" : ""}" type="button" data-gallery-filter="${filter}">
            ${filter}
          </button>
        `
      )
      .join("");
  }

  function renderGallery() {
    const grid = document.getElementById("dobo-gallery-grid");
    if (!grid) return;
    const items =
      state.galleryFilter === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.filter === state.galleryFilter);
    grid.innerHTML = items
      .map(
        (item) => `
          <a class="dobo-gallery-card dobo-reveal" href="${item.src}" aria-label="Open ${item.title}">
            <img src="${item.src}" alt="${item.title}" loading="lazy" decoding="async" />
            <span>${item.title}</span>
          </a>
        `
      )
      .join("");

    if (window.jQuery && typeof jQuery.fn.magnificPopup === "function") {
      jQuery(".dobo-gallery-grid").magnificPopup({
        delegate: "a",
        type: "image",
        gallery: { enabled: true },
      });
    }

    if (state.animationsReady) {
      animateElements("#dobo-gallery-grid .dobo-reveal", {
        trigger: "#dobo-gallery-grid",
        y: 34,
        stagger: 0.06,
      });
      window.ScrollTrigger?.refresh();
    } else if (!canUseGsap()) {
      observeReveals();
    }
  }

  function updateQuote() {
    const duration = document.getElementById("dobo-duration");
    const crew = document.getElementById("dobo-crew");
    const quote = document.getElementById("dobo-quote");
    if (!duration || !crew || !quote) return;

    const durationText = duration.options[duration.selectedIndex].text;
    const crewText = crew.options[crew.selectedIndex].text;
    quote.textContent = `${state.eventType} selected with ${durationText} and ${crewText}. Final rental quote will be confirmed on WhatsApp after event date, city, and venue details.`;
  }

  function initButtons() {
    document.addEventListener("click", function (event) {
      const serviceButton = event.target.closest("[data-service-book]");
      if (serviceButton) {
        state.eventType = serviceButton.getAttribute("data-service-book");
        openWhatsApp("book", `Event type: ${state.eventType}.`);
        return;
      }

      const eventButton = event.target.closest("[data-event-type]");
      if (eventButton) {
        state.eventType = eventButton.getAttribute("data-event-type");
        document.querySelectorAll("[data-event-type]").forEach((button) => {
          button.classList.toggle("is-active", button === eventButton);
        });
        const select = document.getElementById("dobo-event");
        if (select) select.value = state.eventType;
        updateQuote();
        return;
      }

      const filterButton = event.target.closest("[data-gallery-filter]");
      if (filterButton) {
        state.galleryFilter = filterButton.getAttribute("data-gallery-filter");
        document.querySelectorAll("[data-gallery-filter]").forEach((button) => {
          button.classList.toggle("is-active", button === filterButton);
        });
        renderGallery();
        return;
      }

      const calculatorButton = event.target.closest("[data-dobo-calculator-whatsapp]");
      if (calculatorButton) {
        const duration = document.getElementById("dobo-duration");
        const crew = document.getElementById("dobo-crew");
        const details = `Event type: ${state.eventType}. Duration: ${duration?.options[duration.selectedIndex]?.text || "Not selected"}. Crew: ${crew?.options[crew.selectedIndex]?.text || "Not selected"}.`;
        openWhatsApp("get a rental quote for", details);
        return;
      }

      const whatsappButton = event.target.closest("[data-dobo-whatsapp]");
      if (whatsappButton) {
        const intent = whatsappButton.getAttribute("data-dobo-intent") || "book";
        openWhatsApp(intent, `Event type: ${state.eventType}.`);
      }
    });
  }

  function initBookingForm() {
    const form = document.getElementById("dobo-booking-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const formData = new FormData(form);
      const details = [
        `Name: ${formData.get("name") || ""}`,
        `Phone: ${formData.get("phone") || ""}`,
        `Event type: ${formData.get("event") || state.eventType}`,
        `Event date: ${formData.get("date") || "Not confirmed"}`,
        `City or venue: ${formData.get("city") || "Not shared"}`,
        `Message: ${formData.get("message") || "Please share booking details."}`,
      ].join(". ");
      openWhatsApp("book", details);
    });

    const eventSelect = document.getElementById("dobo-event");
    if (eventSelect) {
      eventSelect.addEventListener("change", function () {
        state.eventType = eventSelect.value;
        updateQuote();
      });
    }
  }

  function initCalculator() {
    ["dobo-duration", "dobo-crew"].forEach((id) => {
      const field = document.getElementById(id);
      if (field) field.addEventListener("change", updateQuote);
    });
    updateQuote();
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-dobo-count]");
    if (!counters.length) return;

    const run = (counter) => {
      const target = Number(counter.getAttribute("data-dobo-count")) || 0;
      const duration = 1100;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        counter.textContent = Math.round(progress * target).toString();
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function observeReveals() {
    const reveals = document.querySelectorAll(".dobo-reveal:not(.is-visible)");
    if (!reveals.length) return;

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((item) => observer.observe(item));
  }

  function initHeroImageMotion() {
    const heroImage = document.querySelector(".dobo-hero__media img");
    if (!heroImage || prefersReducedMotion()) return;

    if (canUseGsap()) {
      window.gsap.to(heroImage, {
        y: 46,
        ease: "none",
        scrollTrigger: {
          trigger: ".dobo-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      return;
    }

    window.addEventListener(
      "scroll",
      function () {
        const y = Math.min(window.scrollY * 0.08, 42);
        heroImage.style.transform = `scale(1.03) translateY(${y}px)`;
      },
      { passive: true }
    );
  }

  async function initGsapAnimations() {
    if (!(await ensureGsapReady())) {
      state.animationsReady = false;
      observeReveals();
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);
    state.animationsReady = true;

    const heroTimeline = window.gsap.timeline({
      defaults: { duration: 0.9, ease: "power3.out" },
    });
    const isCompactHero = window.matchMedia("(max-width: 575.98px)").matches;
    const panelFrom = isCompactHero ? { y: 28, opacity: 0 } : { x: 38, opacity: 0 };
    const panelTo = isCompactHero ? { y: 0, opacity: 1 } : { x: 0, opacity: 1 };

    heroTimeline
      .fromTo(".dobo-eyebrow", { y: 20, opacity: 0 }, { y: 0, opacity: 1 })
      .fromTo(".dobo-hero h1", { y: 44, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.55")
      .fromTo(".dobo-hero__lead", { y: 28, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.48")
      .fromTo(".dobo-hero__actions", { y: 24, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.42")
      .fromTo(".dobo-hero__panel", panelFrom, panelTo, "-=0.62")
      .fromTo(".dobo-hero__media", { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1 }, "-=0.9");

    animateElements(".dobo-feature-card", {
      trigger: ".dobo-feature-grid",
      y: 42,
      stagger: 0.08,
    });

    animateElements(".dobo-service-card", {
      trigger: ".dobo-service-grid",
      y: 52,
      stagger: 0.09,
    });

    animateElements(".dobo-capability-card", {
      trigger: ".dobo-capability-grid",
      y: 46,
      stagger: 0.07,
    });

    animateElements(".dobo-video-wall__copy, .dobo-loop-preview", {
      trigger: ".dobo-video-wall__layout",
      y: 44,
      stagger: 0.12,
    });

    animateElements(".dobo-reel-card", {
      trigger: ".dobo-reel-grid",
      y: 44,
      stagger: 0.1,
    });

    animateElements(".dobo-chip", {
      trigger: ".dobo-chip-row",
      y: 20,
      stagger: 0.035,
      duration: 0.55,
    });

    animateElements(".dobo-calculator", {
      trigger: ".dobo-event-lab",
      y: 36,
      duration: 0.85,
    });

    animateElements("#dobo-gallery-grid .dobo-reveal", {
      trigger: "#dobo-gallery-grid",
      y: 34,
      stagger: 0.06,
    });

    animateElements(".dobo-specs__image, .dobo-specs__list", {
      trigger: ".dobo-specs__layout",
      y: 48,
      stagger: 0.14,
    });

    animateElements(".dobo-book__copy, .dobo-booking-form", {
      trigger: ".dobo-book__layout",
      y: 44,
      stagger: 0.12,
    });

    animateElements(".dobo-accordion .accordion-item", {
      trigger: ".dobo-accordion",
      y: 28,
      stagger: 0.08,
      duration: 0.7,
    });

    window.gsap.to(".dobo-marquee__track", {
      xPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: ".dobo-marquee",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    window.ScrollTrigger.refresh();
  }

  function initFloatingWhatsApp() {
    const button = document.querySelector(".dobo-floating-wa");
    if (!button) return;

    const update = () => {
      button.classList.toggle("is-visible", window.scrollY > 520);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    forceLightTheme();
    renderFeatures();
    renderServices();
    renderCapabilities();
    renderReels();
    renderEventTypes();
    renderGalleryFilters();
    renderGallery();
    initButtons();
    initBookingForm();
    initCalculator();
    initCounters();
    initGsapAnimations();
    initHeroImageMotion();
    initFloatingWhatsApp();
  });
})();
