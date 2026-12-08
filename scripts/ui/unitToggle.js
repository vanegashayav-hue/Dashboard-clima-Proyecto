export function renderUnit(unit) {
  document.querySelectorAll('#unit-toggle button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.unit === unit));
  });
}