(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle.addEventListener('click', () => {
    const opened = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  const slides = [
    {src:'assets/tarjeta-1.webp', alt:'Tarjeta 1 de 6: cómo supieron que el aviso era falso'},
    {src:'assets/tarjeta-2.webp', alt:'Tarjeta 2 de 6: mensaje reenviado sin enlace oficial'},
    {src:'assets/tarjeta-3.webp', alt:'Tarjeta 3 de 6: errores en la fecha y el formato'},
    {src:'assets/tarjeta-4.webp', alt:'Tarjeta 4 de 6: revisión en canales oficiales'},
    {src:'assets/tarjeta-5.webp', alt:'Tarjeta 5 de 6: aviso claro al grupo'},
    {src:'assets/tarjeta-6.webp', alt:'Tarjeta 6 de 6: cierre y llamado a verificar'}
  ];
  let current = 0;
  const image = document.getElementById('slideImage');
  const caption = document.getElementById('slideCaption');
  const dots = [...document.querySelectorAll('.dot')];

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    image.src = slides[current].src;
    image.alt = slides[current].alt;
    caption.textContent = `Tarjeta ${current + 1} de ${slides.length}`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-pressed', String(i === current));
    });
  }
  document.getElementById('prevSlide').addEventListener('click', () => showSlide(current - 1));
  document.getElementById('nextSlide').addEventListener('click', () => showSlide(current + 1));
  dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide))));
  showSlide(0);
})();