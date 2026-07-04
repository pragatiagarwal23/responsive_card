/* ═══════════════════════════════════════
   Project Data
   ═══════════════════════════════════════ */
const projects = [
  {
    id: 1,
    title: "Nebula Dashboard",
    desc: "A real-time analytics dashboard with live data streams, dynamic charts, and a dark-mode-first interface for monitoring cloud infrastructure.",
    img: "https://picsum.photos/seed/nebula-dash/640/400.jpg",
    tag: "Web",
    category: "web",
    stars: 342,
    views: "8.2k"
  },
  {
    id: 2,
    title: "Pulse Fitness",
    desc: "Cross-platform mobile app for tracking workouts, nutrition plans, and personal records with haptic feedback and Apple Health sync.",
    img: "https://picsum.photos/seed/pulse-fit/640/400.jpg",
    tag: "Mobile",
    category: "mobile",
    stars: 218,
    views: "5.1k"
  },
  {
    id: 3,
    title: "Aether Brand System",
    desc: "Complete visual identity including logo, typography scale, color system, and component library for a fintech startup.",
    img: "https://picsum.photos/seed/aether-brand/640/400.jpg",
    tag: "Design",
    category: "design",
    stars: 489,
    views: "12.4k"
  },
  {
    id: 4,
    title: "Voxel World Engine",
    desc: "WebGL-powered voxel terrain generator with procedural generation, dynamic lighting, and first-person camera controls.",
    img: "https://picsum.photos/seed/voxel-eng/640/400.jpg",
    tag: "3D",
    category: "3d",
    stars: 567,
    views: "15.7k"
  },
  {
    id: 5,
    title: "Commerce Flow",
    desc: "Headless e-commerce storefront with instant search, cart persistence, Stripe integration, and sub-200ms page transitions.",
    img: "https://picsum.photos/seed/commerce-flow/640/400.jpg",
    tag: "Web",
    category: "web",
    stars: 295,
    views: "6.8k"
  },
  {
    id: 6,
    title: "Wander Maps",
    desc: "Offline-first travel companion app with curated city guides, AR navigation pins, and collaborative trip planning.",
    img: "https://picsum.photos/seed/wander-maps/640/400.jpg",
    tag: "Mobile",
    category: "mobile",
    stars: 176,
    views: "4.3k"
  },
  {
    id: 7,
    title: "Kinetic Typography",
    desc: "Motion design exploration blending generative algorithms with expressive type layouts for editorial and campaign use.",
    img: "https://picsum.photos/seed/kinetic-type/640/400.jpg",
    tag: "Design",
    category: "design",
    stars: 321,
    views: "9.1k"
  },
  {
    id: 8,
    title: "Solar System Explorer",
    desc: "Interactive 3D solar system with accurate orbital mechanics, time-lapse controls, and detailed planetary information panels.",
    img: "https://picsum.photos/seed/solar-3d/640/400.jpg",
    tag: "3D",
    category: "3d",
    stars: 634,
    views: "18.9k"
  },
  {
    id: 9,
    title: "DevHub Terminal",
    desc: "Browser-based terminal emulator with SSH tunneling, split panes, theming engine, and collaborative session sharing.",
    img: "https://picsum.photos/seed/devhub-term/640/400.jpg",
    tag: "Web",
    category: "web",
    stars: 412,
    views: "10.5k"
  }
];

// Track liked cards across filter changes
const likedCards = new Set();

/* ═══════════════════════════════════════
   Render Cards into Bootstrap Grid
   ═══════════════════════════════════════ */
function renderCards(filter) {
  if (filter === undefined) filter = "all";

  var grid = document.getElementById("cardGrid");
  var filtered = filter === "all"
    ? projects
    : projects.filter(function (p) { return p.category === filter; });

  grid.innerHTML = "";

  filtered.forEach(function (project, index) {
    // Bootstrap responsive column wrapper
    var col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";

    var isLiked = likedCards.has(project.id);

    col.innerHTML =
      '<article class="project-card" data-category="' + project.category + '" style="transition-delay: ' + (index * 0.08) + 's">' +
        '<div class="card-image">' +
          '<img src="' + project.img + '" alt="' + project.title + '" loading="lazy" />' +
          '<div class="card-image__overlay"></div>' +
          '<span class="card-image__tag">' + project.tag + '</span>' +
        '</div>' +
        '<div class="card-content">' +
          '<h3 class="card-content__title">' + project.title + '</h3>' +
          '<p class="card-content__desc">' + project.desc + '</p>' +
          '<div class="card-footer">' +
            '<div class="card-footer__meta">' +
              '<i data-lucide="star"></i>' +
              '<span>' + project.stars + '</span>' +
              '<span style="margin: 0 4px; opacity:0.3;">|</span>' +
              '<i data-lucide="eye"></i>' +
              '<span>' + project.views + '</span>' +
            '</div>' +
            '<div class="card-footer__actions">' +
              '<button class="btn-icon ' + (isLiked ? 'liked' : '') + '" aria-label="Like ' + project.title + '" data-like-id="' + project.id + '">' +
                '<i data-lucide="heart" style="width:16px;height:16px;"></i>' +
              '</button>' +
              '<button class="btn-icon" aria-label="Share ' + project.title + '" data-share-title="' + project.title + '">' +
                '<i data-lucide="share-2" style="width:16px;height:16px;"></i>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';

    grid.appendChild(col);
  });

  // Re-initialize Lucide icons for new DOM elements
  lucide.createIcons();

  // Trigger scroll-reveal on new cards
  requestAnimationFrame(function () {
    var cards = document.querySelectorAll(".project-card");
    cards.forEach(observeCard);
  });

  // Attach like & share event listeners
  bindCardActions();
}

/* ═══════════════════════════════════════
   Card Button Actions
   ═══════════════════════════════════════ */
function bindCardActions() {
  // Like buttons
  var likeBtns = document.querySelectorAll("[data-like-id]");
  likeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = parseInt(this.dataset.likeId);
      var project = projects.find(function (p) { return p.id === id; });

      if (likedCards.has(id)) {
        likedCards.delete(id);
        this.classList.remove("liked");
        showToast('Removed like from "' + project.title + '"', "heart");
      } else {
        likedCards.add(id);
        this.classList.add("liked");
        showToast('Liked "' + project.title + '"', "heart");
      }
    });
  });

  // Share buttons
  var shareBtns = document.querySelectorAll("[data-share-title]");
  shareBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var title = this.dataset.shareTitle;

      if (navigator.share) {
        navigator.share({
          title: title,
          text: "Check out " + title,
          url: window.location.href
        });
      } else {
        navigator.clipboard.writeText(window.location.href).then(function () {
          showToast('Link copied for "' + title + '"', "link");
        });
      }
    });
  });
}

/* ═══════════════════════════════════════
   Filter Buttons
   ═══════════════════════════════════════ */
document.querySelectorAll(".filter-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    this.classList.add("active");
    this.setAttribute("aria-selected", "true");
    renderCards(this.dataset.filter);
  });
});

/* ═══════════════════════════════════════
   Scroll Reveal — IntersectionObserver
   ═══════════════════════════════════════ */
var cardObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

function observeCard(card) {
  cardObserver.observe(card);
}

/* ═══════════════════════════════════════
   Counter Animation (Stats Section)
   ═══════════════════════════════════════ */
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.dataset.count);
    var duration = 1800;
    var start = performance.now();

    function tick(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

// Observe the stats section — animate once visible
var statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

statsObserver.observe(document.querySelector(".stats-bar"));

/* ═══════════════════════════════════════
   Toast Notification System
   ═══════════════════════════════════════ */
function showToast(message, icon) {
  if (!icon) icon = "check";

  var container = document.getElementById("toastContainer");
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML =
    '<span class="toast__icon"><i data-lucide="' + icon + '" style="width:18px;height:18px;"></i></span>' +
    '<span>' + message + '</span>';

  container.appendChild(toast);
  lucide.createIcons({ nodes: [toast] });

  setTimeout(function () {
    toast.classList.add("out");
    toast.addEventListener("animationend", function () {
      toast.remove();
    });
  }, 2800);
}

/* ═══════════════════════════════════════
   Scroll-to-Top Button
   ═══════════════════════════════════════ */
var scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
}, { passive: true });

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ═══════════════════════════════════════
   Mouse Parallax on Background Blobs
   ═══════════════════════════════════════ */
document.addEventListener("mousemove", function (e) {
  var x = (e.clientX / window.innerWidth - 0.5) * 30;
  var y = (e.clientY / window.innerHeight - 0.5) * 30;

  var blobs = document.querySelectorAll(".bg-blob");
  blobs.forEach(function (blob, i) {
    var factor = (i + 1) * 0.6;
    blob.style.transform = "translate(" + (x * factor) + "px, " + (y * factor) + "px)";
  });
}, { passive: true });

/* ═══════════════════════════════════════
   Initialize on DOM Ready
   ═══════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", function () {
  lucide.createIcons();
  renderCards();
});