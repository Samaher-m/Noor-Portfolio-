const scrollBtn = document.getElementById("scrollBtn");

function handleScrollClick() {
  const sections = document.querySelectorAll("section");
  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;

  // هل المستخدم في آخر الصفحة تقريبًا؟
  const nearBottom = scrollY + windowHeight >= document.body.scrollHeight - 10;

  if (nearBottom) {
    // ارجع للأعلى
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  } else {
    // روح للسكشن التالي
    for (let i = 0; i < sections.length; i++) {
      const sectionTop = sections[i].offsetTop;
      if (sectionTop > scrollY + 10) {
        window.scrollTo({
          top: sectionTop,
          behavior: "smooth"
        });
        break;
      }
    }
  }
}

// غير شكل السهم أثناء التمرير
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const nearBottom = scrollY + windowHeight >= document.body.scrollHeight - 10;

  if (nearBottom) {
    scrollBtn.innerText = "↑";
  } else {
    scrollBtn.innerText = "↓";
  }
});

//3333333333333333333333333333333333333333333333333333333
  //33333333333333333333333333333333333333333333333333333333333333333333333333333*/
var swiper = new Swiper(".swiper",{
  initialSlide:6,
  centeredSlides:true,
  loop:true,
  speed:900,
  grabCursor:true,
  effect:"coverflow",
  coverflowEffect:{
    rotate:-10,
    stretch:-45,
    depth:150,
    modifier:1,
    slideShadows:true,
  },
  pagination:{
    el:".swiper-pagination"
  },
  breakpoints:{
    0:{
      slidesPerView :1,
      spaceBetween:20,
    },
    600:{
      slidesPerView :2,
    },
    1200:{
      slidesPerView :3,
    },
  },

 on: {
  init: attachFlipEvent,
  slideChange: attachFlipEvent,
}

  
});

function attachFlipEvent() {
  const allSlides = document.querySelectorAll(".swiper-slide");

  allSlides.forEach((slide) => {
    const button = slide.querySelector("button");

    if (button) {
      button.onclick = (e) => {
        e.stopPropagation();
        slide.classList.add("flipped");
      };
    }

    // لو ضغط على الشريحة نفسها ترجع
    slide.onclick = () => {
      slide.classList.remove("flipped");
    };
  });
}


