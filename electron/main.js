const { app, BrowserWindow, ipcMain, Notification, Tray, Menu, nativeImage } = require("electron");
const path = require("path");
const fs = require("fs");

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
}

app.on("second-instance", () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  }
});

const isDev = !app.isPackaged;
let mainWindow = null;
let tray = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 780,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: "#07070b",
    frame: false,
    titleBarStyle: "hidden",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (isDev) {
    mainWindow.loadURL("http://localhost:5173");
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  mainWindow.on("close", (e) => {
    if (tray && !app.isQuitting) {
      e.preventDefault();
      mainWindow.hide();
    }
  });
}

function createTray() {
  const iconPath = path.join(__dirname, "icon.png");
  let icon;
  if (fs.existsSync(iconPath)) {
    icon = nativeImage.createFromPath(iconPath);
  } else {
    icon = nativeImage.createEmpty();
  }

  tray = new Tray(icon);
  tray.setToolTip("JAGWAR Roadmap");

  const menu = Menu.buildFromTemplate([
    {
      label: "Open",
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
        }
      }
    },
    {
      label: "Quit",
      click: () => {
        app.isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setContextMenu(menu);

  tray.on("double-click", () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

const progressFile = path.join(app.getPath("userData"), "progress.json");
const notesFile = path.join(app.getPath("userData"), "notes.json");
const dailyFile = path.join(app.getPath("userData"), "daily.json");

function readJSON(file, fallback) {
  try {
    if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {}
  return fallback;
}

ipcMain.handle("load-progress", () => readJSON(progressFile, {}));
ipcMain.handle("save-progress", (_e, data) => {
  fs.writeFileSync(progressFile, JSON.stringify(data, null, 2));
  return true;
});

ipcMain.handle("load-notes", () => readJSON(notesFile, {}));
ipcMain.handle("save-notes", (_e, data) => {
  fs.writeFileSync(notesFile, JSON.stringify(data, null, 2));
  return true;
});

ipcMain.handle("load-daily", () => readJSON(dailyFile, {}));
ipcMain.handle("save-daily", (_e, data) => {
  fs.writeFileSync(dailyFile, JSON.stringify(data, null, 2));
  return true;
});

ipcMain.handle("notify", (_e, title, body) => {
  if (Notification.isSupported()) {
    new Notification({ title, body }).show();
  }
});

ipcMain.handle("minimize", () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.handle("maximize", () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) mainWindow.unmaximize();
    else mainWindow.maximize();
  }
});

ipcMain.handle("close", () => {
  if (mainWindow) mainWindow.hide();
});

ipcMain.handle("fetch-roadmap", async (_e, url) => {
  try {
    const res = await fetch(url);
    return await res.json();
  } catch {
    return null;
  }
});

ipcMain.handle("show-window", () => {
  if (mainWindow) mainWindow.show();
});

if (gotTheLock) {
  app.whenReady().then(() => {
    createWindow();
    createTray();
  });
}

app.on("before-quit", () => {
  app.isQuitting = true;
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});