// Centralised editable configuration (swap logoSrc & images when deploying)
const BONARC_CONFIG = {
  logoSrc: "assets/BON-ARC Company Profile_Logo_Main.png",
  establishedYear: 2012,
  heroSlides: [
    {
      title: "Newtown Student Accommodation",
      desc: "Contemporary multi-storey student housing and ground-floor commercial frontage.",
      image: "assets/Arch_001.jpg"
    },
    {
      title: "Benmore Gardens Residence",
      desc: "Bespoke residential architecture combining timber pergolas, stone, and courtyard living.",
      image: "assets/Arch_002.jpg"
    },
    {
      title: "Boutique Lodge & Spa Resort",
      desc: "Sustainable hospitality masterplan with green roofs, louvers, and wellness pavilions.",
      image: "assets/Arch_003.jpg"
    },
    {
      title: "Ndabakazi Mixed-Use Junction",
      desc: "Integrated urban development spanning commerce, heritage, education, and tourism.",
      image: "assets/Arch_004.jpg"
    }
  ],
  projects: [
    {
      title: "Benmore Gardens House",
      category: "residential",
      label: "Residential • Ext 3",
      image: "assets/Arch_005.jpg",
      summary: "Ground-storey architectural design featuring courtyard pool, timber shading, and functional family zoning."
    },
    {
      title: "Midrand Townhouse Dev.",
      category: "residential",
      label: "Residential • President Park",
      image: "assets/Arch_006.jpg",
      summary: "Multi-unit studio, 1-bedroom, and 2-bedroom apartment blocks with structured parking and clubhouse."
    },
    {
      title: "Naledi Library & Offices",
      category: "civic",
      label: "Civic & Education • Gauteng",
      image: "assets/Arch_007.jpg",
      summary: "Public library, auditorium, and civic office facility designed for community access."
    },
    {
      title: "Spa & Wellness Resort",
      category: "hospitality",
      label: "Hospitality • Hyde Park / Dunkeld",
      image: "assets/Arch_008.jpg",
      summary: "Boutique lodge hotel and wellness retreat with passive ventilation and landscaped voids."
    },
    {
      title: "Mars City Theme Park",
      category: "hospitality",
      label: "Leisure • Witbank",
      image: "assets/Arch_009.jpg",
      summary: "Regional water and adventure park masterplan near Doornpoort Dam."
    },
    {
      title: "Ziyanda Appliances Factory",
      category: "mixed-use",
      label: "Industrial • Midrand",
      image: "assets/Arch_010.jpg",
      summary: "Large-span 6,616 m² warehouse and manufacturing facility with dedicated logistics yards."
    }
  ]
};

// Apply editable logo source
const brandLink = document.getElementById("brandLink");
const headerLogo = document.getElementById("headerLogo");
const footerLogo = document.getElementById("footerLogo");
const customLogo = brandLink.dataset.logoSrc || BONARC_CONFIG.logoSrc;

[headerLogo, footerLogo].filter(Boolean).forEach((img) => {
  img.src = customLogo;
  img.addEventListener("error", () => {
    if (img === headerLogo) brandLink.classList.add("is-fallback");
    img.style.opacity = "0.4";
  });
});

// Dynamic years calculation
const currentYear = new Date().getFullYear();
const yearsEl = document.getElementById("yearsNumber");
if (yearsEl) yearsEl.textContent = Math.max(1, currentYear - BONARC_CONFIG.establishedYear);

// Hero Slider
let slideIndex = 0;
const heroBg = document.getElementById("heroBg");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const slideCounter = document.getElementById("slideCounter");

function renderSlide(idx) {
  const slides = BONARC_CONFIG.heroSlides;
  slideIndex = (idx + slides.length) % slides.length;
  const current = slides[slideIndex];
  heroBg.style.backgroundImage = `url('${current.image}')`;
  heroTitle.textContent = current.title;
  heroDesc.textContent = current.desc;
  slideCounter.innerHTML = `${String(slideIndex + 1).padStart(2, "0")}<span>/ ${String(slides.length).padStart(2, "0")}</span>`;
}

document.getElementById("prevSlide").addEventListener("click", () => renderSlide(slideIndex - 1));
document.getElementById("nextSlide").addEventListener("click", () => renderSlide(slideIndex + 1));
renderSlide(0);

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("section-transitions");
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("main > section").forEach((section) => {
    section.classList.add("section-reveal");
    sectionObserver.observe(section);
  });
}

// Projects Filtering & Modal
const projectsGrid = document.getElementById("projectsGrid");
const modal = document.getElementById("projectModal");

function renderProjects(filter = "all") {
  const list = filter === "all"
    ? BONARC_CONFIG.projects
    : BONARC_CONFIG.projects.filter((p) => p.category === filter);

  projectsGrid.innerHTML = list.map((p, i) => `
    <article class="project-card" data-index="${i}">
      <img src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="project-overlay">
        <div class="project-title">${p.title}</div>
        <div class="project-meta">${p.label}</div>
      </div>
    </article>
  `).join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = list[Number(card.dataset.index)];
      document.getElementById("modalImage").src = item.image;
      document.getElementById("modalImage").alt = item.title;
      document.getElementById("modalTitle").textContent = item.title;
      document.getElementById("modalCategory").textContent = item.label;
      document.getElementById("modalSummary").textContent = item.summary;
      modal.classList.add("open");
    });
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});
renderProjects("all");

document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = (data.get("name") || "").toString().trim();
  const email = (data.get("email") || "").toString().trim();
  const message = (data.get("message") || "").toString().trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please complete Name, Email, and Project scope.";
    return;
  }
  formStatus.textContent = `Thank you, ${name}. Inquiry prepared for archie@bon-arc.co.za — connect your backend/Formspree endpoint to send live.`;
  contactForm.reset();
});
