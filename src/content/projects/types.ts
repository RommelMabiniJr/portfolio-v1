export type ProjectCategory = "Personal project" | "Learning project" | "Academic capstone" | "Course project";
export type ProjectStatus = "published" | "draft";

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  summary: string;
  role: string;
  technologies: string[];
  coverImage?: string;
  screenshots?: { src: string; alt: string; caption?: string }[];
  links?: {
    demo?: string;
    repository?: string;
    backendRepository?: string;
  };
  /** Longer editorial write-up is reserved for projects that warrant it. */
  caseStudy?: {
    context: string;
    problem: string;
    decisions: string;
    implementation: string;
    outcome: string;
    reflections?: string;
  };
};
