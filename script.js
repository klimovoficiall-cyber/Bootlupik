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
    "Браузер": ["◎", "Браузер", "Это просто экран браузера-муляжа."],
    "Прошивка": ["↻", "FlashLab", "Виртуальная лаборатория прошивок"]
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

    appViewContent.querySelectorAll(".photos-gallery,.flash-panel").forEach(el => el.remove());

    if (name === "Прошивка") {
      const panel = document.createElement("div");
      panel.className = "flash-panel";
      panel.innerHTML = `
        <div class="flash-kicker">BOOTLAB / VIRTUAL DEVICE</div>
        <h3>Firmware Lab</h3>
        <p class="flash-note">Только браузерная симуляция. Настоящий телефон не подключается, разделы памяти не меняются.</p>
        <label class="flash-label" for="flashOs">Операционная система</label>
        <select class="flash-select" id="flashOs">
          <option>Android / AOSP</option><option>Linux (postmarketOS)</option><option>Ubuntu Touch</option><option>iOS (концепт)</option><option>Windows Phone (концепт)</option><option>HyperOS (концепт)</option><option>Nothing OS (концепт)</option>
        </select>
        <div class="flash-actions"><button class="flash-btn" id="flashStart">Начать симуляцию</button><button class="flash-btn secondary" id="flashReset">Сбросить</button></div>
        <div class="flash-progress"><span id="flashBar"></span></div>
        <div class="flash-status" id="flashStatus">Ожидание команды. Выбери систему.</div>
        <div class="flash-label">Вызвать виртуальную ошибку</div>
        <div class="flash-errors">
          <button class="flash-error-btn" data-error="bootloop">BOOTLOOP</button>
          <button class="flash-error-btn" data-error="kernel">KERNEL PANIC</button>
          <button class="flash-error-btn" data-error="mount">FAILED TO MOUNT</button>
          <button class="flash-error-btn" data-error="edl">EDL MODE</button>
          <button class="flash-error-btn" data-error="verity">AVB / VERITY</button>
          <button class="flash-error-btn" data-error="init">INIT CRASH</button>
        </div>
        <pre class="flash-error-output" id="flashError"></pre>
      `;
      appViewContent.append(panel);
      const status = panel.querySelector("#flashStatus");
      const bar = panel.querySelector("#flashBar");
      const output = panel.querySelector("#flashError");
      let runToken = 0;
      panel.querySelector("#flashStart").addEventListener("click", () => {
        const token = ++runToken;
        const os = panel.querySelector("#flashOs").value;
        const steps = ["Проверка виртуального образа…","Проверка совместимости…","Подготовка виртуальных разделов…","Запись демонстрационных данных…","Проверка загрузочной записи…","Готово: виртуальная система загружена."];
        let n = 0;
        output.classList.remove("visible");
        bar.style.width = "0%";
        status.textContent = os + ": запуск симуляции…";
        const tick = () => {
          if (token !== runToken) return;
          status.textContent = steps[n];
          bar.style.width = Math.round(((n + 1) / steps.length) * 100) + "%";
          n++;
          if (n < steps.length) setTimeout(tick, 650);
          else status.textContent += " Реальное устройство не затронуто.";
        };
        tick();
      });
      panel.querySelector("#flashReset").addEventListener("click", () => {
        runToken++;
        bar.style.width = "0%";
        status.textContent = "Симуляция сброшена. Устройство виртуальное.";
        output.classList.remove("visible");
      });
      const errors = {
        bootloop: "BOOT FAILED\nDevice entered a simulated boot loop.\nCause: virtual boot process restarted repeatedly.",
        kernel: "Kernel panic - not syncing: Fatal exception\nCPU: 0 PID: 1 Comm: init\nCall Trace:\n bootlab_fault+0x20/0x40\n panic+0x118/0x2f0",
        mount: "VFS: Unable to mount root fs on unknown-block(0,0)\nKernel panic - not syncing: VFS mount failure",
        edl: "QUALCOMM HS-USB 9008 (SIMULATED)\nEDL MODE\nVirtual emergency download state. No USB device is accessed.",
        verity: "dm-verity: data corruption detected (SIMULATED)\nAVB: verification failed\nBoot state: orange",
        init: "init: critical process exited (SIMULATED)\nKernel panic - not syncing: Attempted to terminate init!"
      };
      panel.querySelectorAll("[data-error]").forEach(button => button.addEventListener("click", () => {
        runToken++;
        bar.style.width = "0%";
        status.textContent = "Вызвана учебная ошибка: " + button.dataset.error.toUpperCase();
        output.textContent = errors[button.dataset.error];
        output.classList.add("visible");
      }));
    }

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