gsap.registerPlugin(ScrollTrigger);

gsap.to("#Coloum-1", {
  x: 10,
  ease: "none",
  scrollTrigger: {
    trigger: "#columSection",
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  }
});

gsap.to("#Coloum-2", {
  x: -300,
  ease: "none",
  scrollTrigger: {
    trigger: "#columSection",
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  }
});

gsap.to("#Coloum-3", {
  x: 10,
  ease: "none",
  scrollTrigger: {
    trigger: "#columSection",
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  }
});

const faqsColumn = document.querySelector("#faqsColumn");
const faqsBtn = document.querySelectorAll(".faqsBtn");
const UpfaqsBtn = document.querySelector("#UpfaqsBtn");

  console.log(faqsBtn);
  console.log(faqsBtn.length);
  
    faqsBtn.forEach((downBtn) => {
    downBtn.addEventListener("click" , () =>  {
        faqsColumn.classList.remove("overflow-hidden");
        faqsColumn.classList.remove("h-30");
      
        // faqsBtn.classList.add("rotate-180");
    });
    })


   UpfaqsBtn.addEventListener("click" , () =>  {
        faqsColumn.classList.add("overflow-hidden");
        faqsColumn.classList.add("h-30");
        // faqsBtn.classList.add("rotate-180");
    });

const openMenu = document.querySelector("#openMenu");
const mobileMenu = document.querySelector("#mobileMenu");
const closeMenu = document.querySelector("#closeMenu");

openMenu.addEventListener("click" , () => {
        mobileMenu.classList.remove("hidden");

});

closeMenu.addEventListener("click" , () => {
        mobileMenu.classList.add("hidden");

});
