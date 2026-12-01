document.addEventListener('DOMContentLoaded', () => {
  // 1. Зберігання даних про ОС та браузер у localStorage
  const sysInfo = `${navigator.userAgent} (${navigator.platform || 'Unknown OS'})`;
  localStorage.setItem('system_info', sysInfo);

  const sysInfoDiv = document.getElementById('sys-info');
  if (sysInfoDiv) {
    sysInfoDiv.innerHTML = `<p><b>System Info:</b> ${localStorage.getItem('system_info')}</p>`;
  }

  // 2. Отримання коментарів із сервера (Варіант 22)
  async function loadComments() {
    const container = document.getElementById('comments-container');
    if (!container) return;

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/22/comments');
      const comments = await response.json();
      container.innerHTML = '';

      comments.forEach(comment => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
          <h3>${comment.name}</h3>
          <small class="accent-text">${comment.email}</small>
          <p>${comment.body}</p>
        `;
        container.appendChild(card);
      });
    } catch (error) {
      container.innerHTML = '<p style="color: #ef4444;">Помилка завантаження коментарів.</p>';
      console.error('Error loading comments:', error);
    }
  }
  loadComments();

  // 3. Модальне вікно форми зворотного зв'язку (1 хвилина = 60000 мс)
  const modalOverlay = document.getElementById('modal-overlay');
  const closeModalBtn = document.getElementById('close-modal-btn');

  setTimeout(() => {
    if (modalOverlay) modalOverlay.style.display = 'flex';
  }, 60000);

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      if (modalOverlay) modalOverlay.style.display = 'none';
    });
  }

  // 4. Автоматичне та ручне перемикання теми (07:00–21:00 — світла)
  const themeToggleBtn = document.getElementById('theme-toggle-btn');

  function applyAutoTheme() {
    const currentHour = new Date().getHours();
    if (currentHour >= 7 && currentHour < 21) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }
  applyAutoTheme();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
    });
  }
});