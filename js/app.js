// BADSON.US Archive

document.getElementById("current-year").textContent = new Date().getFullYear();

// Navigation behavior
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll(".page-section")];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === `#${entry.target.id}`
      );
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));

// Display collections saved by the Admin page
function displayCollections() {
  const container = document.getElementById("collection-list");
  const count = document.getElementById("collection-count");

  if (!container || !count) return;

  const collections = JSON.parse(
    localStorage.getItem("badsonArchiveCollections") || "[]"
  );

  count.textContent = `${collections.length} ENTRIES`;

  if (collections.length === 0) {
    container.innerHTML = '<div class="empty-panel"><p>NO COLLECTIONS ADDED</p></div>';
    return;
  }

  container.innerHTML = collections.map((collection) => `
    <article class="collection-card">
      ${collection.cover ? `
        <img class="collection-cover" src="${collection.cover}" alt="">
      ` : ""}
      <div class="collection-info">
        <p class="eyebrow">${escapeHTML(collection.season || "")}</p>
        <h3>${escapeHTML(collection.name)}</h3>
        <p>${escapeHTML(collection.description || "")}</p>
      </div>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

displayCollections();
