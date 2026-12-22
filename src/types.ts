export interface RoadmapItem {
  id: string;
  text: string | Record<string, string>;
  link: string;
}

export interface Phase {
  name: string | Record<string, string>;
  items: RoadmapItem[];
}

export interface Roadmap {
  title: string;
  phases: Phase[];
}