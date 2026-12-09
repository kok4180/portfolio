const viewer = document.querySelector('#card-viewer');
const cards = Array.from(document.querySelectorAll('.card-news-page button'));
const enlargedImage = viewer.querySelector('img');
const pageStatus = viewer.querySelector('[role="status"]');
let activePage = 0;

function showPage(index) {
  activePage = (index + cards.length) % cards.length;
  const thumbnail = cards[activePage].querySelector('img');
  enlargedImage.src = thumbnail.src;
  enlargedImage.alt = thumbnail.alt;
  pageStatus.textContent = `${activePage + 1} / ${cards.length}`;
}

cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    showPage(index);
    viewer.showModal();
  });
});

viewer.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => {
    showPage(activePage + Number(button.dataset.step));
  });
});

viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPage(activePage + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

viewer.addEventListener('click', (event) => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    viewer.close();
  }
});
