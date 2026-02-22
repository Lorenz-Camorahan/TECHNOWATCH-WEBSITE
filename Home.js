// ===============================
// Header
// ===============================
let lastScrollY = window.scrollY;
const header = document.querySelector('.header');
const scrollUpThreshold = 4; // only show header if scrolled up by at least 50px

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY) {
    // scrolling down → hide
    header.classList.add('hide');
    header.classList.remove('show');
  } else if (lastScrollY - currentScrollY > scrollUpThreshold) {
    // scrolling up significantly → show
    header.classList.add('show');
    header.classList.remove('hide');
  }

  lastScrollY = currentScrollY;
});












// ===============================
// Load header dynamically
// ===============================
fetch("header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header-container").innerHTML = data;
  });

// ===============================
// Custom Carousel (if still used elsewhere)
// ===============================
let currentIndex = 0;
const slides = document.querySelectorAll('.carousel-item');
const total = slides.length;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  currentIndex = (i + total) % total;
  slides[currentIndex].classList.add('active');
}

document.querySelector('.next')?.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

document.querySelector('.prev')?.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

if (total > 0) {
  // Auto-slide every 5 seconds
  setInterval(() => {
    showSlide(currentIndex + 1);
  }, 5000);
  // Initialize first slide
  showSlide(0);
}

// ===============================
// Swiper Section for Team (Faculty, Officers, Members)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  // Wait until Swiper library is ready
  if (typeof Swiper !== "undefined") {
    const teamSwiper = new Swiper(".teamSwiper", {
      loop: true,
      slidesPerView: 1,
      centeredSlides: true,
      spaceBetween: 20,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  } else {
    console.error("⚠️ Swiper library not loaded. Check your <script src='https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'></script> path.");
  }
});









//FOOTER

document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector(".footer");

    // If footer is already on screen (page is short), show it instantly
    if (window.innerHeight >= document.body.scrollHeight) {
      footer.classList.add("animate");
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          footer.classList.add("animate");
        }
      });
    }, { threshold: 0.5 }); // Lower threshold to trigger easier

    observer.observe(footer);
  });


