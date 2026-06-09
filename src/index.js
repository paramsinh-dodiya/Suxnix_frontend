// ==================================================================
// navbar scroll animation
// ==================================================================

window.addEventListener("scroll", function () {
  const header = document.getElementById("main-header");
  const logo = document.getElementById("header-logo");

  if (window.scrollY > 150) {
    // Switch to sticky/fixed mode with animation
    header.classList.add("sticky-active");
  } else {
    // Back to normal flow at the top
    header.classList.remove("sticky-active");
  }
});

// ==================================================================
// js for side menu for mobiles
// ==================================================================

const drawer = document.getElementById("side-drawer");
const content = document.getElementById("drawer-content");
const overlay = document.getElementById("drawer-overlay");
const openBtn = document.getElementById("open-drawer");
const closeBtn = document.getElementById("close-drawer");

function toggleDrawer() {
  // Toggle visibility and transitions
  drawer.classList.toggle("invisible");
  content.classList.toggle("translate-x-full");
  overlay.classList.toggle("opacity-0");
}

openBtn.addEventListener("click", toggleDrawer);
closeBtn.addEventListener("click", toggleDrawer);
overlay.addEventListener("click", toggleDrawer);

document.addEventListener("DOMContentLoaded", function () {
  const toggles = document.querySelectorAll(".mobile-toggle");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", function (e) {
      // Find the submenu (the <ul> right after this div)
      const submenu = this.nextElementSibling;
      // Find the arrow icon
      const arrow = this.querySelector(".arrow-icon");

      if (submenu) {
        // Toggle the 'hidden' class
        submenu.classList.toggle("hidden");

        // Rotate the arrow icon
        if (arrow) {
          arrow.classList.toggle("rotate-180");
        }
      }
    });
  });
});

//===================================================================
// js for search bar
// ==================================================================
const searchOpen = document.getElementById("searchOpen");
const searchClose = document.getElementById("searchClose");
const searchBarContainer = document.getElementById("searchBarContainer");
const searchInput = document.getElementById("searchInput");

// Function to Open
searchOpen.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent immediate closing
  searchBarContainer.classList.remove("hidden");
  // Focus the input so the user can type immediately
  setTimeout(() => searchInput.focus(), 100);
});

// Function to Close
const closeSearch = () => {
  searchBarContainer.classList.add("hidden");
};

searchClose.addEventListener("click", closeSearch);

// Close when clicking anywhere outside the search bar
document.addEventListener("click", (e) => {
  if (
    !searchBarContainer.contains(e.target) &&
    !searchOpen.contains(e.target)
  ) {
    closeSearch();
  }
});

// Close on Escape Key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSearch();
});

// =============================================================================
// JavaScript for the horizontal scroll slider with drag and snap functionality
// =============================================================================

const slider = document.getElementById("scroll-container");
let isDown = false;
let startX;
let scrollLeft;

// 1. Initial "Show" animation with duration control
window.addEventListener("load", () => {
  // Wait 1 second, then scroll right
  setTimeout(() => {
    slider.scrollTo({
      left: 300,
      behavior: "smooth",
    });

    // Scroll back after 1.2 seconds (Duration of stay)
    setTimeout(() => {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    }, 1200);
  }, 1000);
});

// 2. Drag and Stop Logic
const startDragging = (e) => {
  isDown = true;
  // Remove snap & smooth behavior during active drag for better control
  slider.classList.remove("scroll-smooth", "snap-x", "snap-mandatory");
  startX = (e.pageX || e.touches[0].pageX) - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
};

const stopDragging = () => {
  isDown = false;
  // Re-enable snapping so it "locks" onto the nearest 5-image group
  slider.classList.add("scroll-smooth", "snap-x", "snap-mandatory");
};

const move = (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = (e.pageX || e.touches[0].pageX) - slider.offsetLeft;
  // Sensitivity: Change 1.5 to 2.5 for faster movement
  const walk = (x - startX) * 1.8;
  slider.scrollLeft = scrollLeft - walk;
};

// Event Listeners
slider.addEventListener("mousedown", startDragging);
slider.addEventListener("touchstart", startDragging);
slider.addEventListener("mousemove", move);
slider.addEventListener("touchmove", move);
window.addEventListener("mouseup", stopDragging);
window.addEventListener("touchend", stopDragging);
window.addEventListener("mouseleave", stopDragging);

// <!-- JS for Scroll Animation -->

document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll(".progress-circle");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const container = entry.target.closest("[data-percent]");

          if (container) {
            const percent = parseFloat(container.getAttribute("data-percent"));
            // Circumference for r=28 is 176 (2 * PI * 28)
            const circumference = 176;
            const offset = circumference - (percent / 100) * circumference;

            entry.target.style.strokeDashoffset = offset;
          }

          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  circles.forEach((circle) => observer.observe(circle));
});

// ==================================================================
// script for testimonials slider
// ==================================================================

const testiSlider = document.getElementById("testimonial-slider");
const testiDots = document.querySelectorAll(".dot");
const prevTesti = document.getElementById("prevTesti");
const nextTesti = document.getElementById("nextTesti");

let currentTesti = 0;
const totalTestis = testiDots.length;
let autoSlideInterval;

function moveSlider() {
  // Slide the container
  testiSlider.style.transform = `translateX(-${currentTesti * 100}%)`;

  // Update Dots (Wider width and full opacity for active)
  testiDots.forEach((dot, idx) => {
    if (idx === currentTesti) {
      dot.classList.add("w-8", "opacity-100");
      dot.classList.remove("w-3", "opacity-30");
    } else {
      dot.classList.add("w-3", "opacity-30");
      dot.classList.remove("w-8", "opacity-100");
    }
  });
}

function nextSlide() {
  currentTesti = (currentTesti + 1) % totalTestis;
  moveSlider();
}

function startAutoSlide() {
  stopAutoSlide(); // Clear existing to prevent overlaps
  autoSlideInterval = setInterval(nextSlide, 3000); // 3 Seconds
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Click Events
nextTesti.addEventListener("click", () => {
  nextSlide();
  startAutoSlide(); // Reset timer on click
});

prevTesti.addEventListener("click", () => {
  currentTesti = (currentTesti - 1 + totalTestis) % totalTestis;
  moveSlider();
  startAutoSlide(); // Reset timer on click
});

testiDots.forEach((dot) => {
  dot.addEventListener("click", (e) => {
    currentTesti = parseInt(e.target.dataset.index);
    moveSlider();
    startAutoSlide(); // Reset timer on click
  });
});

// Initialize
startAutoSlide();

// ==================================================================
// script NEWS AND QUESTIONS SECTIONS
// ==================================================================

document.querySelectorAll(".faq-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const parent = btn.closest(".faq-item");
    const content = btn.nextElementSibling;
    const icon = btn.querySelector("i");
    const title = btn.querySelector("span:last-child");
    const isOpen = content.style.maxHeight;

    // 1. Close all other open questions
    document.querySelectorAll(".faq-item").forEach((item) => {
      const itemBtn = item.querySelector(".faq-btn");
      const itemContent = item.querySelector(".faq-content");
      const itemIcon = item.querySelector("i");
      const itemTitle = item.querySelector("span:last-child");

      // Reset every item to closed state
      itemContent.style.maxHeight = null;
      itemIcon.classList.replace("fa-chevron-up", "fa-chevron-down");
      itemIcon.style.color = "#9ca3af"; // Reset to gray-400
      item.classList.remove(
        "bg-[#f9f9f9]",
        "shadow-xl",
        "shadow-gray-200/50",
        "border-gray-100",
      );
      item.classList.add("border-transparent");
      itemTitle.classList.remove("text-[#faa432]");
    });

    // 2. If the clicked item wasn't already open, open it
    if (!isOpen) {
      content.style.maxHeight = content.scrollHeight + "px";
      icon.classList.replace("fa-chevron-down", "fa-chevron-up");
      icon.style.color = "#faa432"; // Change arrow color to faa432
      parent.classList.add(
        "bg-[#f9f9f9]",
        "shadow-xl",
        "shadow-gray-200/50",
        "border-gray-100",
      );
      parent.classList.remove("border-transparent");
      title.classList.add("text-[#faa432]");
    } else {
      // If it was already open, the loop above already closed it
      icon.style.color = "#9ca3af";
    }
  });
});
// ==================================================================
// script foR FOOTER SECTION SWIPER AND MODAL
// ==================================================================

const instaImages = [
  "./img/instagram_post01_e129213d-f718-4e47-a5f4-d6ec8f7ab64d.jpg",
  "./img/instagram_post02_a85b661a-67ea-4a36-ad29-c9e84ee797ae.jpg",
  "./img/instagram_post03_8902567f-4641-4a0d-8a5d-d9ab44870ead.jpg",
  "./img/instagram_post04_f36edf63-f2ee-407c-ad8f-24edd6fcf69d.jpg",
  "./img/instagram_post05_076fdf6c-6ffe-45f7-8388-6900702b3b4b.jpg",
  "./img/instagram_post06_ec34de05-56ce-4943-96eb-fdbc6f239030.jpg",
  // These 6 below match the copies in your HTML
  "./img/instagram_post01_e129213d-f718-4e47-a5f4-d6ec8f7ab64d.jpg",
  "./img/instagram_post02_a85b661a-67ea-4a36-ad29-c9e84ee797ae.jpg",
  "./img/instagram_post03_8902567f-4641-4a0d-8a5d-d9ab44870ead.jpg",
  "./img/instagram_post04_f36edf63-f2ee-407c-ad8f-24edd6fcf69d.jpg",
  "./img/instagram_post05_076fdf6c-6ffe-45f7-8388-6900702b3b4b.jpg",
  "./img/instagram_post06_ec34de05-56ce-4943-96eb-fdbc6f239030.jpg",
];

let currentGalleryIndex = 0;
let sliderX = 0;
let slideInterval;
const sliderFooter = document.getElementById("insta-slider");

// Helper to calculate widths
function getVisibleItems() {
  const sw = window.innerWidth;
  if (sw > 1024) return 5;
  if (sw >= 768) return 4;
  return 2;
}

// 1. AUTO SLIDE LOGIC
function startFooterAutoSlide() {
  if (!sliderFooter) return;
  const moveStep = 100 / getVisibleItems();
  sliderX += moveStep;

  sliderFooter.style.transition = "transform 1000ms ease-in-out";
  sliderFooter.style.transform = `translateX(-${sliderX}%)`;

  // Reset logic: when we reach the end of the first set (6 images)
  const resetLimit = 6 * moveStep;
  if (sliderX >= resetLimit) {
    setTimeout(() => {
      if (!sliderFooter) return;
      sliderFooter.style.transition = "none";
      sliderX = 0;
      sliderFooter.style.transform = `translateX(0%)`;
    }, 1000);
  }
}

// 2. KEYBOARD MANUAL SLIDE
function manualFooterMove(dir) {
  if (!sliderFooter) return;
  const moveStep = 100 / getVisibleItems();
  sliderX += dir * moveStep;

  // Boundary check for keyboard
  const resetLimit = 6 * moveStep;
  if (sliderX >= resetLimit) sliderX = 0;
  if (sliderX < 0) sliderX = resetLimit - moveStep;

  sliderFooter.style.transition = "transform 500ms ease-out";
  sliderFooter.style.transform = `translateX(-${sliderX}%)`;

  resetFooterTimer();
}

function resetFooterTimer() {
  clearInterval(slideInterval);
  slideInterval = setInterval(startFooterAutoSlide, 3000);
}

slideInterval = setInterval(startFooterAutoSlide, 3000);

// 3. KEYBOARD LISTENER
window.addEventListener("keydown", (e) => {
  const modal = document.getElementById("insta-modal");
  const isModalOpen = !modal.classList.contains("hidden");

  if (isModalOpen) {
    if (e.key === "ArrowRight") changeImage(1);
    if (e.key === "ArrowLeft") changeImage(-1);
    if (e.key === "Escape") closePreview();
  } else {
    if (e.key === "ArrowRight") manualFooterMove(1);
    if (e.key === "ArrowLeft") manualFooterMove(-1);
  }
});

// 4. MODAL LOGIC
function openPreview(index) {
  currentGalleryIndex = index;
  updateModalContent();
  const modal = document.getElementById("insta-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
  clearInterval(slideInterval);
}

function changeImage(step) {
  currentGalleryIndex =
    (currentGalleryIndex + step + instaImages.length) % instaImages.length;
  updateModalContent();
}

function updateModalContent() {
  document.getElementById("modal-img").src = instaImages[currentGalleryIndex];
  document.getElementById("modal-counter").innerText =
    `${currentGalleryIndex + 1} OF ${instaImages.length}`;
}

function closePreview() {
  const modal = document.getElementById("insta-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  document.body.style.overflow = "auto";
  resetFooterTimer();
}
