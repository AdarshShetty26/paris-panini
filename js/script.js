// =========================================================
// Paris Panini - script.js
// Plain JavaScript (no libraries). Loaded with "defer".
// =========================================================

// ---------- Business details (edit here) ----------
const PHONE = "+918047361213";
const EMAIL = "mail@parispanini.com";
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
// Prices in rupees (Half / Full for paninis), GST extra.
const menuItems = [
  { name: "Laura", category: "Paninis", description: "Fresh mozzarella, sun-dried tomatoes, creamy basil pesto.", price: "235 / 360", veg: true },
  { name: "Sophie", category: "Paninis", description: "Marinated olives, feta, cucumber, fried onions, sriracha aioli.", price: "250 / 375", veg: true },
  { name: "Estelle", category: "Paninis", description: "Roasted zucchini, bell pepper, fresh mozzarella, jalapeno, olive tapenade.", price: "260 / 395", veg: true },
  { name: "Julie", category: "Paninis", description: "Herbed paneer, bell pepper, mozzarella, creamy pesto, onion rings.", price: "280 / 455", veg: true },
  { name: "Mathieu", category: "Paninis", description: "Chicken dipped in French gravy, onion rings, garlic aioli. Served with French Dip.", price: "290 / 470", veg: false },
  { name: "Hugo", category: "Paninis", description: "Fried chicken, fresh mozzarella, sun-dried tomatoes, basil, sriracha aioli.", price: "290 / 470", veg: false },
  { name: "Michel", category: "Paninis", description: "Peri peri chicken, fresh mozzarella, sliced onion, garlic aioli.", price: "265 / 410", veg: false },
  { name: "Jacques", category: "Paninis", description: "Garlic butter prawns, sun-dried tomatoes, lettuce, onion rings, garlic aioli.", price: "340 / 530", veg: false },
  { name: "Roasted Veggies & Mozzarella", category: "Wraps", description: "Bell pepper, zucchini, jalapeno, mozzarella, olive tapenade.", price: "325", veg: true },
  { name: "Herbed Paneer & Bell Pepper", category: "Wraps", description: "Herbed paneer, bell pepper, mozzarella, creamy pesto, onion rings.", price: "335", veg: true },
  { name: "French Dipped Chicken", category: "Wraps", description: "Chicken in French roast gravy, onion rings, garlic aioli. Served with French Dip.", price: "345", veg: false },
  { name: "Peri-Peri Chicken & Mozzarella", category: "Wraps", description: "Peri peri chicken, fresh mozzarella, sliced onion, garlic aioli.", price: "335", veg: false },
  { name: "Classic Salted Fries", category: "Fries & Sides", description: "With homemade ketchup and roasted garlic mayo.", price: "280", veg: true },
  { name: "Cajun Spiced Fries", category: "Fries & Sides", description: "With homemade ketchup and roasted garlic mayo.", price: "290", veg: true },
  { name: "Cheese Fries", category: "Fries & Sides", description: "Fries with our in-house cheese sauce.", price: "310", veg: true },
  { name: "Loaded Chicken Fries", category: "Fries & Sides", description: "Peri peri or crispy chicken, fried onions, cheese sauce.", price: "380", veg: false },
  { name: "French Dip", category: "Fries & Sides", description: "Homemade dipping sauce made from chicken jus.", price: "80", veg: false },
  { name: "Penne Arrabiata", category: "Pasta", description: "Spiced tomato sauce, grilled vegetables, olives, basil.", price: "410", veg: true },
  { name: "Penne Alfredo", category: "Pasta", description: "Parmesan cream sauce, grilled vegetables, olives.", price: "420", veg: true },
  { name: "Classic Mac & Cheese", category: "Pasta", description: "Macaroni in a creamy cheddar sauce.", price: "410", veg: true },
  { name: "Caesar Salad", category: "Salads & Soups", description: "Romaine, olives, sun-dried tomatoes, parmesan, croutons. Classic / chicken / bacon.", price: "325 / 395 / 445", veg: false },
  { name: "Truffled Mushroom Soup", category: "Salads & Soups", description: "Three mushrooms, truffle oil and feta, with house bread.", price: "230 / 320", veg: true },
  { name: "Nutella Crepe", category: "Crepes & Desserts", description: "Eggless crepe with Nutella, whipped cream, almonds and vanilla ice cream.", price: "310", veg: true },
  { name: "Salted Caramel & Biscuit Crepe", category: "Crepes & Desserts", description: "Salted caramel cream, whipped cream, biscuit chunks.", price: "310", veg: true },
  { name: "Traditional Tiramisu", category: "Crepes & Desserts", description: "Classic Italian way, with coffee ice cream. Contains egg.", price: "340", veg: false },
  { name: "Chunky Chocolate Cookie", category: "Crepes & Desserts", description: "Freshly baked, with dark chocolate chunks.", price: "190", veg: true },
  { name: "European Hot Chocolate", category: "Drinks", description: "Dark and rich, with a French vanilla biscuit.", price: "330", veg: true },
  { name: "Cold Coffee", category: "Drinks", description: "Classic or hazelnut.", price: "265 / 295", veg: true },
  { name: "Homemade Ginger Ale", category: "Drinks", description: "Made in-house.", price: "230", veg: true },
  { name: "French Vanilla Biscuit Shake", category: "Drinks", description: "Thick shake with our vanilla biscuits.", price: "300", veg: true }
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
  const categories = ["Paninis", "Wraps", "Fries & Sides", "Pasta", "Salads & Soups", "Crepes & Desserts", "Drinks"];
  let html = "";

  categories.forEach(function (category) {
    const itemsInCategory = matches.filter(item => item.category === category);
    if (itemsInCategory.length === 0) return;

    html += `<section class="menu-category"><h2>${category}</h2><div class="menu-list">`;
    itemsInCategory.forEach(function (item) {
      const vegTag = item.veg ? '<span class="tag">Veg</span>' : "";
      html += `<article class="menu-item"><div class="menu-row"><h3>${item.name}${vegTag}</h3><span class="menu-price">Rs. ${item.price}</span></div><p>${item.description}</p></article>`;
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
  const lightboxImg = lightbox.querySelector("img");
  const lightboxText = lightbox.querySelector("p");

  document.querySelectorAll(".gallery button").forEach(function (button) {
    button.addEventListener("click", function () {
      const photo = button.querySelector("img");
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt;
      lightboxText.textContent = photo.alt;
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

    // build the email with a template literal
    const orderType = form.querySelector('input[name="order-type"]:checked').value;
    const people = form.querySelector("#people").value;
    const subject = `Website enquiry: ${topic.value} - ${name.value.trim()}`;
    const body =
`Name: ${name.value.trim()}
Phone: ${phone.value.trim()}
Email: ${email.value.trim() || "-"}
Topic: ${topic.value}
Type: ${orderType}
Date: ${dateInput.value || "-"}
People: ${people || "-"}

Message:
${message.value.trim()}`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector(".form-message").classList.add("show");
    form.reset();
  });
}
