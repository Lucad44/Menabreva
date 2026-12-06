/* Menabreva — the only global JS: mobile menu + scroll reveals. ~1 KB. */

// Mobile menu (<dialog>)
const menu = document.getElementById('menu') as HTMLDialogElement | null;
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
if (menu && openBtn) {
  const close = () => menu.close();
  openBtn.addEventListener('click', () => {
    menu.showModal();
    openBtn.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => {
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.focus();
  });
  menu.querySelector('[data-menu-close]')?.addEventListener('click', close);
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  menu.addEventListener('click', (e) => { if (e.target === menu) close(); });
  matchMedia('(min-width: 1100px)').addEventListener('change', (e) => { if (e.matches && menu.open) close(); });
}

// Scroll reveal: elements are visible by default; hidden only when JS runs and motion is allowed.
const els = document.querySelectorAll<HTMLElement>('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));
} else {
  els.forEach((el) => el.classList.add('is-in'));
}
