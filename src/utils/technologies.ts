export interface Project {
  name: string;
  description: string;
  technologies: string[];
  image: string;
  url?: string;
  github?: string;
}

export interface TechnologyItem {
  name: string;
  count: number;
  icon: string;
}

export function slugifyTechName(techName: string): string {
  return techName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getTechnologyIcon(techName: string): string {
  const icon = `/tech/${slugifyTechName(techName)}.svg`;
  // Cambiar esta versión al actualizar los SVG de public/tech.
  return `${icon}?v=20261207`;
}

export function extractTechnologiesFromProjects(projects: Project[]): TechnologyItem[] {
  const counts = new Map<string, number>();

  for (const project of projects) {
    const uniqueInProject = new Set(project.technologies.map((t) => t.trim()).filter(Boolean));
    for (const tech of uniqueInProject) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      count,
      icon: getTechnologyIcon(name),
    }))
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }
      return a.name.localeCompare(b.name, 'es');
    });
}
