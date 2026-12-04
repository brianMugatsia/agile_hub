const focusStorageKey = "agile-hub-live-search-focus";

export function initLiveSearch() {
  const forms = [...document.querySelectorAll("form[data-live-search]")];
  const savedFocus = sessionStorage.getItem(focusStorageKey);

  if (savedFocus) {
    sessionStorage.removeItem(focusStorageKey);
    const [inputId, positionText] = savedFocus.split(":");
    const input = forms
      .map((form) => form.elements.namedItem("q"))
      .find((field) => field?.id === inputId);
    if (input) {
      input.focus();
      const position = Number(positionText);
      if (Number.isInteger(position)) input.setSelectionRange(position, position);
    }
  }

  forms.forEach((form) => {
    const input = form.elements.namedItem("q");
    if (!(input instanceof HTMLInputElement)) return;

    if (form.dataset.liveSearchMode === "table") {
      initTableSearch(form, input);
      return;
    }

    let timeout;
    input.addEventListener("input", () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        if (input.id && typeof input.selectionStart === "number") {
          sessionStorage.setItem(
            focusStorageKey,
            `${input.id}:${input.selectionStart}`,
          );
        }
        form.requestSubmit();
      }, 300);
    });

    form.addEventListener("submit", () => window.clearTimeout(timeout));
  });
}

function initTableSearch(form, input) {
  const results = document.querySelector(form.dataset.liveSearchResults);
  if (!results) return;

  let timeout;
  let controller;
  let requestId = 0;

  const searchUrl = () => {
    const url = new URL(window.location.href);
    const formData = new FormData(form);
    for (const key of new Set(formData.keys())) {
      url.searchParams.delete(key);
      for (const value of formData.getAll(key)) {
        if (value) url.searchParams.append(key, value);
      }
    }
    url.searchParams.delete("page");
    return url;
  };

  const syncForm = (url) => {
    for (const control of form.elements) {
      if (!control.name) continue;
      if (control instanceof HTMLInputElement && control.type === "checkbox") {
        control.checked = url.searchParams.getAll(control.name).includes(control.value);
      } else {
        control.value = url.searchParams.get(control.name) || "";
      }
    }
  };

  const updateResults = async (url, historyMode = "replace") => {
    controller?.abort();
    controller = new AbortController();
    const currentRequest = ++requestId;
    results.setAttribute("aria-busy", "true");

    try {
      const response = await fetch(url, {
        headers: { "X-Requested-With": "XMLHttpRequest" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`Search request failed (${response.status})`);

      const html = await response.text();
      if (currentRequest !== requestId) return;
      const parsed = new DOMParser().parseFromString(html, "text/html");
      const updatedResults = parsed.querySelector(form.dataset.liveSearchResults);
      if (updatedResults) {
        results.innerHTML = updatedResults.innerHTML;
      } else if (parsed.title) {
        throw new Error("Search response did not contain the results container");
      } else {
        results.innerHTML = html;
      }
      const countSelector = form.dataset.liveSearchCount;
      if (countSelector) {
        const updatedCount = parsed.querySelector(countSelector);
        const count = document.querySelector(countSelector);
        if (updatedCount && count) count.textContent = updatedCount.textContent;
      }
      window.history[historyMode === "push" ? "pushState" : "replaceState"]({}, "", url);
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Unable to update search results:", error);
      const message = document.createElement("p");
      message.className = "alert alert--danger";
      message.setAttribute("role", "alert");
      message.textContent = "Unable to update results. Please try again.";
      results.prepend(message);
    } finally {
      if (currentRequest === requestId) results.removeAttribute("aria-busy");
    }
  };

  input.addEventListener("input", () => {
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => updateResults(searchUrl()), 300);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.clearTimeout(timeout);
    updateResults(searchUrl());
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link || link.origin !== window.location.origin) return;
    if (results.contains(link) && link.classList.contains("pagination__link")) {
      event.preventDefault();
      updateResults(new URL(link.href), "push");
    } else if (form.contains(link)) {
      event.preventDefault();
      const url = new URL(link.href);
      syncForm(url);
      updateResults(url, "push");
    }
  });

  form.addEventListener("change", (event) => {
    if (event.target !== input) updateResults(searchUrl());
  });

  window.addEventListener("popstate", () => {
    const url = new URL(window.location.href);
    syncForm(url);
    updateResults(url);
  });
}
