import { renderPosts } from './postList.js';

const viewToggleButtons = document.querySelectorAll('.view-toggle__btn');
const postList = document.querySelector('#postList');

const TOGGLE_BTN_ACTIVE_CLASS = 'view-toggle__btn--active';

function setActiveButton(activeBtn) {
  viewToggleButtons.forEach(btn => {
    btn.classList.remove(TOGGLE_BTN_ACTIVE_CLASS);
  });
  activeBtn.classList.add(TOGGLE_BTN_ACTIVE_CLASS);
}

viewToggleButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (postList.dataset.view === btn.dataset.view) {
      return;
    }

    postList.dataset.view = btn.dataset.view;
    setActiveButton(btn);
    renderPosts();
  })
})
