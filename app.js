let skillsData = {};
let activeCategory = "programming_languages";

fetch("data.json")
  .then(res => res.json())
  .then(siteData => {
    renderHero(siteData.personal_info);
    skillsData = siteData.skills;
    renderSkills(activeCategory);
    setupSkillTabs();
    renderExperience(siteData.work_experience);
    renderInternships(siteData.training_internship);
    // renderProjects(siteData.projects);
    renderEducation(siteData.education);
    renderCertifications(siteData.certifications_courses);
  })
  .catch(err => console.error("Error loading data.json:", err));

/* ---------------- Hero ---------------- */
function renderHero(info) {
  document.getElementById("heroName").textContent = info.name;
  document.getElementById("heroRole").textContent = info.role;
  document.getElementById("profileImage").src = info.profile_image;

  document.getElementById("resumeBtn").href = info.resume;
  document.getElementById("githubBtn").href = info.github;
  document.getElementById("certificatesBtn").href = info.certificates_folder;
}

/* ---------------- Skills (Tabs + Bars) ---------------- */
function renderSkills(category) {
  const container = document.getElementById("skillsContainer");
  container.innerHTML = "";

  if (!skillsData[category]) {
    container.innerHTML =
      `<p class="text-gray-400 text-center">No skills found for ${category}</p>`;
    return;
  }

  skillsData[category].forEach(skill => {
    const item = document.createElement("div");
    item.className = "skill-item";

    item.innerHTML = `
      <div class="skill-name">
        <span>${skill.name}</span>
        <span class="skill-percent">0%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-bar-fill" data-progress="${skill.level}"></div>
      </div>
    `;

    container.appendChild(item);
  });

  animateSkills(container);
}

function setupSkillTabs() {
  const tabs = document.querySelectorAll(".skill-tab");
  const container = document.getElementById("skillsContainer");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const category = tab.dataset.category;

      gsap.to(container, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          renderSkills(category);
          gsap.fromTo(container, { opacity: 0 }, { opacity: 1, duration: 0.4 });
        }
      });
    });
  });
}

function animateSkills(container) {
  const bars = container.querySelectorAll(".skill-bar-fill");
  const percents = container.querySelectorAll(".skill-percent");

  bars.forEach((bar, i) => {
    const target = parseInt(bar.dataset.progress, 10);

    // Animate bar width
    gsap.to(bar, {
      width: `${target}%`,
      duration: 1.2,
      ease: "power2.out",
      delay: i * 0.1
    });

    // Animate percentage counter
    let counter = { val: 0 };
    gsap.to(counter, {
      val: target,
      duration: 1.2,
      delay: i * 0.1,
      ease: "power2.out",
      onUpdate: () => {
        percents[i].textContent = Math.round(counter.val) + "%";
      }
    });
  });
}

/* ---------------- Work Experience ---------------- */
function renderExperience(experience) {
  const container = document.getElementById("experienceContainer");
  container.innerHTML = "";

  experience.forEach(job => {
    const card = document.createElement("div");
    card.className =
      "p-6 mb-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700 shadow-lg hover:shadow-blue-500/50 transition-all duration-300";

    card.innerHTML = `
      <h3 class="text-xl font-bold text-cyan-400">${job.role}</h3>
      <p class="text-gray-300">${job.company} | ${job.duration}</p>
      <h4 class="mt-2 font-semibold">${job.project.title}</h4>
      <p class="text-gray-400">${job.project.description}</p>
      <p class="mt-2 text-sm text-gray-500"><strong>Impact:</strong> ${job.project.impact}</p>
      <p class="text-sm text-gray-500"><strong>Tech:</strong> ${job.project.tech_stack.join(", ")}</p>
    `;

    container.appendChild(card);
  });
}

/* ---------------- Training/Internship ---------------- */
function renderInternships(internships) {
  const container = document.getElementById("internshipContainer");
  container.innerHTML = "";

  internships.forEach(intern => {
    const card = document.createElement("div");
    card.className =
      "p-6 mb-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700 shadow-lg hover:shadow-purple-500/50 transition-all duration-300";

    card.innerHTML = `
      <h3 class="text-xl font-bold text-purple-400">${intern.role}</h3>
      <p class="text-gray-300">${intern.organization} | ${intern.duration}</p>
      <h4 class="mt-2 font-semibold">${intern.project.title}</h4>
      <p class="text-gray-400">${intern.project.description}</p>
      <p class="mt-2 text-sm text-gray-500"><strong>Impact:</strong> ${intern.project.impact}</p>
    `;

    container.appendChild(card);
  });
}

/* ---------------- Projects ---------------- */
// function renderProjects(projects) {
//   const container = document.getElementById("projectsContainer");
//   container.innerHTML = "";

//   projects.forEach(project => {
//     const card = document.createElement("div");
//     card.className =
//       "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300";

//     card.innerHTML = `
//       <img src="${project.image}" alt="${project.title}" class="w-full h-40 object-cover">
//       <div class="p-4">
//         <h3 class="text-lg font-semibold text-cyan-400">${project.title}</h3>
//         <p class="text-gray-400">${project.description}</p>
//         <div class="mt-2 flex gap-4">
//           <a href="${project.live}" target="_blank" class="text-cyan-400 hover:text-cyan-300">Live</a>
//           <a href="${project.repo}" target="_blank" class="text-cyan-400 hover:text-cyan-300">Repo</a>
//         </div>
//       </div>
//     `;

//     container.appendChild(card);
//   });
// }

/* ---------------- Education ---------------- */
function renderEducation(education) {
  const container = document.getElementById("educationContainer");
  container.innerHTML = "";

  education.forEach(edu => {
    const card = document.createElement("div");
    card.className =
      "p-6 mb-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700 shadow-lg hover:shadow-green-500/50 transition-all duration-300";

    card.innerHTML = `
      <h3 class="text-xl font-bold text-green-400">${edu.degree}</h3>
      <p class="text-gray-300">${edu.institution} | ${edu.duration}</p>
    `;

    container.appendChild(card);
  });
}

/* ---------------- Certifications ---------------- */
function renderCertifications(certs) {
  const container = document.getElementById("certificationsContainer");
  container.innerHTML = "";

  addCertGroup(container, "Courses & Certifications", certs.courses_certifications, "blue");
  addCertGroup(container, "Training & Internship Certificates", certs.training_internship_certificates, "purple");
  addCertGroup(container, "Hackathons & Competitions", certs.hackathons_competitions, "pink");
}

function addCertGroup(container, title, items, color) {
  if (!items) return;

  const group = document.createElement("div");
  group.className = "mb-8";

  const heading = document.createElement("h2");
  heading.className = `text-2xl font-bold text-${color}-400 mb-4`;
  heading.textContent = title;
  group.appendChild(heading);

  const grid = document.createElement("div");
  grid.className = "grid md:grid-cols-2 gap-4";

  items.forEach(cert => {
    const card = document.createElement("div");
    card.className =
      "p-4 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg shadow-md hover:shadow-cyan-500/50 transition-all duration-300";

    card.innerHTML = `
      <h3 class="text-lg font-semibold text-cyan-400">${cert.title}</h3>
      <p class="text-gray-300">${cert.provider}</p>
      ${cert.duration ? `<p class="text-gray-400">${cert.duration}</p>` : ""}
      <p class="text-sm text-gray-500">${cert.year}</p>
    `;

    grid.appendChild(card);
  });

  group.appendChild(grid);
  container.appendChild(group);
}

// app.js (projects focused updates + hookup)
// NOTE: keep this alongside your other render functions; this file only adds projects features
fetch("data.json")
  .then(r => r.json())
  .then(data => {
    // keep projects globally available
    window._siteProjects = data.projects || [];

    // render homepage featured carousel if present
    if (document.getElementById("carouselTrack")) {
      renderFeaturedCarousel(window._siteProjects);
    }

    // render full projects page if loaded
    if (document.getElementById("allProjectsGrid")) {
      renderProjectsPage(window._siteProjects);
    }
  })
  .catch(err => console.error("Error loading data.json:", err));

/* ---------------- Helper: create project card element ---------------- */
function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "proj-card";

  // image (optional)
  const hasImg = project.image && project.image.trim() !== "" && !project.image.trim().startsWith("#");
  if (hasImg) {
    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = project.image;
    img.alt = project.title || "Project image";
    card.appendChild(img);
  }

  // body
  const body = document.createElement("div");
  body.className = "proj-body";

  const title = document.createElement("div");
  title.className = "proj-title";
  title.textContent = project.title || "Untitled";

  const desc = document.createElement("div");
  desc.className = "proj-desc";
  desc.textContent = project.description || "";

  const actions = document.createElement("div");
  actions.className = "proj-actions";

  // Buttons logic: Live, Repo / Private Repo, Watch Demo (demo_video), Case Study (case_study or case_study_pdf)
  if (project.live && project.live.trim() && project.live.trim() !== "#") {
    const aLive = document.createElement("a");
    aLive.className = "proj-btn";
    aLive.href = project.live;
    aLive.target = "_blank";
    aLive.rel = "noopener";
    aLive.textContent = "Live";
    actions.appendChild(aLive);
  }

  // Repo: if missing or '#' -> Private Repo disabled
  if (project.repo && project.repo.trim() && project.repo.trim() !== "#") {
    const aRepo = document.createElement("a");
    aRepo.className = "proj-btn";
    aRepo.href = project.repo;
    aRepo.target = "_blank";
    aRepo.rel = "noopener";
    aRepo.textContent = "Repo";
    actions.appendChild(aRepo);
  } else {
    const spanPriv = document.createElement("span");
    spanPriv.className = "proj-btn disabled";
    spanPriv.textContent = "Private Repo";
    actions.appendChild(spanPriv);
  }

  // demo_video
  if (project.demo_video && project.demo_video.trim()) {
    const aDemo = document.createElement("a");
    aDemo.className = "proj-btn";
    aDemo.href = project.demo_video;
    aDemo.target = "_blank";
    aDemo.rel = "noopener";
    aDemo.textContent = "Watch Demo";
    actions.appendChild(aDemo);
  }

  // case_study or case_study_pdf
  if (project.case_study && project.case_study.trim()) {
    const aCase = document.createElement("a");
    aCase.className = "proj-btn";
    aCase.href = project.case_study;
    aCase.target = "_blank";
    aCase.rel = "noopener";
    aCase.textContent = "Case Study";
    actions.appendChild(aCase);
  } else if (project.case_study_pdf && project.case_study_pdf.trim()) {
    const aCase = document.createElement("a");
    aCase.className = "proj-btn";
    aCase.href = project.case_study_pdf;
    aCase.target = "_blank";
    aCase.rel = "noopener";
    aCase.textContent = "Case Study";
    actions.appendChild(aCase);
  }

  body.appendChild(title);
  body.appendChild(desc);
  body.appendChild(actions);
  card.appendChild(body);

  return card;
}

/* ---------------- Featured Carousel (homepage) ---------------- */
function renderFeaturedCarousel(allProjects) {
  // choose featured: pick first N projects that are not hidden; prefer projects with images
  const featured = selectFeatured(allProjects, 12); // pool of up to 12 to cycle

  const track = document.getElementById("carouselTrack");
  track.innerHTML = "";

  // create cards and append
  featured.forEach(proj => {
    const el = createProjectCard(proj);
    // tag dataset for filter/category if needed
    el.dataset.category = (proj.category || proj.type || proj.company || "personal").toString();
    track.appendChild(el);
  });

  // CAROUSEL logic
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");

  let index = 0;
  let slidesToShow = computeSlidesToShow();
  let cardWidth = 0;

  function layout() {
    slidesToShow = computeSlidesToShow();
    // each card width = (viewportWidth - gaps)/slidesToShow
    const viewport = track.parentElement.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 18;
    cardWidth = (viewport - gap * (slidesToShow - 1)) / slidesToShow;
    // set each card's flex basis
    track.querySelectorAll(".proj-card").forEach(card => {
      card.style.minWidth = `${Math.round(cardWidth)}px`;
      card.style.maxWidth = `${Math.round(cardWidth)}px`;
    });
    moveTo(index, false);
  }

  function computeSlidesToShow() {
    const w = window.innerWidth;
    if (w >= 1150) return 4;
    if (w >= 900) return 3;
    if (w >= 600) return 2;
    return 1;
  }

  function moveTo(i, animate = true) {
    // clamp index
    const maxIndex = Math.max(0, featured.length - slidesToShow);
    index = Math.max(0, Math.min(i, maxIndex));
    const x = -(index * (cardWidth + (parseFloat(getComputedStyle(track).gap) || 18)));
    if (animate) {
      gsap.to(track, { x: x, duration: 0.6, ease: "power3.out" });
    } else {
      gsap.set(track, { x: x });
    }
  }

  prevBtn.onclick = () => moveTo(index - 1);
  nextBtn.onclick = () => moveTo(index + 1);

  // keyboard accessibility
  prevBtn.addEventListener("keydown", e => { if (e.key === "Enter") moveTo(index - 1); });
  nextBtn.addEventListener("keydown", e => { if (e.key === "Enter") moveTo(index + 1); });

  // responsive layout on resize
  window.addEventListener("resize", () => {
    layout();
  });

  // initial layout
  // wait a tick to ensure CSS applied
  setTimeout(layout, 50);
}

/* Choose featured projects: prefer ones with images and non-empty details.
   Return up to limit array (cyclic selection if less than limit). */
function selectFeatured(all, limit = 8) {
  if (!Array.isArray(all) || all.length === 0) return [];
  // prioritize projects with images (non-empty and not '#')
  const withImg = all.filter(p => p.image && p.image.trim() && !p.image.trim().startsWith("#"));
  const withoutImg = all.filter(p => !withImg.includes(p));
  const combined = withImg.concat(withoutImg);
  return combined.slice(0, Math.min(limit, combined.length));
}

/* ---------------- Projects Page (grid + filters) ---------------- */
function renderProjectsPage(allProjects) {
  const grid = document.getElementById("allProjectsGrid");
  const filtersWrap = document.getElementById("projectsFilters");

  // derive categories from projects (category, type, company)
  const cats = new Set();
  allProjects.forEach(p => {
    if (p.category) cats.add(p.category);
    if (p.type) cats.add(p.type);
    if (p.company) cats.add(p.company);
  });
  // make base filters
  const baseFilters = ["All", ...Array.from(cats)];
  filtersWrap.innerHTML = "";
  baseFilters.forEach(f => {
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.textContent = f;
    btn.dataset.filter = f;
    if (f === "All") btn.classList.add("active");
    filtersWrap.appendChild(btn);
    btn.addEventListener("click", () => {
      filtersWrap.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(f);
    });
  });

  // initial render
  function applyFilter(filter) {
    grid.innerHTML = "";
    let list = allProjects.slice();
    if (filter !== "All") {
      list = list.filter(p => {
        const fields = [p.category, p.type, p.company].map(x => (x || "").toString().toLowerCase());
        return fields.some(v => v && v === filter.toString().toLowerCase());
      });
    }

    if (list.length === 0) {
      grid.innerHTML = `<div class="text-gray-400 col-span-full">No projects found for "${filter}".</div>`;
      return;
    }

    // append cards
    list.forEach(p => {
      const card = createProjectCard(p);
      grid.appendChild(card);
      // small reveal animation
      gsap.from(card, { y: 10, autoAlpha: 0, duration: 0.5, ease: "power2.out", stagger: 0.03 });
    });
  }

  // initial call
  applyFilter("All");
}

// /* ---------------- THEME TOGGLE ---------------- */
// const toggleBtn = document.getElementById("themeToggle");
// if (toggleBtn) {
//   toggleBtn.addEventListener("click", () => {
//     document.body.classList.toggle("light-mode");

//     // Save preference
//     if (document.body.classList.contains("light-mode")) {
//       localStorage.setItem("theme", "light");
//     } else {
//       localStorage.setItem("theme", "dark");
//     }
//   });

//   // Load preference on page load
//   const savedTheme = localStorage.getItem("theme");
//   if (savedTheme === "light") {
//     document.body.classList.add("light-mode");
//   }
// }
