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
      panel.className = "flash-panel os-android";
      panel.innerHTML = `
        <div class="flash-os-header">
          <div class="flash-os-mark" id="flashMark">A</div>
          <div><div class="flash-kicker" id="flashKicker">ANDROID / AOSP</div><h3 id="flashOsTitle">Android Flash Console</h3></div>
        </div>
        <p class="flash-note" id="flashOsNote">Виртуальная прошивка. Все события и ошибки существуют только на этой странице.</p>
        <label class="flash-label" for="flashOs">Выбрать систему</label>
        <select class="flash-select" id="flashOs">
          <option value="android">Android / AOSP</option>
          <option value="hyper">Xiaomi HyperOS</option>
          <option value="linux">Linux / postmarketOS</option>
          <option value="ubuntu">Ubuntu Touch</option>
          <option value="ios">iOS (концепт)</option>
          <option value="windows">Windows Phone (концепт)</option>
          <option value="nothing">Nothing OS (концепт)</option>
        </select>
        <div class="flash-os-preview" id="flashPreview">
          <div class="flash-preview-top"><span id="flashPreviewName">ANDROID</span><span id="flashPreviewState">BOOT MANAGER</span></div>
          <div class="flash-preview-body"><div class="flash-preview-logo" id="flashLogo">◉</div><div id="flashPreviewLine">Waiting for virtual image…</div><div class="flash-preview-sub" id="flashPreviewSub">AOSP recovery environment</div></div>
        </div>
        <div class="flash-actions"><button class="flash-btn" id="flashStart">Прошить виртуально</button><button class="flash-btn secondary" id="flashReset">Сбросить</button></div>
        <div class="flash-progress"><span id="flashBar"></span></div>
        <div class="flash-status" id="flashStatus">Ожидание. Выбери ОС и запусти симуляцию.</div>
        <div class="flash-result" id="flashResult"></div>
        <div class="flash-terminal">
          <div class="terminal-title"><span>● ● ●</span><b id="terminalTitle">ANDROID SHELL — SIMULATED</b><span>LOCAL</span></div>
          <div class="terminal-screen" id="terminalScreen" role="log" aria-live="polite"><div class="terminal-welcome">BootLab Virtual Terminal v1.0<br>Это учебная консоль внутри сайта. Команды ничего не выполняют на телефоне.<br>Введи <b>help</b>, чтобы посмотреть список команд.</div></div>
          <form class="terminal-form" id="terminalForm" autocomplete="off">
            <label for="terminalInput">guest@bootlab:~$</label>
            <input id="terminalInput" type="text" spellcheck="false" autocapitalize="off" placeholder="введи команду…" />
            <button type="submit">↵</button>
          </form>
        </div>
        <div class="flash-label">Ручной просмотр системных ошибок</div>
        <div class="flash-errors">
          <button class="flash-error-btn" data-error="bootloop">BOOTLOOP</button>
          <button class="flash-error-btn" data-error="kernel">KERNEL PANIC</button>
          <button class="flash-error-btn" data-error="mount">FAILED TO MOUNT</button>
          <button class="flash-error-btn" data-error="edl">EDL MODE</button>
          <button class="flash-error-btn" data-error="verity">AVB / VERITY</button>
          <button class="flash-error-btn" data-error="init">INIT CRASH</button>
          <button class="flash-error-btn" data-error="slot">SLOT A/B ERROR</button>
          <button class="flash-error-btn" data-error="watchdog">WATCHDOG</button>
          <button class="flash-error-btn" data-error="ramdisk">RAMDISK ERROR</button>
          <button class="flash-error-btn" data-error="signature">SIGNATURE FAIL</button>
          <button class="flash-error-btn" data-error="storage">I/O STORAGE</button>
          <button class="flash-error-btn" data-error="recovery">RECOVERY FAIL</button>
          <button class="flash-error-btn" data-error="bootmgr">BOOT MANAGER</button>
          <button class="flash-error-btn" data-error="services">SYSTEM SERVICES</button>
        </div>
        <pre class="flash-error-output" id="flashError"></pre>
      `;
      appViewContent.append(panel);
      const status = panel.querySelector("#flashStatus");
      const bar = panel.querySelector("#flashBar");
      const output = panel.querySelector("#flashError");
      const result = panel.querySelector("#flashResult");
      const osSelect = panel.querySelector("#flashOs");
      const previewLine = panel.querySelector("#flashPreviewLine");
      const previewSub = panel.querySelector("#flashPreviewSub");
      const previewName = panel.querySelector("#flashPreviewName");
      const previewState = panel.querySelector("#flashPreviewState");
      const terminalScreen = panel.querySelector("#terminalScreen");
      const terminalForm = panel.querySelector("#terminalForm");
      const terminalInput = panel.querySelector("#terminalInput");
      const terminalTitle = panel.querySelector("#terminalTitle");
      let commandHistory = [];
      let historyIndex = 0;
      function writeTerminal(command, lines) {
        const row = document.createElement("div");
        row.className = "terminal-command";
        row.textContent = "guest@bootlab:~$ " + command;
        terminalScreen.append(row);
        const outputRow = document.createElement("div");
        outputRow.className = "terminal-output";
        outputRow.textContent = lines;
        terminalScreen.append(outputRow);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
      }
      function runVirtualCommand(raw) {
        const command = raw.trim();
        if (!command) return;
        const key = osSelect.value;
        const osNames = {android:"Android AOSP 16 (BootLab virtual)",hyper:"Xiaomi HyperOS concept",linux:"postmarketOS / Linux 6.8.0-bootlab",ubuntu:"Ubuntu Touch concept",ios:"iOS concept (not real iOS)",windows:"Windows Phone concept",nothing:"Nothing OS concept"};
        const commands = {
          help: "Доступные команды:\nhelp       — список команд\nclear      — очистить экран\nuname -a   — сведения о виртуальном ядре\nls         — список виртуальных каталогов\npwd        — текущий каталог\nwhoami     — текущий пользователь\ncat /etc/os-release — информация об ОС\ndf -h      — виртуальное хранилище\nfree -h    — виртуальная память\ndmesg      — последние сообщения загрузки\nfastboot devices — виртуальные устройства\nadb devices      — виртуальные устройства\nreboot     — перезапустить симуляцию\nflash status — статус виртуальной прошивки\n\nКоманды работают только в этой консоли.",
          "uname -a": "Linux bootlab 6.8.0-bootlab #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux (SIMULATED)",
          ls: "system/  vendor/  boot/  recovery/  data/  metadata/  initramfs/",
          pwd: "/home/guest",
          whoami: "guest (virtual user)",
          "cat /etc/os-release": "NAME=\"" + osNames[key] + "\"\nID=bootlab\nPRETTY_NAME=\"" + osNames[key] + "\"\nSIMULATION=true",
          "df -h": "Filesystem      Size  Used Avail Use%\n/dev/vda1       32G   8G   24G  25% (virtual)",
          "free -h": "              total   used   free\nMem:          4.0Gi  1.1Gi  2.9Gi (virtual)",
          dmesg: "[    0.000] BootLab virtual kernel started\n[    0.120] Virtual storage detected\n[    0.340] Init process running\n[    0.510] UI session ready",
          "fastboot devices": "(no physical devices)\nbootlab-virtual    SIMULATOR",
          "adb devices": "List of devices attached\nbootlab-virtual    device (SIMULATED)",
          "flash status": "Firmware simulator: READY\nTarget: " + osNames[key] + "\nPhysical device access: NONE"
        };
        if (command === "clear") { terminalScreen.replaceChildren(); return; }
        if (command === "reboot") {
          writeTerminal(command, "Rebooting virtual device…\n[ OK ] Boot simulation restarted. No real device was rebooted.");
          previewState.textContent = "REBOOTED";
          previewLine.textContent = profiles[key].line;
          bar.style.width = "0%";
          return;
        }
        if (Object.prototype.hasOwnProperty.call(commands, command)) {
          writeTerminal(command, commands[command]);
          return;
        }
        writeTerminal(command, "command not found: " + command + "\nType 'help' to see supported virtual commands.");
      }
      terminalForm.addEventListener("submit", event => {
        event.preventDefault();
        const command = terminalInput.value;
        if (!command.trim()) return;
        commandHistory.push(command);
        historyIndex = commandHistory.length;
        runVirtualCommand(command);
        terminalInput.value = "";
      });
      terminalInput.addEventListener("keydown", event => {
        if (event.key === "ArrowUp") {
          event.preventDefault();
          if (historyIndex > 0) terminalInput.value = commandHistory[--historyIndex];
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          if (historyIndex < commandHistory.length - 1) terminalInput.value = commandHistory[++historyIndex];
          else { historyIndex = commandHistory.length; terminalInput.value = ""; }
        }
      });
      const profiles = {
        android: {cls:"os-android",name:"ANDROID",kicker:"ANDROID / AOSP",title:"Android Flash Console",mark:"A",logo:"◉",line:"Waiting for virtual image…",sub:"AOSP recovery environment",states:["Checking boot image","Verifying virtual partitions","Starting Android runtime"],success:"ANDROID SYSTEM READY",chance:38},
        hyper: {cls:"os-hyper",name:"HYPEROS",kicker:"XIAOMI / HYPEROS",title:"HyperOS MiFlash UI",mark:"mi",logo:"◈",line:"MiFlash virtual session ready",sub:"HyperOS fastboot concept",states:["Checking super image","Verifying dynamic partitions","Starting HyperOS UI"],success:"HYPEROS BOOTED",chance:34},
        linux: {cls:"os-linux",name:"GNU/LINUX",kicker:"LINUX / POSTMARKETOS",title:"Linux Boot Terminal",mark:"$",logo:"⌘",line:"root@bootlab:~# _",sub:"initramfs environment",states:["Loading kernel image","Mounting virtual rootfs","Starting init process"],success:"LINUX LOGIN READY",chance:45},
        ubuntu: {cls:"os-ubuntu",name:"UBUNTU TOUCH",kicker:"UBPORTS / UBUNTU TOUCH",title:"UBports Installer UI",mark:"u",logo:"◉",line:"Ubuntu Touch installer idle",sub:"Recovery and system image concept",states:["Checking system image","Preparing virtual system","Launching Lomiri shell"],success:"UBUNTU TOUCH STARTED",chance:40},
        ios: {cls:"os-ios",name:"iOS CONCEPT",kicker:"APPLE / IOS CONCEPT",title:"Apple Restore Interface",mark:"●",logo:"●",line:"Waiting for restore package",sub:"Illustrative interface — not real iOS",states:["Inspecting restore bundle","Checking virtual firmware","Starting SpringBoard concept"],success:"IOS CONCEPT LOADED",chance:28},
        windows: {cls:"os-windows",name:"WINDOWS PHONE",kicker:"WINDOWS / MOBILE CONCEPT",title:"Windows Device Recovery",mark:"⊞",logo:"⊞",line:"Device recovery is standing by",sub:"Windows Phone visual concept",states:["Checking FFU package","Preparing virtual image","Starting mobile shell"],success:"WINDOWS MOBILE STARTED",chance:36},
        nothing: {cls:"os-nothing",name:"NOTHING OS",kicker:"NOTHING / OS CONCEPT",title:"Nothing Flash Interface",mark:"·",logo:"⠿",line:"Glyph recovery waiting",sub:"Nothing OS visual concept",states:["Scanning virtual payload","Checking system slots","Starting Glyph interface"],success:"NOTHING OS STARTED",chance:34}
      };
      const errorCatalog = {
        bootloop:{title:"BOOTLOOP",text:"BOOT: restart detected (SIMULATED)\nThe virtual startup sequence returned to its beginning.\nState: repeated boot attempt."},
        kernel:{title:"KERNEL PANIC",text:"Kernel panic - not syncing: fatal exception\nCPU: 0 PID: 1 Comm: init\nCall Trace:\n bootlab_virtual_fault+0x20/0x40\n panic+0x118/0x2f0"},
        mount:{title:"FAILED TO MOUNT",text:"VFS: virtual root filesystem unavailable\nMount stage: FAILED (SIMULATED)\nThe demo cannot continue booting."},
        edl:{title:"EDL MODE",text:"EMERGENCY DOWNLOAD STATE (SIMULATED)\nVirtual device state: 9008-like screen\nNo USB device is accessed."},
        verity:{title:"AVB / VERITY",text:"Verified Boot: verification result invalid (SIMULATED)\nVirtual boot state: verification warning\nNo real security settings are changed."},
        init:{title:"INIT CRASH",text:"init: critical virtual process stopped\nKernel panic - not syncing: init process failure"},
        slot:{title:"SLOT A/B ERROR",text:"BOOT CONTROL: virtual slot metadata mismatch\nActive slot: _ (SIMULATED)\nFallback state: unavailable in this demo."},
        watchdog:{title:"WATCHDOG",text:"watchdog: virtual boot stage timed out\nSystem state: watchdog restart requested (SIMULATED)."},
        ramdisk:{title:"RAMDISK ERROR",text:"initramfs: virtual archive could not be read\nEarly userspace startup failed (SIMULATED)."},
        signature:{title:"SIGNATURE FAIL",text:"IMAGE CHECK: simulated signature mismatch\nRestore process stopped at verification stage."},
        storage:{title:"I/O STORAGE",text:"blk_update_request: virtual I/O error\nStorage state: read failure (SIMULATED)."},
        recovery:{title:"RECOVERY FAIL",text:"Recovery environment did not start (SIMULATED)\nVirtual recovery state: unavailable."},
        bootmgr:{title:"BOOT MANAGER",text:"BOOT MANAGER: no valid virtual boot entry\nStartup selection failed (SIMULATED)."},
        services:{title:"SYSTEM SERVICES",text:"system_server: virtual service startup failed\nUI session could not be created (SIMULATED)."}
      };
      // Each OS has its own weighted failure table. Success is deliberately rare.
      const weights = {
        android:{bootloop:18,kernel:12,mount:10,verity:12,init:10,slot:9,watchdog:7,ramdisk:6,signature:5,storage:4,recovery:3,bootmgr:2,services:2,edl:0},
        hyper:{bootloop:17,kernel:8,mount:8,verity:16,init:8,slot:13,watchdog:6,ramdisk:5,signature:7,storage:4,recovery:3,bootmgr:2,services:1,edl:2},
        linux:{bootloop:10,kernel:23,mount:18,verity:3,init:14,slot:2,watchdog:8,ramdisk:9,signature:2,storage:5,recovery:3,bootmgr:1,services:2,edl:0},
        ubuntu:{bootloop:13,kernel:10,mount:13,verity:5,init:12,slot:3,watchdog:8,ramdisk:10,signature:5,storage:5,recovery:10,bootmgr:2,services:4,edl:0},
        ios:{bootloop:12,kernel:2,mount:2,verity:0,init:4,slot:3,watchdog:8,ramdisk:3,signature:25,storage:7,recovery:15,bootmgr:12,services:10,edl:0},
        windows:{bootloop:13,kernel:3,mount:4,verity:0,init:4,slot:5,watchdog:9,ramdisk:3,signature:16,storage:6,recovery:15,bootmgr:15,services:10,edl:0},
        nothing:{bootloop:18,kernel:8,mount:7,verity:12,init:9,slot:10,watchdog:7,ramdisk:5,signature:8,storage:5,recovery:4,bootmgr:2,services:3,edl:5}
      };
      let runToken = 0;
      function updateOs() {
        const key = osSelect.value;
        const p = profiles[key];
        terminalTitle.textContent = p.name + " — SIMULATED SHELL";
        terminalScreen.replaceChildren();
        const welcome = document.createElement("div");
        welcome.className = "terminal-welcome";
        welcome.textContent = "BootLab Virtual Terminal · " + p.name + "\\nType help to list available commands.";
        terminalScreen.append(welcome);
        panel.className = "flash-panel " + p.cls;
        panel.querySelector("#flashMark").textContent = p.mark;
        panel.querySelector("#flashKicker").textContent = p.kicker;
        panel.querySelector("#flashOsTitle").textContent = p.title;
        panel.querySelector("#flashLogo").textContent = p.logo;
        previewName.textContent = p.name;
        previewState.textContent = "BOOT MANAGER";
        previewLine.textContent = p.line;
        previewSub.textContent = p.sub;
        const osWeights = weights[key];
        const weightTotal = Object.values(osWeights).reduce((sum, weight) => sum + weight, 0);
        status.textContent = "Успех: " + p.chance + "% · Ошибка: " + (100 - p.chance) + "%. Вероятности ошибок зависят от выбранной ОС.";
        panel.querySelectorAll("[data-error]").forEach(button => {
          const errorKey = button.dataset.error;
          const chance = Math.round((100 - p.chance) * osWeights[errorKey] / weightTotal);
          button.textContent = errorCatalog[errorKey].title + " · " + chance + "%";
        });
        result.textContent = "";
        output.classList.remove("visible");
        bar.style.width = "0%";
      }
      osSelect.addEventListener("change", () => { runToken++; updateOs(); });
      updateOs();

      function applyHomeSkin(key) {
        screen.classList.remove("home-os-nothing");
        if (key === "nothing") {
          screen.classList.add("home-os-nothing");
          document.getElementById("weekday").textContent = "NOTHING TECHNOLOGY";
          document.getElementById("month").textContent = "DOT MATRIX INTERFACE";
        } else {
          updateClock();
        }
      }

      function showError(key) {
        const item = errorCatalog[key];
        runToken++;
        let crash = screen.querySelector("#systemCrashScreen");
        if (!crash) {
          crash = document.createElement("section");
          crash.id = "systemCrashScreen";
          crash.className = "system-crash-screen";
          crash.setAttribute("role", "alert");
          crash.setAttribute("aria-live", "assertive");
          screen.append(crash);
        }
        home.classList.add("hidden");
        appView.classList.add("hidden");
        panic.classList.add("hidden");
        crash.innerHTML = "";
        const top = document.createElement("div");
        top.className = "crash-topline";
        top.textContent = "BOOTLAB SYSTEM FAILURE";
        const icon = document.createElement("div");
        icon.className = "crash-sad";
        icon.textContent = ":(";
        const title = document.createElement("h1");
        title.textContent = item.title;
        const subtitle = document.createElement("p");
        subtitle.className = "crash-subtitle";
        subtitle.textContent = "Произошла критическая системная ошибка.";
        const details = document.createElement("pre");
        details.className = "crash-details";
        details.textContent = item.text + "\n\nSIMULATION ONLY — NO REAL DEVICE ERROR";
        const hint = document.createElement("p");
        hint.className = "crash-hint";
        hint.textContent = "Система остановлена. Для продолжения требуется перезагрузка.";
        const reboot = document.createElement("button");
        reboot.className = "crash-reboot";
        reboot.type = "button";
        reboot.textContent = "⏻  Перезагрузить";
        reboot.addEventListener("click", () => {
          crash.remove();
          home.classList.remove("hidden");
          appView.classList.add("hidden");
          panic.classList.add("hidden");
          runToken++;
        });
        crash.append(top, icon, title, subtitle, details, hint, reboot);
      }
      panel.querySelector("#flashStart").addEventListener("click", () => {
        const token = ++runToken;
        const key = osSelect.value;
        const p = profiles[key];
        const steps = p.states;
        let n = 0;
        let outcome = null;
        const pool = weights[key];
        const totalWeight = Object.values(pool).reduce((sum, weight) => sum + weight, 0);
        const roll = Math.random() * totalWeight;
        let cursor = 0;
        for (const [errorKey, weight] of Object.entries(pool)) {
          cursor += weight;
          if (roll < cursor) { outcome = errorKey; break; }
        }
        if (!outcome) outcome = Object.keys(pool).find(k => pool[k] > 0);
        const success = Math.random() * 100 < p.chance;
        output.classList.remove("visible");
        result.textContent = "";
        result.className = "flash-result";
        bar.style.width = "0%";
        status.textContent = "Запуск " + p.name + " — проверка виртуального образа…";
        previewState.textContent = "INSTALLING";
        const tick = () => {
          if (token !== runToken) return;
          const pct = Math.round(((n + 1) / (steps.length + 1)) * 100);
          bar.style.width = pct + "%";
          previewLine.textContent = steps[n] + "…";
          status.textContent = "[" + String(pct).padStart(3," ") + "%] " + steps[n] + "…";
          n++;
          if (n < steps.length) setTimeout(tick, 700);
          else setTimeout(() => {
            if (token !== runToken) return;
            if (success) {
              bar.style.width = "100%";
              previewState.textContent = "SYSTEM READY";
              applyHomeSkin(key);
              previewLine.textContent = p.success;
              previewSub.textContent = "Virtual first boot completed";
              status.textContent = "Редкий удачный исход! Виртуальная установка завершена.";
              result.textContent = "✓ УСПЕШНАЯ ПЕРЕПРОШИВКА — " + p.name;
              result.className = "flash-result succeeded";
            } else {
              bar.style.width = "100%";
              showError(outcome);
              status.textContent = "Симуляция завершилась ошибкой. Попробуй другую ОС.";
            }
          }, 450);
        };
        tick();
      });
      panel.querySelector("#flashReset").addEventListener("click", () => {
        if (screen.querySelector("#systemCrashScreen")) return;
        runToken++;
        updateOs();
        status.textContent = "Сброшено. Виртуальное устройство готово.";
        previewState.textContent = "BOOT MANAGER";
        previewLine.textContent = profiles[osSelect.value].line;
      });
      panel.querySelectorAll("[data-error]").forEach(button => button.addEventListener("click", () => {
        runToken++;
        bar.style.width = "0%";
        showError(button.dataset.error);
        status.textContent = "Ручной просмотр ошибки. Никаких действий с устройством нет.";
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