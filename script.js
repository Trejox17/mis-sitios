document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- VARIABLES ---------------- */
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  const headerHeight = document.querySelector("header").offsetHeight;
  const logo = document.querySelector(".logo");
  const hamburger = document.querySelector(".hamburger");
  const navUl = document.querySelector("nav ul");

  const portfolioCover = document.querySelector(".portfolio-cover");
  const portfolioContent = document.querySelector(".portfolio-content");
  const explorarBtnHome = document.querySelector(".hero .nav-link");
  const explorarBtnPortfolio = document.getElementById("explorar-btn");
  const portafolioSection = document.getElementById("portafolio");
  const sobreMiSection = document.getElementById("sobre-mi");
  const portfolioSubsections = portfolioContent.querySelectorAll(".portfolio-subsection");

  /* ---------------- NAVIGATION ---------------- */
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.dataset.target;
      const target = document.getElementById(targetId);
      if (!target) return;

      sections.forEach(sec => sec.classList.remove("active"));
      target.classList.add("active");

      window.scrollTo({ top: target.offsetTop - headerHeight, behavior: "smooth" });
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      if(targetId === "portafolio") {
        portfolioCover.classList.remove("hidden");
        portfolioContent.classList.remove("active");
      } else {
        portfolioCover.classList.add("hidden");
        portfolioContent.classList.remove("active");
      }
    });
  });

  /* ---------------- LOGO CLICK ---------------- */
  logo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById("hero").classList.add("active");
    portfolioCover.classList.remove("hidden");
    portfolioContent.classList.remove("active");
  });

  /* ---------------- HAMBURGER ---------------- */
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navUl.classList.toggle("active");
  });

  /* ---------------- EXPLORE HOME ---------------- */
  explorarBtnHome.addEventListener("click", (e) => {
    e.preventDefault();
    sections.forEach(sec => sec.classList.remove("active"));
    sobreMiSection.classList.add("active");
    portfolioCover.classList.remove("hidden");
    portfolioContent.classList.remove("active");
    window.scrollTo({ top: sobreMiSection.offsetTop - headerHeight, behavior: "smooth" });
  });

  /* ---------------- EXPLORE PORTAFOLIO ---------------- */
  explorarBtnPortfolio.addEventListener("click", () => {
    portfolioCover.classList.add("hidden");
    portfolioContent.classList.add("active");
    sections.forEach(sec => sec.classList.remove("active"));
    portafolioSection.classList.add("active");

    if(portfolioSubsections.length > 0) {
      window.scrollTo({
        top: portfolioSubsections[0].offsetTop - headerHeight,
        behavior: "smooth"
      });
    }
  });

  /* ---------------- SCROLL ENTRE SUBSECCIONES ---------------- */
  portfolioSubsections.forEach((subsection) => {
    const trigger = subsection.querySelector(".subsection-trigger");
    if(trigger){
      trigger.addEventListener("click", () => {
        window.scrollTo({
          top: subsection.offsetTop - headerHeight,
          behavior: "smooth"
        });
      });
    }
  });

  /* ---------------- CARRUSELES 3D — UN ITEM VISIBLE ---------------- */
  const fotografiaCarousels = document.querySelectorAll(".fotografia-album .carousel-container");

  const setupCarousel = (container) => {
    const track = container.querySelector(".fotografia-track");
    const items = container.querySelectorAll(".fotografia-item");
    const itemCount = items.length;

    let angle = 0;
    let startX = 0;
    let isDragging = false;

    const sensitivity = 0.35;
    const theta = 360 / itemCount;

    // Calcular radio según ancho del contenedor
    const getRadius = () => (container.offsetWidth / 2) / Math.tan(Math.PI / itemCount);
    let radius = getRadius();

    const updateItems = () => {
      radius = getRadius();
      items.forEach((item, i) => {
        const itemAngle = theta * i;
        item.style.transform = `rotateY(${itemAngle}deg) translateZ(${radius}px)`;
        item.style.opacity = i === 0 ? "1" : "0"; // Solo un item visible
      });
      track.style.transform = `translateZ(-${radius}px) rotateY(${angle}deg)`;
    }

    // Inicialización
    updateItems();

    const rotateCarousel = () => {
      track.style.transform = `translateZ(-${radius}px) rotateY(${angle}deg)`;

      const normalizedAngle = ((angle % 360) + 360) % 360;
      const currentIndex = Math.round(normalizedAngle / theta) % itemCount;

      items.forEach((item, i) => {
        item.style.opacity = i === (itemCount - currentIndex) % itemCount ? "1" : "0";
      });
    }

    container.addEventListener("pointerdown", e => {
      isDragging = true;
      startX = e.clientX;
      container.setPointerCapture(e.pointerId);
    });

    container.addEventListener("pointermove", e => {
      if(!isDragging) return;
      const delta = e.clientX - startX;
      angle += delta * sensitivity;
      rotateCarousel();
      startX = e.clientX;
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(evt => {
      container.addEventListener(evt, () => isDragging = false);
    });

    window.addEventListener("resize", updateItems);
  };

  fotografiaCarousels.forEach(container => setupCarousel(container));

  /* ---------------- MULTIMEDIA CON ANIMACIÓN ---------------- */
  const multimediaItems = document.querySelectorAll(".multimedia-item video");
  multimediaItems.forEach((video, index) => {
    video.setAttribute("poster", `img/video-poster${index+1}.webp`);

    const playVideo = () => {
      video.play();
      video.classList.add("playing");
    };

    const pauseVideo = () => {
      video.pause();
      video.classList.remove("playing");
    };

    // Desktop
    video.addEventListener("mouseenter", playVideo);
    video.addEventListener("mouseleave", pauseVideo);

    // Touch
    video.addEventListener("touchstart", playVideo);
    video.addEventListener("touchend", pauseVideo);
  });

});
