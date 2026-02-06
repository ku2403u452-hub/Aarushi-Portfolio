
export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  gallery: string[];
  tags: string[];
  role: string;
  year: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
}

export interface Hobby {
  name: string;
  icon: string;
  color: string;
}
