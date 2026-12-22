<div align="center">

# JAGWAR Roadmap

**The complete Game Hacking learning roadmap — from C++ basics to ESP, aimbot, and anti-cheat research.**

[![GitHub release](https://img.shields.io/github/v/release/djo755/JAGWAR-RoadMap?style=flat-square&color=8b5cf6)](https://github.com/djo755/JAGWAR-RoadMap/releases)
[![GitHub stars](https://img.shields.io/github/stars/djo755/JAGWAR-RoadMap?style=flat-square&color=8b5cf6)](https://github.com/djo755/JAGWAR-RoadMap/stargazers)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows-lightgrey?style=flat-square)](https://github.com/djo755/JAGWAR-RoadMap/releases)
[![Languages](https://img.shields.io/badge/languages-6-8b5cf6?style=flat-square)](#-languages)

<img src="https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Electron-31-47848f?style=for-the-badge&logo=electron&logoColor=white" alt="Electron">
<img src="https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">

</div>

---

## 🖼️ Screenshots

<div align="center">

| Loading | Main view |
|---------|-----------|
| ![Loading](docs/loading.png) | ![Main](docs/main.png) |

</div>

---

## 📖 About

**JAGWAR Roadmap** is a desktop application that guides you through the entire journey of game hacking, step by step. It covers **10 phases, 72 items**, from setting up Visual Studio and learning C++ pointers, to memory reading, pattern scanning, ImGui overlays, ESP, aimbot, and finally researching anti-cheat systems.

Built with **Electron + React + TypeScript**, it's fast, lightweight, and runs offline. Your progress is saved automatically on your machine.

> ⚠️ **Educational purposes only.** This app is a *learning roadmap* — it does not contain any cheat code, injector, or bypass. You are responsible for how you use the knowledge.

---

## ✨ Features

- 🗺️ **10 phases, 72 items** — a complete, structured learning path
- 🌍 **6 languages** — English, العربية, Français, Türkçe, Español, Deutsch
- 📚 **5 roadmaps** — Main (C++ → ESP), Reverse Engineering, ESP/Overlay, EFT, CS2
- ✅ **Progress tracking** — checkboxes saved automatically
- 📝 **Notes per item** — write your own notes for each topic
- 📊 **Charts** — visual progress (pie chart)
- 🔥 **Streak** — track consecutive days
- 🎯 **Daily goal** — set how many items per day
- 🔍 **Search & filters** — search everywhere or per phase, filter by all/todo/done
- 🌗 **Dark / Light theme**
- 🖥️ **System tray** — minimize to tray, single-instance lock
- 🔊 **Sound on check** — subtle click
- 🔔 **Notifications** — milestones (25%, 50%, 75%, 100%) and every 10 items
- ⚡ **Offline** — no network required, all data stays local

---

## 📦 Download

Get the latest release from the **[Releases page](https://github.com/djo755/JAGWAR-RoadMap/releases)**.

| File | Description |
|------|-------------|
| `JAGWAR.Roadmap.Setup.1.0.0.exe` | **Installer** (recommended) — installs to your PC with shortcuts |
| `JAGWAR.Roadmap.1.0.0.exe` | **Portable** — run directly, no installation |

> **Windows may warn you** ("Unknown publisher") because the app is unsigned. Click **More info → Run anyway**.

---

## 🚀 Roadmap Content

<details>
<summary><b>1. C++ Basics</b> — 18 items</summary>

- Install Visual Studio 2022 (Desktop C++)
- Console project + Hello World
- Variables, types, conditionals, loops, functions
- Arrays, `std::vector`, structs, padding
- Pointers, pointer arithmetic, `new`/`delete`
- Classes (OOP), compilation, debugging
- Heap vs Stack, hexadecimal, bitwise operators
- `static_cast` / `reinterpret_cast`, const + references

</details>

<details>
<summary><b>2. Memory Basics + Cheat Engine</b> — 9 items</summary>

- What is memory + base address + offset
- Cheat Engine: exact value, unknown value, pointer scan
- AssaultCube offline: find health and ammo addresses
- Document results

</details>

<details>
<summary><b>3. WinAPI + Memory Reading</b> — 8 items</summary>

- `OpenProcess`, `ReadProcessMemory`, `WriteProcessMemory`
- `VirtualQueryEx`, `GetModuleInformation`
- Read/write AssaultCube health from C++

</details>

<details>
<summary><b>4. Pattern Scanning</b> — 6 items</summary>

- Pattern / signature + wildcards (`??`)
- `findPattern` in C++
- rip-relative addressing
- Test on `ac_client.exe`
- CLI tool: process + pattern → addresses
- Try `cs2-dumper`

</details>

<details>
<summary><b>5. Overlay (ImGui + DX11)</b> — 5 items</summary>

- DirectX 11 + swap chain
- Hook `Present`
- ImGui setup
- Draw window + text + box
- Checkbox / slider

</details>

<details>
<summary><b>6. ESP</b> — 7 items</summary>

- Vector3 + Matrix 4x4 (view matrix)
- World-to-Screen
- Read player positions, health, team
- Draw box, health bar, name, distance, snaplines
- Filter team / dead

</details>

<details>
<summary><b>7. Aimbot + Triggerbot</b> — 4 items</summary>

- Angle calculation (atan2)
- Best target + FOV check
- Smooth aim
- Triggerbot

</details>

<details>
<summary><b>8. Full Project + Release</b> — 5 items</summary>

- Project structure (`src/`, `CMakeLists.txt`)
- README + comments
- GIF / video demo
- GitHub repo + release
- Post in server

</details>

<details>
<summary><b>9. Protected Games (Advanced)</b> — 4 items</summary>

- VAC / BattlEye / EAC concepts
- Manual mapping + DLL injection
- MinHook
- DMA (PCILeech)

</details>

<details>
<summary><b>10. Resources + Tools</b> — 6 items</summary>

- learncpp.com, unknowncheats.me, gamehacking.academy
- x64dbg, IDA Free / Ghidra, ReClass.NET

</details>

---

## 🗺️ Additional Roadmaps

- **Reverse Engineering** — x64dbg, IDA, Ghidra, ReClass
- **ESP / Overlay** — math, ImGui, Present hook
- **EFT** — Unity tools, BattlEye research
- **CS2** — cs2-dumper, offsets, ESP, aimbot

---

## 🛠️ Build from Source

```bash
# 1. Clone
git clone https://github.com/djo755/JAGWAR-RoadMap.git
cd JAGWAR-RoadMap

# 2. Install dependencies
npm install

# 3. Run in dev mode
npm run electron:dev

# 4. Build installer + portable
npm run electron:build