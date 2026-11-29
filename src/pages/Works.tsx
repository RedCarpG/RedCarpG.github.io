import React from "react";
import WorkCard from "../components/WorkCard";
import ClickImage from "../components/ClickImage";
import { workGroups, posters, banners } from "../data/works";
import "./Works.scss";

const Works: React.FC = () => {
  return (
    <div id="works-page">
      <header className="intro">
        <h1> Works </h1>
        <p>
          AI tools, web apps, games and graphic design. Everything here is something I designed and
          built myself.
        </p>
        <nav aria-label="Sections">
          {workGroups.map((group) => (
            <a key={group.id} href={`#${group.id}`} onClick={(e) => jumpTo(e, group.id)}>
              {group.title}
            </a>
          ))}
          <a href="#design" onClick={(e) => jumpTo(e, "design")}>
            Design
          </a>
        </nav>
      </header>

      {workGroups.map((group) => (
        <section key={group.id} id={group.id} className={`group ${group.id}`}>
          <div className="group-head">
            <h2> {group.title} </h2>
            <p> {group.lead} </p>
            {group.id === "games" && <span className="viking" aria-hidden="true" />}
          </div>
          <div className="grid">
            {group.works.map((work, index) => (
              <WorkCard key={work.id} work={work} wide={index === 0 && group.works.length % 3 === 1} />
            ))}
          </div>
        </section>
      ))}

      <section id="design" className="group design">
        <div className="group-head">
          <h2> Design </h2>
          <p> Posters, illustration and e-commerce banners. Click an image to see it larger. </p>
        </div>
        <div className="posters">
          {posters.map((image) => (
            <ClickImage key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
        <div className="banners">
          {banners.map((image) => (
            <ClickImage key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
      </section>
    </div>
  );
};

/** The router uses the URL hash, so in-page links scroll by hand instead of changing it. */
function jumpTo(event: React.MouseEvent, id: string) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default Works;
