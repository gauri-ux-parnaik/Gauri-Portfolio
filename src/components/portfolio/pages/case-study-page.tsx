"use client";

import type { Project } from "@/lib/portfolio-data";

export function CaseStudyPage({ project, onBack }: { project: Project; onBack: () => void }) {
  const isAtelier = project.id === "ecommerce-confidence";
  return <article className="wix-case-study">
    <div className="wix-case-hero">
      <button className="wix-case-back" onClick={onBack}>← My Work</button>
      <p className="wix-case-category">{project.category}</p>
      <h1>{isAtelier ? "Designing Confidence-Driven Fit in Online Apparel Shopping" : project.title}</h1>
      <p className="wix-case-deck">{isAtelier ? "An AI-powered sizing and fit advisor to reduce bracketing and help shoppers choose confidently." : `A research-led ${project.category.toLowerCase()} project for ${project.client}.`}</p>
      <img src={project.image} alt={project.title} />
    </div>
    <div className="wix-case-meta">
      <div><span>Role</span><strong>UX Researcher & Designer</strong></div>
      <div><span>Context</span><strong>{project.client}</strong></div>
      <div><span>Focus</span><strong>{project.category}</strong></div>
    </div>
    <div className="wix-case-content">
      <section><h2>Overview</h2><p>{project.overview ?? `This case study combines human-centered research, design thinking, and iterative prototyping to turn complex user needs into a clear, usable experience. The work was completed with ${project.client}.`}</p></section>
      <section><h2>Tools & Methods</h2><div className="wix-case-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></section>
      {isAtelier && <>
        <section><h2>Key Outcomes</h2><ul><li>Final hackathon presentation framing bracketing as a confidence-driven behavior</li><li>Live, interactive AI-powered fit-advisor prototype</li><li>Research insights translated into tangible product mechanisms</li><li>First place at the Method Product Hackathon</li></ul></section>
        <section><h2>Process</h2><div className="wix-process"><div><b>1. Discover</b><p>User interviews, a survey, and desk research uncovered why shoppers bracket sizes.</p></div><div><b>2. Define</b><p>Insights became focused How Might We questions about confidence and returns.</p></div><div><b>3. Ideate</b><p>We explored solution directions and mapped workflows for feasibility.</p></div><div><b>4. Prototype & Build</b><p>We shipped a live prototype using Lovable, Figma, and custom CSS.</p></div><div><b>5. Present</b><p>We delivered the research-backed rationale and working prototype.</p></div></div></section>
        <section><h2>Limitations</h2><p>Small sample size due to hackathon constraints, assumed avatar accuracy, and a primary focus on apparel tops.</p></section>
        <section><h2>Future Direction</h2><p>Integrate real measurements, test confidence nudges, expand to other apparel categories, and create retailer feedback loops.</p></section>
      </>}
      {!isAtelier && <><section><h2>Approach</h2><p>Research findings were synthesized into design priorities, tested through iteration, and communicated through clear visual artifacts and recommendations.</p></section><section><h2>Outcome</h2><p>The final work connects user evidence to practical design decisions while accounting for real organizational and implementation constraints.</p></section></>}
      <button className="wix-case-bottom-back" onClick={onBack}>Back to all work</button>
    </div>
  </article>;
}
