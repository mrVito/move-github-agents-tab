function moveAgentsTab() {
  const agentsLinks = document.querySelectorAll('a[href*="/agents"]');

  agentsLinks.forEach((link) => {
    const textEl = link.querySelector('[data-content="Agents"]');

    if (textEl == null) {
      return;
    }

    const li = link.closest('li');

    if (li == null) {
      return
    };

    if (li.getAttribute('data-moved') === 'true') {
      return;
    }

    const nextSibling = li.nextElementSibling;

    if (nextSibling == null) {
      return;
    };

    nextSibling.insertAdjacentElement('afterend', li);
    li.setAttribute('data-moved', 'true');
  });
}

moveAgentsTab();

// GitHub uses Turbo / Pjax for navigation, so we also observe DOM mutations
// to catch tab re-renders when navigating between repos without a full reload
const observer = new MutationObserver(() => {
  moveAgentsTab();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
