const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeMenu();
});

document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  const service = link.dataset.whatsapp;
  const message = service
    ? `Olá! Gostaria de saber mais sobre ${service} na Vivence SPA e consultar os horários disponíveis.`
    : 'Olá! Gostaria de conhecer os atendimentos da Vivence SPA e agendar um horário.';
  link.href = `https://wa.me/5585988340955?text=${encodeURIComponent(message)}`;
});

const filters = document.querySelectorAll('[data-filter]');
const services = document.querySelectorAll('[data-category]');
const filterStatus = document.querySelector('#filter-status');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    let visibleCount = 0;
    services.forEach((service) => {
      const visible = category === 'all' || service.dataset.category === category;
      service.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    filterStatus.textContent = `${visibleCount} opções de atendimento exibidas.`;
  });
});
