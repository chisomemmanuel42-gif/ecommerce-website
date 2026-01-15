document.addEventListener("DOMContentLoaded", function () {
  // Get filter elements
  const brandFilters = document.querySelectorAll(".filter-brand");
  const priceFilters = document.querySelectorAll(".filter-price");
  const categoryFilters = document.querySelectorAll(".filter-category");
  const ratingFilters = document.querySelectorAll(".filter-rating");
  const searchInput = document.getElementById("searchInput");

  const products = document.querySelectorAll(".product-card");

  // Filtering logic
  function applyFilters() {
    const selectedBrands = Array.from(brandFilters).filter(i => i.checked).map(i => i.value);
    const selectedPrices = Array.from(priceFilters).filter(i => i.checked).map(i => i.value);
    const selectedCategories = Array.from(categoryFilters).filter(i => i.checked).map(i => i.value);
    const selectedRatings = Array.from(ratingFilters).filter(i => i.checked).map(i => parseInt(i.value));
    const searchTerm = searchInput.value.toLowerCase().trim();

    products.forEach(card => {
      const brand = card.dataset.brand;
      const price = card.dataset.price;
      const category = card.dataset.category;
      const rating = parseInt(card.dataset.rating);
      const name = card.dataset.name.toLowerCase();

      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(brand);
      const priceMatch = selectedPrices.length === 0 || selectedPrices.includes(price);
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(category);
      const ratingMatch = selectedRatings.length === 0 || selectedRatings.some(r => rating >= r);
      const searchMatch = name.includes(searchTerm);

      const isVisible = brandMatch && priceMatch && categoryMatch && ratingMatch && searchMatch;
      card.style.display = isVisible ? "block" : "none";
    });
  }

  // Event listeners
  [...brandFilters, ...priceFilters, ...categoryFilters, ...ratingFilters].forEach(input => {
    input.addEventListener("change", applyFilters);
  });

  searchInput.addEventListener("input", applyFilters);
});




/*========================= Countdown ======================*/

function startDealCountdown() {
  const countdown = document.getElementById("dealCountdown");
  const endTime = new Date().getTime() + (8 * 60 * 60 * 1000); // 8 hours from now

  const updateTimer = () => {
    const now = new Date().getTime();
    const timeLeft = endTime - now;

    if (timeLeft <= 0) {
      countdown.innerText = "Expired";
      return;
    }

    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);

    countdown.innerText = `${hours}h ${minutes}m ${seconds}s`;
  };

  updateTimer();
  setInterval(updateTimer, 1000);
}

document.addEventListener("DOMContentLoaded", startDealCountdown);





/* ===============  BACK TO TOP ============================== */
const topBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "flex" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
