// Small interaction polish for the NFS II SE landing page.
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.download-btn');
  if (button) {
    button.addEventListener('click', () => {
      button.classList.add('clicked');
      window.setTimeout(() => button.classList.remove('clicked'), 450);
    });
  }
});
