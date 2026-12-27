
const DEFAULT_DATA = {
  name: "Atharv",
  role: "Student • Learner • Creator",
  intro: "I’m curious about the world, excited to learn new things, and always working on becoming better.",
  location: "India",
  about: "I’m Atharv. This is where I’ll share a little about myself, the things I enjoy, what I’m learning, and the projects I’m proud of.",
  factOne: "Curious by nature",
  factTwo: "Always exploring",
  factThree: "Learning every day",
  skills: ["Technology", "Creativity", "Problem solving", "Teamwork"],
  email: "hello@example.com",
  projects: [
    {
      title: "My first project",
      description: "A short description of something I have created or worked on.",
      category: "PROJECT 01",
      symbol: "✳",
      link: ""
    },
    {
      title: "A creative experiment",
      description: "Introduce another project, hobby or achievement.",
      category: "PROJECT 02",
      symbol: "↗",
      link: ""
    }
  ]
};

// =================================
// ADMIN LOGIN SETTINGS
// =================================

const ADMIN_USERNAME = "atharv";
const ADMIN_PASSWORD = "Atharv@123";

let isLoggedIn = false;

// =================================
// PORTFOLIO DATA
// =================================

let portfolio = loadData();

const $ = (selector) => document.querySelector(selector);

function loadData() {
  try {
    const saved = localStorage.getItem("atharvPortfolio");

    return saved
      ? { ...DEFAULT_DATA, ...JSON.parse(saved) }
      : structuredClone(DEFAULT_DATA);

  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData() {
  localStorage.setItem(
    "atharvPortfolio",
    JSON.stringify(portfolio)
  );
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

// =================================
// RENDER PORTFOLIO
// =================================

function render() {

  $("#heroName").textContent = portfolio.name || "Atharv";
  $("#heroRole").textContent = portfolio.role || "";
  $("#heroIntro").textContent = portfolio.intro || "";
  $("#heroLocation").textContent = portfolio.location || "";
  $("#aboutText").textContent = portfolio.about || "";

  $("#factOneLabel").textContent = portfolio.factOne || "";
  $("#factTwoLabel").textContent = portfolio.factTwo || "";
  $("#factThreeLabel").textContent = portfolio.factThree || "";

  // Keep the monogram element in HTML even when hidden.
  const monogram = $("#monogram");

  if (monogram) {
    monogram.innerHTML =
      safeText((portfolio.name || "A").trim().charAt(0).toUpperCase()) +
      "<span>.</span>";
  }

  $("#emailLink").textContent =
    (portfolio.email || "Add your email") + " ↗";

  $("#emailLink").href = portfolio.email
    ? "mailto:" + portfolio.email
    : "#contact";

  // Skills

  $("#skillsList").innerHTML =
    (portfolio.skills || []).map((skill, i) => `
      <div class="skill-chip">
        <span>${String(i + 1).padStart(2, "0")}</span>
        ${safeText(skill.trim())}
      </div>
    `).join("");

  // Projects

  $("#projectsGrid").innerHTML =
    (portfolio.projects || []).map((p, i) => `
      <article class="project-card">

        <div class="project-top">
          <span>${safeText(
            p.category || `PROJECT ${String(i + 1).padStart(2, "0")}`
          )}</span>

          <span class="project-symbol">
            ${safeText(p.symbol || "✳")}
          </span>
        </div>

        <div>
          <h3>${safeText(p.title || "Untitled project")}</h3>

          <p>${safeText(p.description || "")}</p>

          ${p.link ? `
            <a class="project-link"
               href="${safeText(p.link)}"
               target="_blank"
               rel="noopener noreferrer">
               VIEW PROJECT ↗
            </a>
          ` : ""}
        </div>

      </article>
    `).join("");

  $("#year").textContent = new Date().getFullYear();

  observeReveals();
}

// =================================
// LOGIN SYSTEM
// =================================

function loginAdmin() {

  const username = prompt("Enter Admin Username:");

  if (username === null) return false;

  const password = prompt("Enter Admin Password:");

  if (password === null) return false;

  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {

    isLoggedIn = true;

    alert("Login successful! Welcome Atharv.");

    return true;

  } else {

    alert("Incorrect username or password!");

    return false;
  }
}

// =================================
// OPEN EDITOR
// =================================

function openEditor() {

  // Ask for login if not authenticated.

  if (!isLoggedIn) {

    const success = loginAdmin();

    if (!success) return;
  }

  const form = $("#portfolioForm");

  Object.entries(portfolio).forEach(([key, value]) => {

    const field = form.elements.namedItem(key);

    if (
      field &&
      !Array.isArray(value) &&
      key !== "projects"
    ) {
      field.value = value ?? "";
    }

  });

  form.elements.skills.value =
    (portfolio.skills || []).join(", ");

  renderProjectEditor();

  $("#editorOverlay").classList.add("open");

  $("#editorOverlay").setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.style.overflow = "hidden";
}

// =================================
// CLOSE EDITOR / LOGOUT
// =================================

function closeEditor() {

  $("#editorOverlay").classList.remove("open");

  $("#editorOverlay").setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.style.overflow = "";

  // Log out when editor closes.

  isLoggedIn = false;

}

// =================================
// PROJECT EDITOR
// =================================

function renderProjectEditor() {

  $("#projectEditorList").innerHTML =
    (portfolio.projects || []).map((p, i) => `

      <div class="project-edit" data-index="${i}">

        <button type="button"
                class="remove-project"
                aria-label="Remove project">
          Remove ×
        </button>

        <label>
          Project title
          <input data-field="title"
                 value="${safeText(p.title)}"
                 placeholder="Project title">
        </label>

        <label>
          Description
          <textarea data-field="description"
                    rows="3"
                    placeholder="What did you make?">${safeText(p.description)}</textarea>
        </label>

        <label>
          Category
          <input data-field="category"
                 value="${safeText(p.category)}">
        </label>

        <label>
          Symbol / emoji
          <input data-field="symbol"
                 value="${safeText(p.symbol || "✳")}"
                 maxlength="4">
        </label>

        <label>
          Project link
          <input data-field="link"
                 type="url"
                 value="${safeText(p.link || "")}"
                 placeholder="https://...">
        </label>

      </div>

    `).join("");
}

// =================================
// TOAST MESSAGE
// =================================

function showToast(message) {

  const toast = $("#toast");

  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);

}

// =================================
// BUTTON EVENTS
// =================================

$("#editBtn").addEventListener("click", openEditor);

$("#closeEditor").addEventListener("click", closeEditor);

$("#editorOverlay").addEventListener("click", e => {

  if (e.target === $("#editorOverlay")) {
    closeEditor();
  }

});

// =================================
// SAVE PORTFOLIO
// =================================

$("#portfolioForm").addEventListener("submit", e => {

  e.preventDefault();

  // Prevent saving without login.

  if (!isLoggedIn) {
    alert("Please login first!");
    return;
  }

  const form = e.currentTarget;

  [
    "name",
    "role",
    "intro",
    "location",
    "about",
    "factOne",
    "factTwo",
    "factThree",
    "email"
  ].forEach(key => {

    portfolio[key] = form.elements[key].value.trim();

  });

  portfolio.skills = form.elements.skills.value
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  portfolio.projects = [
    ...$("#projectEditorList").querySelectorAll(".project-edit")
  ].map(card => {

    const item = {};

    card.querySelectorAll("[data-field]").forEach(field => {

      item[field.dataset.field] = field.value.trim();

    });

    return item;

  });

  saveData();

  render();

  closeEditor();

  showToast("Portfolio saved successfully!");

});

// =================================
// ADD PROJECT
// =================================

$("#addProjectBtn").addEventListener("click", () => {

  if (!isLoggedIn) return;

  portfolio.projects.push({

    title: "New project",

    description: "Add a description of your project.",

    category: `PROJECT ${String(
      portfolio.projects.length + 1
    ).padStart(2, "0")}`,

    symbol: "✳",

    link: ""

  });

  renderProjectEditor();

});

// =================================
// REMOVE PROJECT
// =================================

$("#projectEditorList").addEventListener("click", e => {

  if (e.target.classList.contains("remove-project")) {

    if (!isLoggedIn) return;

    const card = e.target.closest(".project-edit");

    portfolio.projects.splice(
      Number(card.dataset.index),
      1
    );

    renderProjectEditor();

  }

});

// =================================
// RESET PORTFOLIO
// =================================

$("#resetBtn").addEventListener("click", () => {

  if (!isLoggedIn) return;

  if (confirm(
    "Reset the portfolio to original demo content? Your saved edits will be replaced."
  )) {

    portfolio = structuredClone(DEFAULT_DATA);

    saveData();

    render();

    openEditor();

    showToast("Demo content restored.");

  }

});

// =================================
// THEME SWITCH
// =================================

$("#themeBtn").addEventListener("click", () => {

  document.body.classList.toggle("dark");

});

// =================================
// MOBILE MENU
// =================================

$("#menuBtn").addEventListener("click", () => {

  $("#navLinks").classList.toggle("open");

});

$("#navLinks").querySelectorAll("a").forEach(a => {

  a.addEventListener("click", () => {

    $("#navLinks").classList.remove("open");

  });

});

// =================================
// SCROLL PROGRESS BAR
// =================================

window.addEventListener("scroll", () => {

  const max =
    document.documentElement.scrollHeight -
    window.innerHeight;

  $("#progressBar").style.width =
    (max > 0 ? window.scrollY / max * 100 : 0) + "%";

});

// =================================
// SCROLL ANIMATIONS
// =================================

function observeReveals() {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  document.querySelectorAll(
    ".reveal:not(.visible)"
  ).forEach(el => observer.observe(el));

}

// =================================
// START WEBSITE
// =================================

render();
