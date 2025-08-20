
// HEADER SCROLL FIX JS 

let nav = document.querySelector(".navbar");
window.onscroll = function () {
    if (document.documentElement.scrollTop > 49) {
        nav.classList.add("header-scrolled");
    } else {
        nav.classList.remove("header-scrolled");
    }
}

// NAV HIDE JS 

let navBar = document.querySelectorAll('.nav-link');
let navCollapse = document.querySelector('.navbar-collapse.collapse');
navBar.forEach(function (a) {
    a.addEventListener("click", function () {
        navCollapse.classList.remove("show");

    })
});



// ('.testimonial-slider').slick({
//     arrows: true,
//     infinite: true,
//     animation:true,
//     dots: false,
//     autoplay:true,
//     autoplayspeed:2000,
//     speed:800,
//     pauseOnHover: false,
//     pauseOnFocus: false,
//     fade: true,
//     cssEase: 'ease-in-out'
// }); }
// counter design 
// document.addEventListener("DOMContentLoaded", () => {
//     function counter(id, start, end, duration) {
//         let obj = document.getElementById(id)
//         current = start,
//             Range = end - start,
//             increment = end > start ? 1 : -1
//         steps = Math.abs(Math.floor(duration / Range)),
//             timer = setInterval(() => {
//                 current += increment;
//                 obj.textContent = current;
//                 if (current == end) {
//                     clearInterval(timer);
//                 }

//             }, steps);

//     }
//     counter("count1", 0, 100, 300);
//     counter("count2", 100, 1287, 2000);
//     counter("count3", 0, 1187, 1000);
//     counter("count4", 0, 1097, 2000);
// });

// hotel tab 

document.addEventListener("DOMContentLoaded", function () {
  let hash = window.location.hash;
  if (hash) {
    let tabTrigger = document.querySelector(`[data-bs-target="${hash}"]`);
    if (tabTrigger) {
      let tab = new bootstrap.Tab(tabTrigger);
      tab.show();
    }
  }
});

{

    var swiper = new Swiper(".mySwiper", {
        spaceBetween: 10,
        slidesPerView: 4,
        freeMode: true,
        watchSlidesProgress: true,
      });
      var swiper2 = new Swiper(".mySwiper2", {
        spaceBetween: 10,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        thumbs: {
          swiper: swiper,
        },
      });
}



