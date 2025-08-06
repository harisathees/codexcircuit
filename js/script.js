/*------------------menuicon-------------*/
const menuIcon= document.querySelector('#menu-icon');
const navLinks= document.querySelector('.nav-links');

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}

/*----------------SWIPER--------------------*/

var swiper = new Swiper(".slide-content", {
    slidesPerView: 3,
    spaceBetween: 25,
    loop: true,
    centerSlide: 'true',
    fade: 'true',
    grabCursor: 'true',
    autoplay: {
                delay: 3000, // Change slide every 3 seconds
                disableOnInteraction: false, // Continue autoplay after user interactions
                effect: 'slide', // Add smooth effect for autoplay
           },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints:{
        0: {
            slidesPerView: 1,
        },
        520: {
            slidesPerView: 2,
        },
        950: {
            slidesPerView: 3,
        },
    },
  });
/*----Mobile Width Navigation----*/


/*SCROLL REVEAL ANIMATION */
const sr = ScrollReveal({
    origin:'top',
    distance:'60px',
    duration: 2500,
    dealy:400,
    //reset:true // animations repeat
})

sr.reveal('.about, .experience, .projects, .contact')
sr.reveal('.home__img', {delay:600})
sr.reveal('.grid-card','.project-card' , {interval:100})
sr.reveal('.grid-card', {origin: 'right'})
sr.reveal('.experience-img', {origin: 'left'})


      // Select scrollbar elements
      const scrollThumb = document.querySelector('.scroll-thumb');
      const scrollbar = document.querySelector('.custom-scrollbar');

      function updateScrollThumb() {
          const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
          const scrollPercentage = window.scrollY / scrollableHeight;
          const thumbHeight = 50; // Fixed thumb size
          const thumbPosition = scrollPercentage * (window.innerHeight - thumbHeight);

          scrollThumb.style.transform = `translateY(${thumbPosition}px)`;
          scrollThumb.style.zIndex = '1001'; // Make it visible in front of the content
      }

      // Update thumb position on scroll
      window.addEventListener('scroll', updateScrollThumb);


      var swiper = new Swiper(".slide-content", {
        slidesPerView: 3,
        spaceBetween: 25,
        loop: true,
        centerSlide: 'true',
        fade: 'true',
        grabCursor: 'true',
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          dynamicBullets: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        breakpoints:{
            0: {
                slidesPerView: 1,
            },
            520: {
                slidesPerView: 2,
            },
            950: {
                slidesPerView: 3,
            },
        },
      });




/*----------------EMAIL JS--------------------*/
                  
      const contactform = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message');

const sendEmail = (e) => {
    e.preventDefault();
     
    // Updated serviceID, templateID, and publicKey
    emailjs.sendForm('service_l3t9206', 'template_i11bhva', '#contact-form', 'oi5Tg8UBX_NhsaCm9')
       .then(() => {
            // Show sent message
            contactMessage.textContent = 'Message sent successfully ✅';

            // Remove message after five seconds
            setTimeout(() => {
                contactMessage.textContent = '';
            }, 5000);

            // Clear input fields
            contactform.reset();
        }, () => {
            // Show error message
            contactMessage.textContent = 'Message not sent (service error) ❌';
        });
}

contactform.addEventListener('submit', sendEmail);