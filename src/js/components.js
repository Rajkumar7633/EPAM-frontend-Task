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
        icon.classList.toggle("fill-red-500");
        icon.classList.toggle("text-red-500");
      }
    });
  });
}

// Search Component
function initializeSearch() {
  const searchInput = document.getElementById("searchInput");
  const filterSelect = document.getElementById("filterSelect");

  if (searchInput) {
    searchInput.addEventListener("input", filterPosts);
  }

  if (filterSelect) {
    filterSelect.addEventListener("change", filterPosts);
  }
}

function filterPosts() {
  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const filterCategory = document.getElementById("filterSelect")?.value || "";
  const posts = document.querySelectorAll(".post-card");

  posts.forEach((post) => {
    const title =
      post.querySelector(".post-card-title")?.textContent.toLowerCase() || "";
    const category = post.dataset.category || "";

    const matchesSearch = title.includes(searchTerm);
    const matchesFilter = !filterCategory || category === filterCategory;

    post.style.display = matchesSearch && matchesFilter ? "block" : "none";
  });
}

// Form Component
function initializeForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      console.log("[v0] Form submitted:", data);

      try {
        await window.submitForm(data);
        alert("Message sent successfully!");
        contactForm.reset();
      } catch (error) {
        console.error("[v0] Form submission error:", error);
        alert("Error sending message. Please try again.");
      }
    });
  }
}
