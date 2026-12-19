(function () {
  async function loadComponent(selector, path) {
    const target = document.querySelector(selector);
    if (!target) return;

    try {
      const response = await fetch(path, { cache: "no-cache" });
      if (!response.ok) {
        throw new Error(`Failed to load ${path}: ${response.status}`);
      }

      const html = await response.text();
      target.innerHTML = html;

      const scripts = Array.from(target.querySelectorAll("script"));
      for (const oldScript of scripts) {
        const newScript = document.createElement("script");
        for (const attr of oldScript.attributes) {
          newScript.setAttribute(attr.name, attr.value);
        }
        if (oldScript.src) {
          await new Promise((resolve, reject) => {
            newScript.onload = resolve;
            newScript.onerror = reject;
            document.body.appendChild(newScript);
          });
        } else {
          newScript.textContent = oldScript.textContent;
          document.body.appendChild(newScript);
        }
        oldScript.remove();
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function loadComponents(list) {
    if (!Array.isArray(list)) return;
    await Promise.all(list.map((item) => loadComponent(item.selector, item.path)));
    document.dispatchEvent(new CustomEvent("zevora:componentsLoaded"));
  }

  window.ZevoraLoader = { loadComponent, loadComponents };
})();
