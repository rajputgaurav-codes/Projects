let menuBtn = document.querySelector('#menu-btn');
let navBar = document.querySelector('.header .flex .navbar');

menuBtn.onclick = () =>{
    menuBtn.classList.toggle('fa-itmes');
    navBar.classList.toggle('active');
}

// const slider = document.querySelector(".course-slider .w");
// const slides = document.querySelectorAll(".course-slider .slide");

// let index = 0;

// function autoSlide() {
//     let visible = window.innerWidth <= 480 ? 1 :
//     window.innerWidth <= 768 ? 2 :3;
//     index++;
//     if(index>slides.length - visible){
//         index = 0;
//     }
//     slider.style.transform = `translateX(-${index *(100/visible)}%)`;
// }
// setInterval(autoSlide, 3000);

// window.addEventListener("resize",() => {
//     index =0;
//     slider.style.transform = "translateX(0)";
// });

// let isDown = false;
// let startX;
// let scrollLeft;

// slider.addEventListener("mousedown",(e) => {
//     isDown = true;
//     startX = e.pagesX;
//     scrollLeft = index;
// });

// slider.addEventListener("mouseleav",() => {
//     isDown = false;
// });

// slider.addEventListener("mouseup",() => {
//     isDown = false;
// });






var swiper = new Swiper(".course-slider", {
    spaceBetween: 20,
    grapCursor:true,
    loop:true,
    pagination: {
        e1: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        540:{
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
        slidesPerView: 3,
        },
    },
});



var swiper = new Swiper(".teachers-slider", {
    spaceBetween: 20,
    grapCursor:true,
    loop:true,
    pagination: {
        e1: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        540:{
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
        slidesPerView: 3,
        },
    },
});

var swiper = new Swiper('.reviews-slider', {
    spaceBetween: 20,
    grapCursor:true,
    loop:true,
    pagination: {
        e1: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        540:{
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
        slidesPerView: 3,
        },
    },
});