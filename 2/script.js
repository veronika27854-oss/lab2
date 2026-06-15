const hotOffers = [
  {
    name: "Apple iPhone 17 Pro 256GB Silver",
    price: 62999,
    image: "image/Apple iPhone 17 Pro Silver.jpg"
  },
  {
    name: "Samsung Galaxy S26 12/512Gb Sky Blue (SM-S942BLBHEUC)",
    price: 51999,
    image: "image/Samsung Galaxy S26 Sky Blue.jpg"
  },
  {
    name: "ASUS TUF Gaming A15 FA506NCG-HN185 Graphite Black",
    price: 36999,
    image: "image/ASUS TUF Gaming A15 Graphite Black.jpg"
  }
];

const carousel = document.getElementById("carousel");
hotOffers.forEach(product => {
  carousel.innerHTML += `
    <div class="offer-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price} грн</p>
    </div>
  `;
});

const news = [
  {
    title: "Надходження iPhone 17 Pro",
    date: "10.06.2026",
    status: "normal",
    text: "У магазині доступні нові смартфони iPhone 17 Pro."
  },
  {
    title: "Літній розпродаж",
    date: "12.06.2026",
    status: "important",
    text: "Знижки до 30% на ноутбуки."
  },
  {
    title: "Чорна п'ятниця",
    date: "15.06.2026",
    status: "critical",
    text: "Очікуються знижки до 70%."
  }
];

const newsContainer = document.getElementById("newsContainer");
news.forEach(item => {
  newsContainer.innerHTML += `
    <div class="news-card ${item.status}">
      <h3>${item.title}</h3>
      <p>${item.date}</p>
      <button class="showNews">Детальніше</button>
      <p class="newsText">${item.text}</p>
    </div>
  `;
});

document.querySelectorAll(".showNews").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.nextElementSibling.classList.toggle("active");
  });
});

const products = [
  {
    id: 1,
    name: "Apple iPhone 17 Pro 256GB Silver",
    category: "Смартфони",
    price: 62999,
    image: "image/Apple iPhone 17 Pro Silver.jpg"
  },
  {
    id: 2,
    name: "Samsung Galaxy S26 12/512Gb Sky Blue (SM-S942BLBHEUC)",
    category: "Смартфони",
    price: 51999,
    image: "image/Samsung Galaxy S26 Sky Blue.jpg"
  },
  {
    id: 3,
    name: "Acer Nitro V 15",
    category: "Ноутбуки",
    price: 48050,
    image: "image/Acer Nitro V 15.jpg"
  },
  {
    id: 4,
    name: "ASUS TUF Gaming A15",
    category: "Ноутбуки",
    price: 36999,
    image: "image/ASUS TUF Gaming A15 Graphite Black.jpg"
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    category: "Навушники",
    price: 9999,
    image: "image/AirPods Pro 2.jpg"
  }
];

const productsContainer = document.getElementById("productsContainer");
function showProducts(data) {
  productsContainer.innerHTML = "";
  data.forEach(product => {
    productsContainer.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p>${product.price} грн</p>
      </div>
    `;
  });
}

showProducts(products);

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    if (category === "Усі") {
      showProducts(products);
    } else {
      showProducts(products.filter(p => p.category === category));
    }
  });
});

document.getElementById("sortSelect").addEventListener("change", function () {
  let sorted = [...products];
  if (this.value === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (this.value === "cheap") {
    sorted.sort((a, b) => a.price - b.price);
  }
  if (this.value === "expensive") {
    sorted.sort((a, b) => b.price - a.price);
  }
  showProducts(sorted);
});

document.getElementById("priceBtn").addEventListener("click", () => {
  const min = Number(document.getElementById("minPrice").value) || 0;
  const max = Number(document.getElementById("maxPrice").value) || Infinity;
  showProducts(products.filter(p => p.price >= min && p.price <= max));
});

document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  showProducts(products.filter(p =>
    p.name.toLowerCase().includes(value)
  ));
});

const gallery = [
  {
    image: "image/Apple iPhone 17 Pro Silver.jpg",
    title: "iPhone 17 Pro",
    description: "Флагманський смартфон Apple."
  },
  {
    image: "image/Samsung Galaxy S26 Sky Blue.jpg",
    title: "Samsung S26",
    description: "Новий смартфон Samsung."
  },
  {
    image: "image/ASUS TUF Gaming A15 Graphite Black.jpg",
    title: "ASUS TUF",
    description: "Ігровий ноутбук."
  }
];

const galleryContainer = document.getElementById("galleryContainer");
gallery.forEach(item => {
  galleryContainer.innerHTML += `
    <div class="gallery-card">
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <button class="showDescription">Показати опис</button>
      <p class="description">${item.description}</p>
    </div>
  `;
});

document.querySelectorAll(".showDescription").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.nextElementSibling.classList.toggle("active");
  });
});

const subscribePopup = document.getElementById("subscribePopup");
if (localStorage.getItem("subscribe") !== "yes") {
  setTimeout(() => {
    subscribePopup.style.display = "block";
  }, 5000);
}

document.getElementById("acceptSubscribe").addEventListener("click", () => {
  localStorage.setItem("subscribe", "yes");
  subscribePopup.style.display = "none";
  alert("Дякуємо за підписку!");
});

document.getElementById("declineSubscribe").addEventListener("click", () => {
  subscribePopup.style.display = "none";
});

const adModal = document.getElementById("adModal");
setTimeout(() => {
  adModal.style.display = "flex";
  startAdTimer();
}, 15000);

function startAdTimer() {
  let seconds = 5;
  const timerText = document.getElementById("timer");
  const closeAd = document.getElementById("closeAd");
  const interval = setInterval(() => {
    seconds--;
    timerText.textContent = `Закрити через ${seconds} сек.`;
    if (seconds <= 0) {
      clearInterval(interval);
      timerText.textContent = "Можна закрити";
      closeAd.disabled = false;
    }
  }, 1000);
}

document.getElementById("closeAd").addEventListener("click", () => {
  adModal.style.display = "none";
});

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

loginBtn.addEventListener("click", () => {
  loginModal.style.display = "flex";
});

closeLogin.addEventListener("click", () => {
  loginModal.style.display = "none";
});

const cart = document.getElementById("cart");
const cartBtn = document.getElementById("cartBtn");
cartBtn.addEventListener("click", () => {
  cart.classList.toggle("show");
});

const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
