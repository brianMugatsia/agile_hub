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
