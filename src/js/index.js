document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Initializing Travila website");

  // Car Carousel/Slider Component
  function initializeCarousel() {
    const sliderContainers = document.querySelectorAll(".slider-container");

    sliderContainers.forEach((container) => {
      const slider = container.querySelector(".slider");
      const items = container.querySelectorAll(".slider-item");
      const prevBtn = container.querySelector(".slider-prev");
      const nextBtn = container.querySelector(".slider-next");

      if (!slider || items.length === 0) return;

      let currentIndex = 0;
      const itemsPerView = window.innerWidth < 768 ? 1 : 3;
      const totalItems = items.length;

      function updateSlider() {
        const offset = currentIndex * (100 / itemsPerView);
        slider.style.transform = `translateX(-${offset}%)`;
      }

      function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateSlider();
      }

      function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateSlider();
      }

      if (prevBtn) prevBtn.addEventListener("click", prevSlide);
      if (nextBtn) nextBtn.addEventListener("click", nextSlide);

      // Handle window resize
      window.addEventListener("resize", () => {
        updateSlider();
      });
    });
  }

  // Booking Form Tabs Component
  function initializeBookingTabs() {
    const tabButtons = document.querySelectorAll(".tab-button");

    tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const tabName = button.dataset.tab;

        // Remove active class from all buttons
        tabButtons.forEach((btn) => {
          btn.classList.remove("active", "border-b-2", "border-gray-900");
          btn.classList.add("border-transparent");
        });

        // Add active class to clicked button
        button.classList.add("active", "border-b-2", "border-gray-900");
        button.classList.remove("border-transparent");

        console.log("[v0] Booking tab switched to:", tabName);
      });
    });
  }

  // Accordion Component for FAQ
  function initializeAccordions() {
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach((header) => {
      header.addEventListener("click", () => {
        const accordionItem = header.parentElement;
        const content = accordionItem.querySelector(".accordion-content");
        const icon = header.querySelector("svg");

        // Close all other accordions
        document.querySelectorAll(".accordion-item").forEach((item) => {
          if (item !== accordionItem) {
            const otherContent = item.querySelector(".accordion-content");
            const otherIcon = item.querySelector(".accordion-header svg");
            otherContent.classList.add("hidden");
            item.querySelector(".accordion-header").classList.remove("active");
            if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
          }
        });

        // Toggle current accordion
        const isOpen = content.classList.contains("hidden");
        content.classList.toggle("hidden");
        header.classList.toggle("active");

        if (icon) {
          icon.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
          icon.style.transition = "transform 0.3s ease";
        }

        console.log("[v0] Accordion toggled:", header.textContent.trim());
      });
    });
  }

  // Heart/Like button for car cards
  function initializeLikeButtons() {
    const likeButtons = document.querySelectorAll(
      ".slider-item button[class*='rounded-full']",
    );

    likeButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        const icon = button.querySelector("svg");
        if (icon) {
          const isLiked = icon.classList.contains("fill-red-500");
          if (isLiked) {
            icon.classList.remove("fill-red-500");
            icon.classList.add("text-red-500");
          } else {
            icon.classList.add("fill-red-500");
            icon.classList.remove("text-red-500");
          }
          console.log("[v0] Car liked/unliked");
        }
      });
    });
  }

  // Mobile menu toggle
  function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener("click", () => {
        console.log("[v0] Mobile menu toggled");
        // Add mobile menu functionality here
      });
    }
  }

  // Initialize all components
  initializeCarousel();
  initializeBookingTabs();
  initializeAccordions();
  initializeLikeButtons();
  initializeMobileMenu();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("[v0] Travila website initialized successfully");
});
