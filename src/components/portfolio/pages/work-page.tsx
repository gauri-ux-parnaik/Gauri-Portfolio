"use client";
import { projects, type Project, type PageId } from "@/lib/portfolio-data";
function ProjectCard({ project }: { project: Project }) {
  const external = !project.href.includes("wixsite.com");
  return <article className="wix-project"><div className="wix-project-ribbon">{project.category}</div><div className="wix-project-body">
    <a href={project.href} target={external ? "_blank" : undefined} rel="noreferrer" className="wix-project-image-link"><img src={project.image} alt={project.title} className="wix-project-image" /></a>
    <div className="wix-project-copy"><a href={project.href} target={external ? "_blank" : undefined} rel="noreferrer" className="wix-project-title">{project.title}</a><a href={project.href} target={external ? "_blank" : undefined} rel="noreferrer" className="wix-project-client">{project.client}</a><div className="wix-tags">{project.tags.map(tag => <span className="wix-tag" key={tag}>{tag}</span>)}</div></div>
  </div></article>;
}
export function WorkPage({ onNavigate: _onNavigate }: { onNavigate: (page: PageId) => void }) {
  const featured = projects.find(project => project.featured)!; const rest = projects.filter(project => !project.featured);
  return <section className="wix-work-page"><h1 className="wix-work-title"><span />My Work</h1><div className="wix-work-bg"><div className="wix-featured-row"><h2>Featured Work→</h2><ProjectCard project={featured} /></div><div className="wix-project-list">{rest.map(project => <ProjectCard project={project} key={project.id} />)}</div></div></section>;
}
