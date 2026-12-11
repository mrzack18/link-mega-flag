const shareBtn = document.getElementById('shareBtn');
const shareFooterBtn = document.getElementById('shareFooterBtn');
const toastEl = document.getElementById('toast');
const yearEl = document.getElementById('year');

let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2400);
}

async function copyPageLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast('✓ Tautan halaman berhasil disalin');
  } catch (e) {
    showToast('Salin manual: ' + window.location.href);
  }
}

async function handleShare() {
  const shareData = {
    title: document.title,
    text: 'Mega Flag — Spesialis Umbul-Umbul Custom',
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
  }

  copyPageLink();
}

if (shareBtn) {
  shareBtn.addEventListener('click', handleShare);
}

if (shareFooterBtn) {
  shareFooterBtn.addEventListener('click', copyPageLink);
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}