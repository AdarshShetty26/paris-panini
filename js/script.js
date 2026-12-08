// =========================================================
// Paris Panini - script.js
// Plain JavaScript (no libraries). Loaded with "defer".
// =========================================================

// ---------- Business details (edit here) ----------
const PHONE = "+919901428604";
const WHATSAPP = "919901428604";
const OPEN_TIME = "11:30";   // 24-hour format
const CLOSE_TIME = "23:00";

// ---------- 1. Mobile menu toggle ----------
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "Close" : "Menu";
  });
}

// ---------- 2. Back-to-top button ----------
const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 600) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0 });
  });
}

// ---------- 3. Footer year ----------
const yearSpan = document.querySelector("#year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- 4. Open now / Closed badge and today's row ----------
function toMinutes(time) {
  const parts = time.split(":");
  return Number(parts[0]) * 60 + Number(parts[1]);
}

const statusBadge = document.querySelector("#open-status");
if (statusBadge) {
  const now = new Date();
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const isOpen = minutesNow >= toMinutes(OPEN_TIME) && minutesNow < toMinutes(CLOSE_TIME);

  if (isOpen) {
    statusBadge.textContent = "Open now";
  } else {
    statusBadge.textContent = "Closed now - opens at 11:30 AM";
    statusBadge.classList.add("closed");
  }

  // highlight today's row in the hours table
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayRow = document.querySelector(`tr[data-day="${days[now.getDay()]}"]`);
  if (todayRow) {
    todayRow.classList.add("today");
  }
}

// ---------- 5. Menu: data, filter and search ----------
// Each menu item is an object; the whole menu is an array of objects.
const menuItems = [
  { name: "Sophie", category: "Paninis", description: "Our most popular panini.", veg: false },
  { name: "Laura", category: "Paninis", description: "A house favourite.", veg: false },
  { name: "Estelle", category: "Paninis", description: "Grilled vegetables and mozzarella.", veg: true },
  { name: "Chole Panini", category: "Paninis", description: "Spiced chickpeas in French bread.", veg: true },
  { name: "Butter-Garlic Prawn", category: "Paninis", description: "Prawns in butter and garlic.", veg: false },
  { name: "Grilled Wrap", category: "Wraps", description: "Fresh tortilla, grilled. Veg and non-veg options.", veg: false },
  { name: "French Fries", category: "Sides", description: "Served with homemade tomato ketchup.", veg: true },
  { name: "Peri Peri Fries", category: "Sides", description: "Fries with peri peri seasoning.", veg: true },
  { name: "Homemade Dips", category: "Sides", description: "Made fresh every day.", veg: true },
  { name: "Tiramisu", category: "Desserts", description: "Classic Italian dessert.", veg: true },
  { name: "Crepe", category: "Desserts", description: "Sweet French crepe.", veg: true },
  { name: "French Vanilla Biscuits", category: "Desserts", description: "Baked in-house.", veg: true },
  { name: "Hot Chocolate", category: "Drinks", description: "Rich hot chocolate.", veg: true },
  { name: "Coffee", category: "Drinks", description: "Freshly brewed coffee.", veg: true },
  { name: "Kombucha", category: "Drinks", description: "Chilled kombucha.", veg: true }
];

const menuContainer = document.querySelector("#menu-container");
const filterBox = document.querySelector("#filters");
const searchInput = document.querySelector("#menu-search");
const noResults = document.querySelector(".no-results");
let activeCategory = "All";

function showMenu() {
  const searchText = searchInput.value.trim().toLowerCase();

  // filter() keeps only the items that match the category and the search text
  const matches = menuItems.filter(function (item) {
    const inCategory = activeCategory === "All" || item.category === activeCategory;
    const inSearch = item.name.toLowerCase().includes(searchText) ||
                     item.description.toLowerCase().includes(searchText);
    return inCategory && inSearch;
  });

  // group the matching items by category
  const categories = ["Paninis", "Wraps", "Sides", "Desserts", "Drinks"];
  let html = "";

  categories.forEach(function (category) {
    const itemsInCategory = matches.filter(item => item.category === category);
    if (itemsInCategory.length === 0) return;

    html += `<section class="menu-category"><h2>${category}</h2><div class="menu-list">`;
    itemsInCategory.forEach(function (item) {
      const vegTag = item.veg ? '<span class="tag">Veg</span>' : "";
      html += `<article class="menu-item"><h3>${item.name}${vegTag}</h3><p>${item.description}</p></article>`;
    });
    html += "</div></section>";
  });

  menuContainer.innerHTML = html;
  noResults.style.display = matches.length === 0 ? "block" : "none";
}

if (menuContainer) {
  // event delegation: one listener on the parent handles every filter button
  filterBox.addEventListener("click", function (e) {
    const button = e.target.closest(".filter-btn");
    if (!button) return;
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    showMenu();
  });

  searchInput.addEventListener("input", showMenu);
  showMenu();
}

// ---------- 6. Gallery lightbox ----------
const lightbox = document.querySelector(".lightbox");

if (lightbox) {
  const lightboxImg = lightbox.querySelector(".lightbox-img");
  const lightboxText = lightbox.querySelector("p");

  document.querySelectorAll(".gallery button").forEach(function (photo) {
    photo.addEventListener("click", function () {
      const style = getComputedStyle(photo);
      lightboxImg.style.backgroundImage = style.backgroundImage;
      lightboxImg.style.backgroundColor = style.backgroundColor;
      lightboxText.textContent = photo.textContent;
      lightbox.classList.add("open");
    });
  });

  lightbox.addEventListener("click", function () {
    lightbox.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lightbox.classList.remove("open");
  });
}

// ---------- 7. Enquiry form validation ----------
const form = document.querySelector("#enquiry-form");

function setError(field, message) {
  const wrapper = field.closest(".field");
  wrapper.classList.add("invalid");
  wrapper.querySelector(".error").textContent = message;
}

function clearError(field) {
  field.closest(".field").classList.remove("invalid");
}

if (form) {
  // no past dates in the date picker
  const dateInput = form.querySelector("#date");
  dateInput.min = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", function (e) {
    e.preventDefault();   // stop the page from reloading

    const name = form.querySelector("#name");
    const phone = form.querySelector("#phone");
    const email = form.querySelector("#email");
    const topic = form.querySelector("#topic");
    const message = form.querySelector("#message");
    let isValid = true;

    [name, phone, email, topic, message].forEach(clearError);

    if (name.value.trim().length < 2) {
      setError(name, "Please enter your name.");
      isValid = false;
    }
    if (!/^[0-9]{10}$/.test(phone.value.trim())) {
      setError(phone, "Please enter a 10-digit phone number.");
      isValid = false;
    }
    if (email.value.trim() !== "" && !email.value.includes("@")) {
      setError(email, "Please enter a valid email address.");
      isValid = false;
    }
    if (topic.value === "") {
      setError(topic, "Please choose a topic.");
      isValid = false;
    }
    if (message.value.trim().length < 10) {
      setError(message, "Please write at least 10 characters.");
      isValid = false;
    }
    if (!isValid) return;

    // build the WhatsApp message with a template literal
    const orderType = form.querySelector('input[name="order-type"]:checked').value;
    const people = form.querySelector("#people").value;
    const text =
`New enquiry from the website
Name: ${name.value.trim()}
Phone: ${phone.value.trim()}
Email: ${email.value.trim() || "-"}
Topic: ${topic.value}
Type: ${orderType}
Date: ${dateInput.value || "-"}
People: ${people || "-"}
Message: ${message.value.trim()}`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
    document.querySelector(".form-message").classList.add("show");
    form.reset();
  });
}
