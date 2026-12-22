const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  loadProgress: () => ipcRenderer.invoke("load-progress"),
  saveProgress: (data) => ipcRenderer.invoke("save-progress", data),
  loadNotes: () => ipcRenderer.invoke("load-notes"),
  saveNotes: (data) => ipcRenderer.invoke("save-notes", data),
  loadDaily: () => ipcRenderer.invoke("load-daily"),
  saveDaily: (data) => ipcRenderer.invoke("save-daily", data),
  minimize: () => ipcRenderer.invoke("minimize"),
  maximize: () => ipcRenderer.invoke("maximize"),
  close: () => ipcRenderer.invoke("close"),
  notify: (title, body) => ipcRenderer.invoke("notify", title, body),
  fetchRoadmap: (url) => ipcRenderer.invoke("fetch-roadmap", url),
  showWindow: () => ipcRenderer.invoke("show-window")
});