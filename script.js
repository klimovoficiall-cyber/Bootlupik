document.addEventListener("DOMContentLoaded", () => {
  const clock = document.getElementById("clock");
  const weekday = document.getElementById("weekday");
  const date = document.getElementById("date");
  const month = document.getElementById("month");
  const home = document.getElementById("home");
  const appView = document.getElementById("appView");
  const panic = document.getElementById("panic");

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
    "Фото": ["✿", "Фото", "В вашей медиатеке пока нет фотографий."],
    "Камера": ["◉", "Камера", "Виртуальная камера недоступна в этой демоверсии."],
    "App Store": ["A", "App Store", "Здесь пока нет приложений."],
    "Музыка": ["♫", "Музыка", "Ваша музыкальная библиотека пуста."],
    "Погода": ["☀", "Погода", "Погода: ясно. Это демонстрационные данные."],
    "Телефон": ["⌕", "Телефон", "Нет недавних вызовов."],
    "Сообщения": ["●", "Сообщения", "Нет новых сообщений."],
    "Браузер": ["◎", "Браузер", "Это просто экран браузера-муляжа."]
  };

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
    home.classList.add("hidden");
    appView.classList.remove("hidden");
  }

  // Делегирование событий надёжнее для мыши и сенсорного экрана.
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-app]");
    if (button) {
      event.preventDefault();
      openApp(button.dataset.app);
    }
    if (event.target.closest("#backButton")) {
      appView.classList.add("hidden");
      home.classList.remove("hidden");
    }
  });
});