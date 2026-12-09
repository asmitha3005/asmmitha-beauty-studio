
// ======================================
// ASMMITHA BEAUTY STUDIO
// Website interactions and animations
// ======================================


// PRELOADER

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader.classList.add("hide");
  }, 700);
});


// HEADER SCROLL EFFECT

const header = document.getElementById("header");
const backToTop = document.getElementById("backToTop");

function handleScroll() {
  if (window.scrollY > 70) {
    header.classList.add("scrolled");
    backToTop.classList.add("show");
  } else {
    header.classList.remove("scrolled");
    backToTop.classList.remove("show");
  }
}

window.addEventListener("scroll", handleScroll);


// MOBILE MENU

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuButton.classList.toggle("active");

  document.body.classList.toggle(
    "menu-open",
    navigation.classList.contains("open")
  );
});


// CLOSE MOBILE MENU WHEN LINK IS CLICKED

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.classList.remove("active");
    document.body.classList.remove("menu-open");
  });
});


// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});


// BACK TO TOP BUTTON

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// CUSTOM CURSOR FOR DESKTOP

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (window.matchMedia("(pointer: fine)").matches) {

  window.addEventListener("mousemove", (event) => {

    cursorDot.style.left = event.clientX + "px";
    cursorDot.style.top = event.clientY + "px";

    cursorRing.style.left = event.clientX + "px";
    cursorRing.style.top = event.clientY + "px";

  });

  document.querySelectorAll("a, button, .service-card").forEach((item) => {

    item.addEventListener("mouseenter", () => {
      cursorRing.classList.add("hover");
    });

    item.addEventListener("mouseleave", () => {
      cursorRing.classList.remove("hover");
    });

  });

}


// SMOOTH INTERNAL NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  });

});


// IMAGE FALLBACK

document.querySelectorAll("img").forEach((image) => {

  image.addEventListener("error", () => {
    image.style.backgroundColor = "#ead5d0";
    image.alt = "Image unavailable - please check the image file";
  });

});


// INITIAL PAGE STATE

handleScroll();

console.log(
  "Welcome to Asmmitha Beauty Studio - Kurnool!"
);
