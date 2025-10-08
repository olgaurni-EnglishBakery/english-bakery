const carousel = document.querySelector('.carousel');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const cardWidth = carousel.querySelector('.review').offsetWidth + 20; // + gap
let scrollInterval;
function startAutoScroll() {
  scrollInterval = setInterval(() => {
    if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth) {
      carousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  }, 3000);
}
carousel.addEventListener('mouseenter', () => { clearInterval(scrollInterval); });
carousel.addEventListener('mouseleave', () => { startAutoScroll(); });
nextBtn.addEventListener('click', () => { carousel.scrollBy({ left: cardWidth, behavior: 'smooth' }); });
prevBtn.addEventListener('click', () => { carousel.scrollBy({ left: -cardWidth, behavior: 'smooth' }); });
startAutoScroll();
