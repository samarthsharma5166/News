const hamburger = document.getElementById("open");
const hamburgerModel = document.querySelector(".header__menu-model");
const hamburgerClose = document.getElementById("close");
const hamburgerOpen = document.getElementById("open");

hamburger.addEventListener("click", () => {
    hamburgerModel.classList.toggle("active");
    hamburger.style.display = "none";
    hamburgerClose.style.display = "block";
});

hamburgerClose.addEventListener("click", () => {
    hamburgerModel.classList.toggle("active");
    hamburger.style.display = "block";
    hamburgerClose.style.display = "none";
});

    const follower = document.querySelector(".cursor-follower");

    // Initial position
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    // Update position on mousemove
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX + follower.offsetWidth / 2;
      mouseY = e.clientY + follower.offsetHeight / 2;
    });

    // Animate the follower to follow the mouse
    gsap.ticker.add(() => {
      gsap.to(follower, {
        duration: 0.2,
        x: mouseX,
        y: mouseY,
        ease: "power2.out"
      });
    });



