import React from "react";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import { Work } from "../data/works";
import "./WorkCard.scss";

const WorkCard: React.FC<{ work: Work; wide?: boolean }> = ({ work, wide = false }) => {
  const primary = work.link?.href ?? work.repo;
  return (
    <article className={`work-card${wide ? " wide" : ""}`} style={{ "--accent": work.accent } as React.CSSProperties}>
      <a className="cover" href={primary} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        {work.image ? (
          <img className={work.imageFit === "contain" ? "contain" : ""} src={work.image} alt="" loading="lazy" decoding="async" />
        ) : (
          <ul className="cover-lines">
            {work.coverLines?.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
      </a>
      <div className="body">
        <h3>{work.title}</h3>
        <p>{work.description}</p>
        <ul className="tools">
          {work.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <div className="links">
          {work.link && (
            <a className="primary" href={work.link.href} target="_blank" rel="noreferrer">
              {work.link.label} <FaArrowRight />
            </a>
          )}
          {work.repo && (
            <a className="repo" href={work.repo} target="_blank" rel="noreferrer" aria-label={`${work.title} on GitHub`}>
              <FaGithub /> <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default WorkCard;
