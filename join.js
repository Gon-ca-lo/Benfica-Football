//---------- LOADERS ----------
const slides = document.querySelectorAll('.slide');
const leftBtn = document.querySelector('.success-btn1');
const rightBtn = document.querySelector('.success-btn2');
const indicators = document.querySelector('.loaders');
let currentIndex = 0;
let timer;
const interval = 5000; // 5s autoplay
// Build loaders
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  const fill = document.createElement('div');
  fill.classList.add('fill');
  dot.appendChild(fill);
  indicators.appendChild(dot);
});
const dots = indicators.querySelectorAll('.dot');
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
    dots[i].querySelector('.fill').style.width = "0%";
  });

  // Restart loaders animation
  setTimeout(() => {
    dots[index].querySelector('.fill').style.transitionDuration = interval + "ms";
    dots[index].querySelector('.fill').style.width = "100%";
  }, 50);

  currentIndex = index;
}
function nextSlide() {
  let newIndex = (currentIndex + 1) % slides.length;
  showSlide(newIndex);
  resetTimer();
}
function prevSlide() {
  let newIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(newIndex);
  resetTimer();
}
function resetTimer() {
  clearInterval(timer);
  timer = setInterval(nextSlide, interval);
}
leftBtn.addEventListener('click', prevSlide);
rightBtn.addEventListener('click', nextSlide);
dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); resetTimer(); }));
// Autoplay
resetTimer();

//---------- MODALS ----------
const academyModal = document.getElementById('academy-modal');
const membersModal = document.getElementById('members-modal');
const academyBtn = document.querySelector('.academy-a');
const membersBtn = document.querySelector('.members-a');
const closes = document.querySelectorAll('.modal .close');
// Open
academyBtn.addEventListener('click', (e) => {
  e.preventDefault();
  academyModal.style.display = 'flex';
});
membersBtn.addEventListener('click', (e) => {
  e.preventDefault();
  membersModal.style.display = 'flex';
});
// Close (X buttons)
closes.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal').style.display = 'none';
  });
});
// Close when clicking outside content
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});