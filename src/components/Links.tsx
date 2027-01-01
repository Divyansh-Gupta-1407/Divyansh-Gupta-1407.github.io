import { profile } from "../data/profile.ts";

export function ProfileLinks() {
  return (
    <>
      <a className="link" href={profile.github}>GitHub</a>
      <a className="link" href={profile.linkedin}>LinkedIn</a>
    </>
  );
}

export function SourceLink({ project }: { project: { name: string; tech: string; source: string } }) {
  return (
    <div className="source">
      <span className="muted">{project.tech}</span>
      <a className="link" href={project.source} aria-label={`${project.name} source on GitHub`}>Source on GitHub</a>
    </div>
  );
}
