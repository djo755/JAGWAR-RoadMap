import main from "./roadmap.json";
import reverse from "./roadmaps/reverse.json";
import esp from "./roadmaps/esp.json";
import eft from "./roadmaps/eft.json";
import cs2 from "./roadmaps/cs2.json";

export const ROADMAPS: Record<string, { label: string; data: any }> = {
  main: { label: "Main (C++ → ESP)", data: main },
  reverse: { label: "Reverse Engineering", data: reverse },
  esp: { label: "ESP / Overlay", data: esp },
  eft: { label: "EFT", data: eft },
  cs2: { label: "CS2", data: cs2 },
};