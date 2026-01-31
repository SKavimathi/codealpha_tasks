const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const filterBtns = document.querySelectorAll('.filters button');

let currentIndex = 0;
let visibleItems = [...galleryItems];

// OPEN LIGHTBOX
galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = item.querySelector('img').src;
    lightboxCaption.textContent = item.dataset.title;
    currentIndex = visibleItems.indexOf(item);
  });
});

// CLOSE LIGHTBOX
closeBtn.addEventListener('click', () => lightbox.style.display = 'none');

// NAVIGATION
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  const item = visibleItems[currentIndex];
  lightboxImg.src = item.querySelector('img').src;
  lightboxCaption.textContent = item.dataset.title;
});
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  const item = visibleItems[currentIndex];
  lightboxImg.src = item.querySelector('img').src;
  lightboxCaption.textContent = item.dataset.title;
});

// FILTERS
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filters .active').classList.remove('active');
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    visibleItems = [];

    galleryItems.forEach(item => {
      if(filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
        visibleItems.push(item);
      } else {
        item.style.display = 'none';
      }
    });
  });
});
