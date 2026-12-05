/* Copy buttons: copy the value, show a tick for a moment. */
document.querySelectorAll('[data-copy]').forEach((button) => {
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      return;
    }
    button.setAttribute('data-copied', '');
    clearTimeout(timer);
    timer = setTimeout(() => button.removeAttribute('data-copied'), 1600);
  });
});
