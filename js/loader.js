/* ==========================================================================
   ZevoraFinance — Modular Component Loader
   File: js/loader.js
   ========================================================================== */

(function () {
  "use strict";

  const componentCache = new Map();

  /**
   * Fetches an HTML component file and caches its text content.
   * @param {string} url - Relative path to the HTML component file
   * @returns {Promise<string>}
   */
  async function fetchComponentHTML(url) {
    if (componentCache.has(url)) {
      return componentCache.get(url);
    }

    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`Failed to load component: ${url} (${response.status})`);
    }

    const html = await response.text();
    componentCache.set(url, html);
    return html;
  }

  /**
   * Loads a single component into a target element by selector or ID.
   * @param {string} targetSelector - CSS selector (e.g. "#slot-navbar")
   * @param {string} componentPath - Path to HTML file (e.g. "components/navbar.html")
   * @param {Function|null} onLoaded - Optional callback after injection
   */
  async function loadComponent(targetSelector, componentPath, onLoaded = null) {
    const container = document.querySelector(targetSelector);
    if (!container) {
      return;
    }

    try {
      const html = await fetchComponentHTML(componentPath);
      container.innerHTML = html;
      container.setAttribute("data-loaded", "true");

      if (typeof onLoaded === "function") {
        onLoaded(container);
      }

      document.dispatchEvent(
        new CustomEvent("component:loaded", {
          detail: { targetSelector, componentPath, container }
        })
      );
    } catch (error) {
      console.error(error);
      container.innerHTML = `
        <div class="component-error" style="padding:12px 16px;border:1px solid #fecaca;background:#fef2f2;color:#991b1b;border-radius:8px;font-size:14px;">
          Component could not be loaded: <code>${componentPath}</code>
        </div>
      `;
    }
  }

  /**
   * Loads multiple component definitions in parallel.
   * Each item: { selector: string, path: string, onLoaded?: Function }
   * @param {Array<Object>} items
   */
  async function loadComponents(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return;
    }

    await Promise.all(
      items.map((item) =>
        loadComponent(item.selector, item.path, item.onLoaded || null)
      )
    );

    document.dispatchEvent(new CustomEvent("components:all-loaded"));
  }

  /**
   * Automatically loads any element having [data-component="path/to/file.html"]
   */
  async function loadDeclaredComponents() {
    const elements = Array.from(document.querySelectorAll("[data-component]"));
    if (elements.length === 0) {
      return;
    }

    const items = elements.map((el, index) => {
      if (!el.id) {
        el.id = `auto-component-${index}`;
      }
      return {
        selector: `#${el.id}`,
        path: el.getAttribute("data-component")
      };
    });

    await loadComponents(items);
  }

  window.ZevoraLoader = {
    loadComponent,
    loadComponents,
    loadDeclaredComponents
  };
})();
