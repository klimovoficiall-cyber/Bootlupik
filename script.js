document.addEventListener("DOMContentLoaded", () => {
  const clock = document.getElementById("clock");
  const weekday = document.getElementById("weekday");
  const date = document.getElementById("date");
  const month = document.getElementById("month");
  const home = document.getElementById("home");
  const appView = document.getElementById("appView");
  const panic = document.getElementById("panic");
  const screen = document.getElementById("screen");
  const appViewContent = document.getElementById("appViewContent");

  function updateClock() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    weekday.textContent = now.toLocaleDateString("ru-RU", { weekday: "long" }).toUpperCase();
    date.textContent = now.getDate();
    month.textContent = now.toLocaleDateString("ru-RU", { month: "long" }).toUpperCase();
  }
  updateClock();
  setInterval(updateClock, 30000);

  const descriptions = {
    "Настройки": ["⚙", "Настройки", "Здесь могли бы находиться параметры виртуального устройства."],
    "Safari": ["◉", "Safari", "Демонстрационный браузер. Настоящие сайты здесь не открываются."],
    "Фото": ["✿", "Фото", "Недавние снимки"],
    "Камера": ["◉", "Камера", "Виртуальная камера недоступна в этой демоверсии."],
    "App Store": ["A", "App Store", "Здесь пока нет приложений."],
    "Музыка": ["♫", "Музыка", "Ваша музыкальная библиотека пуста."],
    "Погода": ["☀", "Погода", "Погода: ясно. Это демонстрационные данные."],
    "Телефон": ["⌕", "Телефон", "Нет недавних вызовов."],
    "Сообщения": ["●", "Сообщения", "Нет новых сообщений."],
    "Браузер": ["◎", "Браузер", "Это просто экран браузера-муляжа."]
  };

  const samplePhotos = [
    ["Горы", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"],
    ["Озеро", "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=80"],
    ["Закат", "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=80"],
    ["Природа", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=80"]
  ];

  function openApp(name) {
    if (name === "BootLab") {
      home.classList.add("hidden");
      appView.classList.add("hidden");
      panic.classList.remove("hidden");
      return;
    }
    const info = descriptions[name] || ["□", name, "Демонстрационный экран приложения."];
    document.getElementById("viewIcon").textContent = info[0];
    document.getElementById("viewTitle").textContent = info[1];
    document.getElementById("viewDescription").textContent = info[2];

    const oldGallery = appViewContent.querySelector(".photos-gallery");
    if (oldGallery) oldGallery.remove();

    if (name === "Фото") {
      const gallery = document.createElement("div");
      gallery.className = "photos-gallery";
      samplePhotos.forEach(([label, src]) => {
        const tile = document.createElement("div");
        tile.className = "photo-tile";
        const img = document.createElement("img");
        img.src = src;
        img.alt = label;
        img.loading = "lazy";
        const caption = document.createElement("span");
        caption.textContent = label;
        tile.append(img, caption);
        gallery.append(tile);
      });
      appViewContent.append(gallery);
    }
    home.classList.add("hidden");
    appView.classList.remove("hidden");
  }

  function goHome() {
    appView.classList.add("hidden");
    home.classList.remove("hidden");
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-app]");
    if (button) {
      event.preventDefault();
      openApp(button.dataset.app);
    }
    if (event.target.closest("#backButton")) goHome();
  });

  // iPhone-style swipe up from the bottom edge closes the open app.
  let startY = null;
  let startX = null;
  screen.addEventListener("pointerdown", (event) => {
    const bounds = screen.getBoundingClientRect();
    const localY = event.clientY - bounds.top;
    if (localY >= bounds.height - 95 && !appView.classList.contains("hidden")) {
      startY = event.clientY;
      startX = event.clientX;
    } else {
      startY = null;
      startX = null;
    }
  });
  screen.addEventListener("pointerup", (event) => {
    if (startY === null) return;
    const deltaY = event.clientY - startY;
    const deltaX = Math.abs(event.clientX - startX);
    if (deltaY < -55 && deltaX < 100) goHome();
    startY = null;
    startX = null;
  });
  screen.addEventListener("pointercancel", () => {
    startY = null;
    startX = null;
  });
});