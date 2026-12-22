(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // ---------------- Theme ----------------
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio_theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"
      );
    }
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // ---------------- Mobile Nav ----------------
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  navToggle?.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks?.classList.toggle("open");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------------- Render Skills ----------------
  const skillsContainer = document.getElementById("skills-grid");
  if (skillsContainer) {
    skillsContainer.innerHTML = data.skillCategories
      .map(
        (cat) => `
        <article class="card reveal">
          <div class="skill-card-header">
            <div class="skill-icon" aria-hidden="true">${cat.code}</div>
            <h3>${cat.title}</h3>
          </div>
          <p class="skill-desc">${cat.description}</p>
          <ul class="skill-list">
            ${cat.items
              .map(
                (item) => `
                <li class="skill-item">
                  <span>${item.name}</span>
                  <span class="level-pill">${item.level}</span>
                </li>`
              )
              .join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // ---------------- Render & Filter Projects ----------------
  const projectsGrid = document.getElementById("projects-grid");
  const filterGroup = document.getElementById("project-filters");
  let activeCategory = "all";

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered =
      activeCategory === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="card project-card reveal" data-category="${p.category}">
          <div>
            <div class="project-visual">
              <span class="project-domain">${p.domain}</span>
              <strong>${p.title}</strong>
            </div>
            <div class="project-meta-grid">
              <p><strong>Problématique :</strong> ${p.problem}</p>
              <p><strong>Objectif :</strong> ${p.objective}</p>
              <p><strong>Méthodologie :</strong> ${p.methodology}</p>
              <p><strong>Résultats :</strong> ${p.results}</p>
            </div>
            <div class="interests-wrap">
              ${p.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-project="${p.id}">
              Voir le projet
            </button>
            <a class="btn btn-secondary btn-sm" href="${p.github}" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </article>`
      )
      .join("");

    observeReveals();
  }

  filterGroup?.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterGroup.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects();
    });
  });

  renderProjects();

  // ---------------- Project Modal ----------------
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalGithub = document.getElementById("modal-github");
  const modalClose = document.getElementById("modal-close");

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (!trigger) return;
    const project = data.projects.find((p) => p.id === trigger.dataset.openProject);
    if (!project || !modal) return;

    modalTitle.textContent = project.title;
    modalBody.innerHTML = `
      <p><strong>Domaine :</strong> ${project.domain}</p>
      <p style="margin-top:8px;"><strong>Problématique :</strong> ${project.problem}</p>
      <p style="margin-top:8px;"><strong>Objectif :</strong> ${project.objective}</p>
      <p style="margin-top:8px;"><strong>Méthodologie :</strong> ${project.methodology}</p>
      <p style="margin-top:8px;"><strong>Résultats :</strong> ${project.results}</p>
      <p style="margin-top:12px; color: var(--text-muted);">${project.details}</p>
    `;
    modalGithub.href = project.github;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); closeCertModal(); }
  });

  // ---------------- Render Education & Experience ----------------
  const eduContainer = document.getElementById("education-timeline");
  if (eduContainer) {
    eduContainer.innerHTML = data.education
      .map(
        (ed) => `
        <article class="card timeline-item reveal">
          <div class="timeline-period">${ed.period}</div>
          <h3 class="timeline-role">${ed.degree}</h3>
          <div class="timeline-org">${ed.institution}</div>
          <p class="skill-desc" style="margin-bottom:0;">${ed.focus}</p>
        </article>`
      )
      .join("");
  }

  const expContainer = document.getElementById("experience-timeline");
  if (expContainer) {
    expContainer.innerHTML = data.experiences
      .map(
        (ex) => `
        <article class="card timeline-item reveal">
          <div class="timeline-period">${ex.period}</div>
          <h3 class="timeline-role">${ex.role}</h3>
          <div class="timeline-org">${ex.org}</div>
          <p class="skill-desc" style="margin-bottom:0;">${ex.summary}</p>
        </article>`
      )
      .join("");
  }

  // ---------------- Render Python Certificates ----------------
  const certsGrid = document.getElementById("certs-grid");
  const certModal = document.getElementById("cert-modal");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalMeta = document.getElementById("cert-modal-meta");
  const certModalPdf = document.getElementById("cert-modal-pdf");
  const certModalClose = document.getElementById("cert-modal-close");

  if (certsGrid && Array.isArray(data.certifications)) {
    certsGrid.innerHTML = data.certifications
      .map(
        (c, idx) => `
        <article class="card cert-card reveal" style="transition-delay:${Math.min(idx * 60, 360)}ms">
          <div>
            <div class="cert-thumb-wrap">
              <img src="${c.thumb}" alt="Certificat DataCamp ${c.title}" loading="lazy" />
            </div>
            <div class="cert-meta" style="margin-top:12px;">
              <span class="tag">${c.issuer} · ${c.domain}</span>
              <span class="cert-id">${c.credentialId}</span>
            </div>
            <h3 style="margin-top:10px; font-size:1.05rem;">${c.title}</h3>
            <p class="skill-desc" style="margin-top:4px; margin-bottom:0;">
              Délivré le ${c.date} · Durée : ${c.duration}
            </p>
          </div>
          <div class="cert-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-cert="${c.id}">
              Aperçu
            </button>
            <a class="btn btn-secondary btn-sm" href="${c.pdf}" target="_blank" rel="noopener noreferrer">
              PDF officiel
            </a>
          </div>
        </article>`
      )
      .join("");
    observeReveals();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-cert]");
    if (!btn || !certModal) return;
    const cert = data.certifications.find((x) => x.id === btn.dataset.openCert);
    if (!cert) return;
    certModalTitle.textContent = `${cert.title} (${cert.issuer})`;
    certModalImg.src = cert.thumb;
    certModalImg.alt = `Aperçu du certificat ${cert.title}`;
    certModalMeta.textContent = `Identifiant : ${cert.credentialId} · Complété le ${cert.date} · ${cert.duration}`;
    certModalPdf.href = cert.pdf;
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
  });

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
  }
  certModalClose?.addEventListener("click", closeCertModal);
  certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });

  // ---------------- Render & Filter Blog ----------------
  const blogCats = document.getElementById("blog-categories");
  const blogGrid = document.getElementById("blog-grid");
  let activeBlogCat = "Tous";

  function renderBlog() {
    if (!blogGrid) return;
    const posts =
      activeBlogCat === "Tous"
        ? data.blogPosts
        : data.blogPosts.filter((post) => post.category === activeBlogCat);

    blogGrid.innerHTML = posts
      .map(
        (post) => `
        <article class="card reveal">
          <div class="blog-card-meta">
            <span>${post.category}</span>
            <span>${post.date} · ${post.readTime}</span>
          </div>
          <h3 style="font-size:1.08rem; margin-bottom:8px;">${post.title}</h3>
          <p class="skill-desc" style="margin-bottom:0;">${post.excerpt}</p>
        </article>`
      )
      .join("");
    observeReveals();
  }

  if (blogCats) {
    blogCats.innerHTML = data.blogCategories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${cat === "Tous" ? "active" : ""}" data-blog-cat="${cat}">${cat}</button>`
      )
      .join("");

    blogCats.querySelectorAll("[data-blog-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBlogCat = btn.dataset.blogCat;
        blogCats.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBlog();
      });
    });
  }
  renderBlog();

  // ---------------- Contact Form Validation (No Fake Send) ----------------
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim();
    const email = document.getElementById("contact-email")?.value.trim();
    const subject = document.getElementById("contact-subject")?.value.trim();
    const message = document.getElementById("contact-message")?.value.trim();

    if (!name || !email || !subject || !message) {
      showStatus("Veuillez remplir tous les champs obligatoires.", "error");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      showStatus("Veuillez saisir une adresse e-mail valide.", "error");
      return;
    }

    const endpoint = contactForm.dataset.endpoint || "";
    if (!endpoint) {
      showStatus(
        "Champs validés, mais aucun service d'envoi n'est encore configuré (aucun message simulé ni envoyé). Configurez Formspree, Web3Forms ou un backend dans l'attribut data-endpoint.",
        "info"
      );
      return;
    }

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, subject, message })
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        showStatus("Message envoyé avec succès.", "info");
        contactForm.reset();
      })
      .catch(() => {
        showStatus("Échec de l'envoi. Vérifiez la configuration du service d'envoi.", "error");
      });
  });

  function showStatus(msg, type) {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.className = `form-status show ${type}`;
  }

  // ---------------- Scroll Header, Active Link & Back-to-Top ----------------
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 16);
    backToTop?.classList.toggle("visible", y > 420);

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    });

    navLinks?.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.classList.toggle("active", href === `#${currentId}`);
    });
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------------- Scroll Reveal ----------------
  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }
  observeReveals();

})();

/* Animation héro reprise de 2.html */
(() => {
const $=s=>document.querySelector(s), onScroll=()=>{};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon=n=>n==="play"?"▶":"❚❚";
            /* ---------- Canvas héro : réseau neuronal + glyphes statistiques ---------- */
            const canvas = $("#heroCanvas"),
                hero = $("#accueil"),
                animBtn = $("#animToggle");
            const ctx = canvas.getContext("2d");
            let CW = 0,
                CH = 0,
                dpr = 1,
                nodes = [],
                edges = [],
                pulses = [],
                glyphs = [],
                colors = {},
                userPaused = reduced,
                heroVisible = true,
                rafId = null,
                lastT = 0,
                spawnAcc = 0;
            const GLYPHS = ["μ", "σ²", "β̂", "∇J", "R²", "Σ", "x̄", "εᵢ"];

            function refreshCanvasColors() {
                const cs = getComputedStyle(document.documentElement);
                colors = {
                    blue: cs.getPropertyValue("--blue2").trim() || "#53B7FF",
                    violet: cs.getPropertyValue("--violet").trim() || "#8B5CF6",
                    cyan: cs.getPropertyValue("--cyan").trim() || "#38C7E3",
                    green: cs.getPropertyValue("--green").trim() || "#2BD99A",
                    mut: cs.getPropertyValue("--mut").trim() || "#8E9AB8",
                    line: cs.getPropertyValue("--line2").trim() || "rgba(148,170,220,.34)"
                };
            }

            function buildScene() {
                const rect = hero.getBoundingClientRect();
                CW = Math.max(320, rect.width);
                CH = Math.max(420, rect.height);
                dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.round(CW * dpr);
                canvas.height = Math.round(CH * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                const counts = [3, 5, 6, 5, 3],
                    xs = [.12, .31, .5, .69, .88];
                nodes = [];
                edges = [];
                pulses = [];
                counts.forEach((n, li) => {
                    const spacing = Math.min(CH * .115, 62);
                    for (let i = 0; i < n; i++) {
                        nodes.push({
                            l: li,
                            i,
                            x: xs[li] * CW + (Math.random() - .5) * 14,
                            y: CH * .52 + (i - (n - 1) / 2) * spacing,
                            ph: Math.random() * Math.PI * 2
                        });
                    }
                });
                for (let l = 0; l < counts.length - 1; l++) {
                    const A = nodes.filter(n => n.l === l),
                        B = nodes.filter(n => n.l === l + 1);
                    A.forEach(a => B.forEach(b => edges.push({
                        l,
                        a,
                        b
                    })));
                }
                glyphs = GLYPHS.map((g, i) => ({
                    g,
                    x: (0.06 + 0.115 * i) * CW,
                    y: CH * (0.14 + ((i * 37) % 50) / 100 * 0.7),
                    vx: (Math.random() - .5) * 6,
                    vy: (Math.random() - .5) * 5,
                    a: .05 + Math.random() * .05
                }));
            }
            let mouse = {
                x: -9999,
                y: -9999
            };
            hero.addEventListener("pointermove", e => {
                const r = hero.getBoundingClientRect();
                mouse.x = e.clientX - r.left;
                mouse.y = e.clientY - r.top;
            });
            hero.addEventListener("pointerleave", () => {
                mouse.x = -9999;
                mouse.y = -9999;
            });

            function spawnPulse() {
                const first = edges.filter(e => e.l === 0);
                if (first.length) pulses.push({
                    e: first[Math.floor(Math.random() * first.length)],
                    t: 0,
                    sp: .55 + Math.random() * .5
                });
            }

            function drawFrame(dt, time) {
                ctx.clearRect(0, 0, CW, CH);
                ctx.strokeStyle = colors.line;
                ctx.globalAlpha = .14;
                ctx.lineWidth = 1;
                for (let x = 0; x < CW; x += 64) {
                    ctx.beginPath();
                    ctx.moveTo(x, 0);
                    ctx.lineTo(x, CH);
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;
                ctx.font = "15px 'JetBrains Mono',monospace";
                glyphs.forEach(g => {
                    g.x += g.vx * dt;
                    g.y += g.vy * dt;
                    if (g.x < -20) g.x = CW + 20;
                    if (g.x > CW + 20) g.x = -20;
                    if (g.y < -20) g.y = CH + 20;
                    if (g.y > CH + 20) g.y = -20;
                    ctx.globalAlpha = g.a;
                    ctx.fillStyle = colors.mut;
                    ctx.fillText(g.g, g.x, g.y);
                });
                ctx.globalAlpha = 1;
                edges.forEach(e => {
                    ctx.strokeStyle = colors.blue;
                    ctx.globalAlpha = .07;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(e.a.x, e.a.y);
                    ctx.lineTo(e.b.x, e.b.y);
                    ctx.stroke();
                });
                ctx.globalAlpha = 1;
                spawnAcc += dt;
                if (spawnAcc > .32 && pulses.length < 12) {
                    spawnAcc = 0;
                    spawnPulse();
                }
                for (let i = pulses.length - 1; i >= 0; i--) {
                    const p = pulses[i];
                    p.t += dt * p.sp;
                    if (p.t >= 1) {
                        const nexts = edges.filter(e => e.a === p.e.b);
                        if (nexts.length && p.e.l < 3) {
                            p.e = nexts[Math.floor(Math.random() * nexts.length)];
                            p.t = 0;
                        } else {
                            pulses.splice(i, 1);
                            continue;
                        }
                    }
                    const x = p.e.a.x + (p.e.b.x - p.e.a.x) * p.t,
                        y = p.e.a.y + (p.e.b.y - p.e.a.y) * p.t;
                    const col = p.e.l % 2 ? colors.violet : colors.cyan;
                    ctx.globalAlpha = .9;
                    ctx.fillStyle = col;
                    ctx.beginPath();
                    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = .22;
                    ctx.beginPath();
                    ctx.arc(x, y, 6.5, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
                nodes.forEach(n => {
                    const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
                    const near = d < 130;
                    const r = 3.2 + Math.sin(time * .9 + n.ph) * .7 + (near ? 1.6 : 0);
                    const col = [colors.blue, colors.cyan, colors.violet, colors.green, colors.blue][n.l];
                    if (near) {
                        ctx.strokeStyle = col;
                        ctx.globalAlpha = (1 - d / 130) * .5;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                    ctx.globalAlpha = near ? .95 : .7;
                    ctx.fillStyle = col;
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = .16;
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, r + 5, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.globalAlpha = 1;
            }

            function loop(now) {
                rafId = null;
                if (userPaused || !heroVisible || document.hidden) {
                    lastT = 0;
                    return;
                }
                const dt = lastT ? Math.min(.05, (now - lastT) / 1000) : .016;
                lastT = now;
                drawFrame(dt, now / 1000);
                rafId = requestAnimationFrame(loop);
            }

            function startLoop() {
                if (!rafId && !userPaused && heroVisible && !document.hidden) {
                    lastT = 0;
                    rafId = requestAnimationFrame(loop);
                }
            }

            function updateAnimBtn() {
                animBtn.innerHTML = icon(userPaused ? "play" : "pause");
                animBtn.setAttribute("aria-pressed", String(userPaused));
                animBtn.setAttribute("aria-label", userPaused ? "Reprendre l'animation" : "Mettre l'animation en pause");
            }
            animBtn.addEventListener("click", () => {
                userPaused = !userPaused;
                updateAnimBtn();
                if (!userPaused) startLoop();
                else if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            });
            document.addEventListener("visibilitychange", () => {
                if (!document.hidden) startLoop();
            });
            if ("IntersectionObserver" in window) {
                new IntersectionObserver(es => {
                    es.forEach(en => {
                        heroVisible = en.isIntersecting;
                        if (heroVisible) startLoop();
                    });
                }, {
                    threshold: .02
                }).observe(hero);
            }
            let resizeT = null;
            window.addEventListener("resize", () => {
                clearTimeout(resizeT);
                resizeT = setTimeout(() => {
                    buildScene();
                    if (userPaused || reduced) drawFrame(0, 1);
                    onScroll();
                }, 140);
            });
            refreshCanvasColors();
            buildScene();
            updateAnimBtn();
            if (reduced) {
                drawFrame(0, 1);
            } else {
                startLoop();
            }

            new MutationObserver(()=>{refreshCanvasColors();if(userPaused)drawFrame(0,1);}).observe(document.documentElement,{attributeFilter:["data-theme"]});
})();
