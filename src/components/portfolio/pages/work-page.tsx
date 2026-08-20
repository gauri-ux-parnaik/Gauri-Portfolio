"use client";
import { projects, type Project, type PageId } from "@/lib/portfolio-data";
function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const open = () => onOpen(project);
  return <article className="wix-project"><div className="wix-project-ribbon">{project.category}</div><div className="wix-project-body">
    <button onClick={open} className="wix-project-image-link"><img src={project.image} alt={project.title} className="wix-project-image" /></button>
    <div className="wix-project-copy"><button onClick={open} className="wix-project-title">{project.title}</button><button onClick={open} className="wix-project-client">{project.client}</button><div className="wix-tags">{project.tags.map(tag => <span className="wix-tag" key={tag}>{tag}</span>)}</div></div>
  </div></article>;
}
export function WorkPage({ onNavigate: _onNavigate, onProject }: { onNavigate: (page: PageId) => void; onProject: (project: Project) => void }) {
  const featured = projects.find(project => project.featured)!; const rest = projects.filter(project => !project.featured);
  return <section className="wix-work-page"><h1 className="wix-work-title"><span />My Work</h1><div className="wix-work-bg"><div className="wix-featured-row"><h2>Featured Work→</h2><ProjectCard project={featured} onOpen={onProject} /></div><div className="wix-project-list">{rest.map(project => <ProjectCard project={project} onOpen={onProject} key={project.id} />)}</div></div></section>;
}
