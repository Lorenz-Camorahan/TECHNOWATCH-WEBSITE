  // HEADER
  let lastScrollY = window.scrollY;
  const header = document.querySelector('.header');
  const scrollUpThreshold = 1; // only show header if scrolled up by at least 50px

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













  // Load header
  fetch("header.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("header-container").innerHTML = data;
    });

  // ✅ Swiper Configuration for 5 slides
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 20,
    centeredSlides: true,
    grabCursor: true,
    loop: true, // ✅ This enables looping
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  // ✅ Scroll Animation for event cards
  const animatedSections = document.querySelectorAll('.fade-in, .slide-up');

  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.9;
    animatedSections.forEach(section => {
      const boxTop = section.getBoundingClientRect().top;
      if (boxTop < triggerBottom) section.classList.add('visible');
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();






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
      }, { threshold: 0.1 }); // Lower threshold to trigger easier

      observer.observe(footer);
    });
