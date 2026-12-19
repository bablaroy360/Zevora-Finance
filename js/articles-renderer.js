/* ==========================================================================
   ZevoraFinance — Dynamic Articles Renderer
   File: js/articles-renderer.js
   ========================================================================== */

(function () {
  "use strict";

  async function fetchArticlesData() {
    try {
      const response = await fetch("data/articles.json", { cache: "no-cache" });
      if (!response.ok) {
        throw new Error(`Failed to fetch articles.json (${response.status})`);
      }
      const data = await response.json();
      return Array.isArray(data.articles) ? data.articles : [];
    } catch (error) {
      console.error("ZevoraArticles:", error);
      return [];
    }
  }

  function renderLatestArticles(articles) {
    const container = document.querySelector('[data-placement="latest"]');
    if (!container) return;

    const latest = articles.filter(
      (item) => Array.isArray(item.placements) && item.placements.includes("latest")
    );
    if (latest.length === 0) return;

    container.innerHTML = latest
      .map(
        (article) => `
        <article class="latest-article-item">
          <div class="latest-article-thumb" aria-hidden="true">${article.icon || "📈"}</div>
          <div class="latest-article-content">
            <div class="latest-article-meta">
              <span class="latest-cat">${article.category}</span>
              <span>•</span>
              <time datetime="${article.date}">${article.displayDate}</time>
              <span>•</span>
              <span>${article.readTime}</span>
            </div>
            <h3 class="latest-article-title">
              <a href="article.html?id=${encodeURIComponent(article.id)}">${article.title}</a>
            </h3>
            <p class="latest-article-excerpt">${article.excerpt}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderPopularArticles(articles) {
    const container = document.querySelector('[data-placement="popular"]');
    if (!container) return;

    const popular = articles.filter(
      (item) => Array.isArray(item.placements) && item.placements.includes("popular")
    );
    if (popular.length === 0) return;

    container.innerHTML = popular
      .slice(0, 4)
      .map((article, index) => {
        const rank = String(index + 1).padStart(2, "0");
        return `
          <li class="popular-article-item">
            <span class="popular-rank" aria-hidden="true">${rank}</span>
            <div class="popular-article-body">
              <a href="article.html?id=${encodeURIComponent(article.id)}" class="popular-article-title">
                ${article.title}
              </a>
              <span class="popular-article-meta">${article.category} • ${article.readTime}</span>
            </div>
          </li>
        `;
      })
      .join("");
  }

  async function initArticles() {
    const articles = await fetchArticlesData();
    if (articles.length === 0) return;

    renderLatestArticles(articles);
    renderPopularArticles(articles);
  }

  document.addEventListener("components:all-loaded", initArticles);
  window.ZevoraArticles = { initArticles, fetchArticlesData };
})();
