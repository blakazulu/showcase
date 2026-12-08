import ProjectRow from "./ProjectRow";
import type { Project } from "@/lib/types";
import s from "./ProjectList.module.css";

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className={s.list} data-testid="project-list">
      {projects.map((p, i) => (
        <ProjectRow key={p.slug} project={p} open={i === 0} />
      ))}
    </div>
  );
}
