/* script.js - Interactividad básica para demo
   Funciones: navbar toggle, modal open/close, accordion, tabs, toast, tooltip minimal, form validation
*/

document.addEventListener('DOMContentLoaded', function () {
  // NAVBAR toggle
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle && navToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
  });

  // MODAL
  const openModalBtn = document.getElementById('openModal');
  const modal = document.getElementById('demoModal');
  const dismissButtons = modal ? modal.querySelectorAll('[data-dismiss="modal"]') : [];

  function showModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    modal.style.opacity = '1';
    modal.style.visibility = 'visible';
  }
  function hideModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    modal.style.opacity = '0';
    modal.style.visibility = 'hidden';
  }
  openModalBtn && openModalBtn.addEventListener('click', showModal);
  dismissButtons.forEach(btn => btn.addEventListener('click', hideModal));
  // click backdrop to close
  modal && modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal__backdrop')) hideModal();
  });

  // TOAST
  const showToastBtn = document.getElementById('showToast');
  const toast = document.getElementById('toast');
  const toastClose = document.getElementById('toastClose');

  function showToast(message = 'Notificación: acción realizada.', ms = 3500) {
    if (!toast) return;
    toast.querySelector('.toast__body').textContent = message;
    toast.hidden = false;
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.hidden = true;
    }, ms);
  }
  showToastBtn && showToastBtn.addEventListener('click', () => showToast('¡Acción completada!'));
  toastClose && toastClose.addEventListener('click', () => { toast.hidden = true; });

  // ACCORDION
  const accordion = document.getElementById('accordionDemo');
  if (accordion) {
    const controls = accordion.querySelectorAll('.accordion__control');
    controls.forEach(ctrl => {
      ctrl.addEventListener('click', () => {
        const expanded = ctrl.getAttribute('aria-expanded') === 'true';
        // close all
        controls.forEach(c => c.setAttribute('aria-expanded', 'false'));
        // open clicked if was closed
        if (!expanded) ctrl.setAttribute('aria-expanded', 'true');
      });
    });
  }

  // TABS
  const tabs = document.getElementById('tabsDemo');
  if (tabs) {
    const tabBtns = tabs.querySelectorAll('.tabs__tab');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.setAttribute('aria-selected', 'false'));
        btn.setAttribute('aria-selected', 'true');
        // hide all content
        const contents = tabs.querySelectorAll('.tabs__content');
        contents.forEach(c => c.hidden = true);
        const active = document.getElementById(selected);
        active && (active.hidden = false);
      });
    });
    // set first selected
    const first = tabs.querySelector('.tabs__tab');
    first && first.click();
  }

  // TOOLTIP: already via CSS [data-tooltip] pseudo-element

  // FORM validation simple
  const form = document.getElementById('demoForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = form.querySelector('[name="nombre"]');
      const checkbox = form.querySelector('[name="acepto"]');
      if (!nombre.value.trim()) {
        showToast('Por favor ingresa tu nombre.');
        nombre.focus();
        return;
      }
      if (!checkbox.checked) {
        showToast('Debes aceptar términos.');
        return;
      }
      // simulación de envío
      showToast('Formulario enviado correctamente.', 3000);
      form.reset();
    });
  }

  // small accessibility enhancements: close modal with ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.getAttribute('aria-hidden') === 'false') hideModal();
      if (navList && navList.classList.contains('show')) navList.classList.remove('show');
    }
  });
});