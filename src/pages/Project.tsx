import React from "react";
import ScrollWindow, { ScrollItem } from "../components/ScrollWindow";
import SlideWindow, { SlideItem } from "../components/SlideWindow";
import ClickImage from "../components/ClickImage";
import { FaGithub } from "react-icons/fa";
import imgChatroom from "../assets/img/projects/chatroom.png";
import imgTictactoe from "../assets/img/projects/tictactoe.png";
import imgLostviking from "../assets/img/projects/lostviking.webp";
import imgChroniq from "../assets/img/projects/chroniq.webp";
import imgCirraDiscord from "../assets/img/projects/cirra-discord.webp";
import imgBebarball from "../assets/img/projects/BeBarBall.png";
import imgPost0 from "../assets/img/projects/post0.jpg";
import imgPost1 from "../assets/img/projects/post1.jpg";
import imgPost2 from "../assets/img/projects/post2.jpg";
import imgPost3 from "../assets/img/projects/post3.jpg";
import imgArt0 from "../assets/img/projects/art0.jpg";
import imgBanner0 from "../assets/img/projects/banner0.jpg";
import imgBanner1 from "../assets/img/projects/banner1.jpg";
import imgBanner2 from "../assets/img/projects/banner2.jpg";
import imgBanner3 from "../assets/img/projects/banner3.jpg";
import imgBanner4 from "../assets/img/projects/banner4.jpg";
import "./Project.scss";

type PageContentProps = {
  title?: string;
};
const PageContent: React.FC<PageContentProps> = ({ children, title }) => {
  return (
    <div className="tw-flex tw-flex-col tw-justify-center tw-items-center tw-pt-10">
      <h1> {title} </h1>
      {children}
    </div>
  );
};

const Project: React.FC = () => {
  /** Callback function for current Scrolling in / focused Element */
  function scrollItemInCb(scrollItem: HTMLElement) {
    // const childrenElements = scrollItem.children as any as Array<HTMLElement>
    // childrenElements.forEach((child) => {
    //     switch (child) {
    //         default:
    //     }
    // })
  }

  /** Callback function for Scrolling out Elements */
  function scrollItemOutCb(scrollItem: HTMLElement) {
    // scrollItem.childNodes.forEach((child) => {
    //     if (child === resume.current) setShowNavBar(true)
    // })
  }

  /** Callback function for current Scrolling in / focused Element */
  function slideInCb(index: number, item: HTMLElement) {
    const img = item.querySelector(".clickImage");
    if (img) img.classList.add("active");
  }

  /** Callback function for Scrolling out Elements */
  function slideOutCb(index: number, item: HTMLElement) {
    const img = item.querySelector(".clickImage");
    if (img) img.classList.remove("active");
  }

  return (
    <div id="project-page" className="">
      <ScrollWindow
        scrollItemInCb={scrollItemInCb}
        scrollItemOutCb={scrollItemOutCb}
      >
        <ScrollItem className={"web tw-bg-opacity-80 tw-text-zinc-300"}>
          <PageContent title={"Web Demo Project"}>
            <SlideWindow slideInCb={slideInCb} slideOutCb={slideOutCb}>
              <SlideItem className="chroniq">
                <section className="">
                  <h2> ChroniQ </h2>
                  <ClickImage
                    src={imgChroniq}
                    alt="ChroniQ night sky view"
                  />
                  <div>
                    <p className="">Tools used: </p>
                    <ul className="">
                      <li> ReactJS / TypeScript </li>
                      <li> Vite </li>
                      <li> PWA </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/ChroniQ"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                  <a
                    className="tw-button tw-w-auto tw-text-[.7em] tw-p-[1em]"
                    href="https://redcarpg.github.io/ChroniQ/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit the webpage
                  </a>
                </section>
              </SlideItem>
              <SlideItem className="chatroom">
                <section className="">
                  <h2> Global Chat Room </h2>
                  <ClickImage
                    src={imgChatroom}
                    alt="Chat Room demo"
                  />
                  <div>
                    <p className="">Tools used: </p>
                    <ul className="">
                      <li> NextJS / ReactJS </li>
                      <li> Firebase </li>
                      <li> TypeScript / SCSS </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/Website-Chat_Demo"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                  <a
                    className="tw-button tw-w-auto tw-text-[.7em] tw-p-[1em]"
                    href="https://website-chat-demo.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit the webpage
                  </a>
                </section>
              </SlideItem>
              <SlideItem className="tictactoe">
                <section className="">
                  <h2> Tic Tac Toe </h2>
                  <ClickImage
                    src={imgTictactoe}
                    alt="Tic Tac Toe"
                  />
                  <div>
                    <p className="">Tools used: </p>
                    <ul className="">
                      <li> ReactJS </li>
                      <li> HTML / CSS / JavaScript </li>
                      <li> Figma </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/JavaScript-Game-TicTacToe"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                  <a
                    className="tw-button tw-w-auto tw-text-[.7em] tw-p-[1em]"
                    href="https://redcarpg.github.io/JavaScript-Game-TicTacToe/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Try it out in web browser
                  </a>
                </section>
              </SlideItem>
            </SlideWindow>
          </PageContent>
        </ScrollItem>

        <ScrollItem
          className={"other tw-bg-zinc-900 tw-bg-opacity-80 tw-text-zinc-300"}
        >
          <PageContent title={"Game Projects"}>
            <SlideWindow slideInCb={slideInCb} slideOutCb={slideOutCb}>
              <SlideItem className="">
                <section className="">
                  <h2> Lost Viking </h2>
                  <ClickImage
                    src={imgLostviking}
                    alt="Lost Viking"
                  />
                  <div>
                    <p className="">Tools used: </p>
                    <ul className="">
                      <li> Python </li>
                      <li> Pygame / pygbag </li>
                      <li> Aseprite </li>
                      <li> PhotoShop </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/LostViking-pygame"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                  <a
                    className="tw-button tw-w-auto tw-text-[.7em] tw-p-[1em]"
                    href="https://redcarpg.github.io/LostViking-pygame/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Play it in web browser
                  </a>
                </section>
              </SlideItem>
              <SlideItem className="">
                <section className="">
                  <h2> BeBarBall </h2>
                  <ClickImage
                    src={imgBebarball}
                    alt="BeBarBall"
                  />
                  <div>
                    <p className=""> Tools used: </p>
                    <ul className="">
                      <li> Python </li>
                      <li> Pygame </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/Python-Pygame-Bebarball"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                </section>
              </SlideItem>
            </SlideWindow>
          </PageContent>
        </ScrollItem>
        <ScrollItem
          className={"other tw-bg-zinc-900 tw-bg-opacity-80 tw-text-zinc-300"}
        >
          <PageContent title={"AI Projects"}>
            <SlideWindow slideInCb={slideInCb} slideOutCb={slideOutCb}>
              <SlideItem className="">
                <section className="">
                  <h2> Agent Skills </h2>
                  <p className="tw-text-[.8em]">
                    10 field-tested skills for AI coding agents,
                    <br />
                    each with scripts and evals
                  </p>
                  <div>
                    <p className="">Tools used: </p>
                    <ul className="">
                      <li> Claude Code / Cursor / Codex </li>
                      <li> Python / Shell </li>
                      <li> Evals </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/redcarpg-skills"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                </section>
              </SlideItem>
              <SlideItem className="">
                <section className="">
                  <h2> Cirra Discord Bot </h2>
                  <ClickImage
                    src={imgCirraDiscord}
                    alt="Cirra Discord bot avatar"
                  />
                  <div>
                    <p className="">Tools used: </p>
                    <ul className="">
                      <li> NodeJS </li>
                      <li> discord.js </li>
                      <li> OpenAI API </li>
                    </ul>
                    <ul>
                      <li>
                        <a
                          href="https://github.com/RedCarpG/cirra-discord"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaGithub />
                        </a>
                      </li>
                    </ul>
                  </div>
                </section>
              </SlideItem>
            </SlideWindow>
          </PageContent>
        </ScrollItem>
        <ScrollItem
          className={
            "graphic-design tw-bg-zinc-900 tw-bg-opacity-80 tw-text-zinc-300"
          }
        >
          <PageContent title={"Graphic Design Portfolio"}>
            <SlideWindow slideInCb={slideInCb} slideOutCb={slideOutCb}>
              <SlideItem className="">
                <ClickImage
                  src={imgPost0}
                  alt="post0"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgPost1}
                  alt="post1"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgPost2}
                  alt="post2"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgPost3}
                  alt="post3"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgArt0}
                  alt="art0"
                />
              </SlideItem>
            </SlideWindow>
          </PageContent>
        </ScrollItem>
        <ScrollItem
          className={
            "graphic-design tw-bg-zinc-900 tw-bg-opacity-80 tw-text-zinc-300"
          }
        >
          <PageContent title={"E-commercial Design Portfolio"}>
            <SlideWindow slideInCb={slideInCb} slideOutCb={slideOutCb}>
              <SlideItem className="">
                <ClickImage
                  src={imgBanner0}
                  alt="banner0"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgBanner1}
                  alt="banner1"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgBanner2}
                  alt="banner2"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgBanner3}
                  alt="banner3"
                />
              </SlideItem>
              <SlideItem className="">
                <ClickImage
                  src={imgBanner4}
                  alt="banner4"
                />
              </SlideItem>
            </SlideWindow>
          </PageContent>
        </ScrollItem>
      </ScrollWindow>
    </div>
  );
};

export default Project;
