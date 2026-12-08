'use strict';

// Progressive enhancement: the complete briefing and every source are in HTML.
(() => {
  const controls = document.querySelector('.evidence-controls');
  const claims = [...document.querySelectorAll('.claim')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#claim-search');
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('.empty-state');
  let activeFilter = 'all';

  const updateClaims = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    claims.forEach(claim => {
      const matches = (activeFilter === 'all' || claim.dataset.kind === activeFilter) &&
        claim.textContent.toLocaleLowerCase().includes(query);
      claim.hidden = !matches;
      if (matches) visible += 1;
    });
    count.textContent = `${visible} of ${claims.length} claims shown`;
    empty.hidden = visible !== 0;
  };

  const setFilter = name => {
    activeFilter = name;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === name)));
    updateClaims();
  };

  controls.hidden = false;
  count.hidden = false;
  filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  search.addEventListener('input', updateClaims);
  document.querySelector('[data-reset]').addEventListener('click', () => {
    search.value = '';
    setFilter('all');
    search.focus();
  });
  updateClaims();

  // Deep links reveal claims and any enclosing history or regional disclosures.
  const revealHash = () => {
    let target;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (!target) return;
    if (target.classList.contains('claim')) {
      search.value = '';
      setFilter('all');
      target.open = true;
    }
    for (let element = target; element; element = element.parentElement) {
      if (element.tagName === 'DETAILS') element.open = true;
    }
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  };
  window.addEventListener('hashchange', revealHash);
  revealHash();

  const shareButton = document.querySelector('[data-share]');
  const toast = document.querySelector('#share-status');
  const shareDialog = document.querySelector('#share-dialog');
  const shareUrl = document.querySelector('#share-url');
  const publicUrl = 'https://pwnedby.ai/';
  let toastTimer;

  shareButton.hidden = false;
  shareButton.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(publicUrl);
      clearTimeout(toastTimer);
      toast.textContent = 'Briefing link copied';
      toast.hidden = false;
      toastTimer = setTimeout(() => { toast.hidden = true; }, 4000);
    } catch {
      shareUrl.value = publicUrl;
      shareDialog.showModal();
      shareUrl.focus();
      shareUrl.select();
    }
  });
  shareDialog.addEventListener('click', event => {
    if (event.target === shareDialog) {
      const rect = shareDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) shareDialog.close();
    }
  });

  const printButton = document.querySelector('[data-print]');
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
  let savedPrintState = null;
  window.addEventListener('beforeprint', () => {
    if (savedPrintState) return;
    savedPrintState = [...document.querySelectorAll('details')].map(element => ({ element, open: element.open, hidden: element.hidden }));
    savedPrintState.forEach(({ element }) => { element.open = true; element.hidden = false; });
  });
  window.addEventListener('afterprint', () => {
    if (!savedPrintState) return;
    savedPrintState.forEach(({ element, open, hidden }) => { element.open = open; element.hidden = hidden; });
    savedPrintState = null;
  });

  const progress = document.querySelector('.reading-progress span');
  const navLinks = [...document.querySelectorAll('.site-nav a')];
  let scrollPending = false;
  const updateReading = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0}%`;
    let activeId = '';
    navLinks.forEach(link => {
      const section = document.getElementById(link.hash.slice(1));
      if (section && section.getBoundingClientRect().top <= 170) activeId = link.hash;
    });
    navLinks.forEach(link => {
      if (link.hash === activeId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollPending = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateReading); }
  }, { passive: true });
  window.addEventListener('resize', updateReading);
  updateReading();
})();
