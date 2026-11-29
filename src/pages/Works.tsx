import React, { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import WorkCard from "../components/WorkCard";
import Gallery from "../components/Gallery";
import { workGroups, posters, banners } from "../data/works";
import "./Works.scss";

const Works: React.FC = () => {
  const page = useRef<HTMLDivElement>(null);
  const [params] = useSearchParams();
  const section = params.get("section");

  // /works?section=design opens at that section.
  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [section]);

  // Cards rise into place the first time they scroll into view.
  useEffect(() => {
    const items = Array.from(page.current?.querySelectorAll<HTMLElement>(".work-card, .gallery button") ?? []);
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    items.forEach((item) => item.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target;
          item.classList.add("shown");
          observer.unobserve(item);
          // Hand the element back to its own hover styles once it has arrived.
          window.setTimeout(() => item.classList.remove("reveal", "shown"), 700);
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="works-page" ref={page}>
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
          <p> Graphic design for print and for the web. Open an image to see it larger and step through the set. </p>
        </div>
        <h3> Posters and illustration </h3>
        <Gallery className="posters" images={posters} />
        <h3> E-commerce banners </h3>
        <Gallery className="banners" images={banners} />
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
