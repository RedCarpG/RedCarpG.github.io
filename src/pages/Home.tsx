import './Home.scss'
import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import { Controller, Scene } from 'react-scrollmagic'
import { Tween, Timeline } from 'react-gsap'
import Sun from "../assets/svg/Sun.svg?react"
import Mountain4 from "../assets/svg/Mountain4.svg?react"
import Mountain3 from "../assets/svg/Mountain3.svg?react"
import Mountain2 from "../assets/svg/Mountain2.svg?react"
import Mountain1 from "../assets/svg/Mountain1.svg?react"
import Bird from "../assets/svg/Bird.svg?react"
import Cloud from "../assets/svg/Cloud.svg?react"
import { FaGithub, FaLinkedin, FaRegEnvelope, FaAngleDown, FaArrowRight } from "react-icons/fa"
import { featuredWorks, posters } from "../data/works"
import { NavLink } from "react-router-dom"

const Home: React.FC = () => {
    const AnimeTargets = forwardRef((props, ref) => {
        const bg = useRef(null);
        const sun = useRef(null);
        const cloudSun1 = useRef(null);
        const cloudSun2 = useRef(null);
        const cloud3 = useRef(null);
        const cloud4 = useRef(null);
        const cloud5 = useRef(null);
        const cloud6 = useRef(null);
        const bird1 = useRef(null);
        const bird2 = useRef(null);
        const bird3 = useRef(null);
        const bird4 = useRef(null);
        const mount1 = useRef(null);
        const mount2 = useRef(null);
        const mount3 = useRef(null);
        const mount4 = useRef(null);
        const peng = useRef(null);
        const gao = useRef(null);
        useImperativeHandle(ref, () => ({
            bg,
            sun,
            cloudSun1,
            cloudSun2,
            cloud3,
            cloud4,
            cloud5,
            cloud6,
            bird1,
            bird2,
            bird3,
            bird4,
            mount1,
            mount2,
            mount3,
            mount4,
            peng,
            gao
        }));
        return (
            <>
                <div ref={bg} className='bg tw-bg-opacity-20 tw-bg-zinc-100 tw-fixed tw-top-0 tw-bottom-0 tw-w-full tw-h-full'></div>
                <Sun ref={sun} className={"svg-sun"}/>
                <Cloud ref={cloudSun1} className={"svg-cloud"}/>
                <Cloud ref={cloudSun2} className={"svg-cloud"}/>
                <Mountain4 ref={mount4} className={"svg-mount4"}/>
                <Cloud ref={cloud3} className={"svg-cloud"}/>
                <Cloud ref={cloud4} className={"svg-cloud"}/>
                <Mountain3 ref={mount3} className={"svg-mount3"}/>
                <Cloud ref={cloud5} className={"svg-cloud"}/>
                <h1 className='name gao' ref={gao}> Gao </h1>
                <h1 className='name peng' ref={peng}> Peng </h1>
                <Cloud ref={cloud6} className={"svg-cloud"}/>
                <Mountain2 ref={mount2} className={"svg-mount2"}/>
                <Bird ref={bird1} className={"svg-bird"}/>
                <Bird ref={bird2} className={"svg-bird"}/>
                <Bird ref={bird3} className={"svg-bird"}/>
                <Bird ref={bird4} className={"svg-bird"}/>
                <Mountain1 ref={mount1} className={"svg-mount1"}/>
            </>
        );
    });

    return (
        <div id="home-page" className='home'>
        <section id='trigger' />
        <Controller> 
            <Scene
                triggerElement={"#trigger"}
                triggerHook={"onLeave"}
                duration={"400%"}
            >
                <Timeline >
                    <Timeline
                        wrapper={
                            <div className='animation'>
                            </div>
                        }
                        target={
                            <AnimeTargets/>
                        }
                        duration={2000}
                        labels={[
                            { label: "stage0", position: 0},
                            { label: "stage1", position: 20},
                            { label: "stage2", position: 40},
                            { label: "stage3", position: 60},
                            { label: "stage4", position: 80},
                            { label: "stage5", position: 100},
                        ]}
                    >
                        {/* Stage 5 */}
                        <Tween target="peng" ease="power3.inOut" 
                            from={{ x: "25vw", y: "100vh", opacity: 0}}
                            to={{ y: "20vh", opacity: 1}} 
                            duration={20}
                            position={"stage5"}
                        />
                        <Tween target="gao" ease="power3.inOut" 
                            from={{ x: "-25vw", y: "100vh", opacity: 0}}
                            to={{ y: "0vh", opacity: 1}} 
                            duration={20}
                            position={"stage5"}
                        />
                        {/* Stage 4 */}
                        <Tween target="bg" ease="power2.inOut"
                            from={{ "background-color": "rgb(225 225 225)" }}
                            to={{ "background-color": "rgb(255 255 255)"}}
                            duration={20}
                            position={"stage4"}
                        />  
                        <Tween target="mount4" ease="power3.inOut" 
                            from={{ y: "50vh", scale: 1.2, opacity: .1}}
                            to={{ y: "-20vh", scale: 1, opacity: 1}} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="mount3" ease="power3.inOut" 
                            from={{ y: "20vh", scale: 1.2, opacity: .2}}
                            to={{ y: "-10vh", scale: 1, opacity: 1 }} 
                            duration={20}
                            position={"stage4"}
                        />          
                        <Tween target="mount2" ease="power3.inOut" 
                            from={{ y: "0", scale: 1.2, opacity: .4}}
                            to={{ y: "5vh", scale: 1, opacity: 1}} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="bird4" ease="power4.inOut" 
                            from={{ x: "-60vw", y: "15vh",  scale: 0, opacity: 0 }}
                            to={{ x: "0vw", y: "-25vh", scale: .2, opacity: .8 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="bird3" ease="power4.inOut" 
                            from={{ x: "-60vw", y: "15vh",  scale: 0, opacity: 0 }}
                            to={{ x: "2vw", y: "-28vh", scale: .4, opacity: .8 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="bird2" ease="power4.inOut" 
                            from={{ x: "22vw", y: "0vh",  scale: 1, opacity: 1  }}
                            to={{ x: "-30vw", y: "-15vh", scale: 1, opacity: .6  }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="bird1" ease="power4.inOut" 
                            from={{ x: "30vw", y: "-5vh",  scale: 1.5, opacity: 1  }}
                            to={{ x: "-25vw", y: "-10vh", scale: .6, opacity: .6 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="cloud6" ease="power4.inOut" 
                            from={{ x: "50vw", y: "20vh",  scale: 3, opacity: 0}}
                            to={{ x: "40vw", y: "35vh", scale: 2.5, opacity: .9 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="cloud5" ease="power4.inOut" 
                            from={{ x: "0vw", y: "20vh",  scale: 2, opacity: 0}}
                            to={{ x: "20vw", y: "10vh", scale: 1.2, opacity: .8 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="cloud4" ease="power4.inOut" 
                            from={{ x: "-50vw", y: "0vh",  scale: 2, opacity: 0}}
                            to={{ x: "-40vw", y: "-22vh", scale: 1.5, opacity: .8 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="cloud3" ease="power4.inOut" 
                            from={{ x: "0vw", y: "0vh",  scale: 1.5, opacity: 0}}
                            to={{ x: "-11vw", y: "-8vh", scale: 1, opacity: .8 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="cloudSun2" ease="power4.inOut" 
                            from={{ x: "-2vw", y: "0vh", scale: 1.5}}
                            to={{ x: "35vw", y: "-12vh", scale: .8}} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="cloudSun1" ease="power4.inOut" 
                            from={{ x: "10vw", y: "0vh", scale: .8, opacity: 1 }}
                            to={{ x: "15vw", y: "-10vh", scale: .3, opacity: .8 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="mount1" ease="power3.inOut" 
                            from={{ x: "0vw", y: "5vh", scale: 1.1 }}
                            to={{ x: "0", y: "30vh", scale: 1 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        <Tween target="sun" ease="power2.inOut"
                            from={{ y: "-6rem", x: "0", scale: 1}}
                            to={{ y: "-30vh", x: "30vw", scale: .7}}
                            duration={20}
                            position={"stage4"}
                        />  

                        {/* Stage 3 */}
                        <Tween target="mount4" ease="power3.out" 
                            from={{ y: "100vh", scale: 2, opacity: 0}}
                            to={{ y: "50vh", scale: 1.2, opacity: .1}} 
                            duration={20}
                            position={"stage3"}
                        />       
                        <Tween target="mount3" ease="power3.out" 
                            from={{ y: "100vh", scale: 2, opacity: 0}}
                            to={{ y: "20vh", scale: 1.2, opacity: .2}} 
                            duration={20}
                            position={"stage3"}
                        />
                        <Tween target="mount2" ease="power3.out" 
                            from={{ y: "100vh", scale: 2, opacity: 0}}
                            to={{ y: "0", scale: 1.2, opacity: .4}} 
                            duration={20}
                            position={"stage3"}
                        />
                        <Tween target="bird2" ease="power4.inOut" 
                            from={{ x: "50vw", y: "20vh",  scale: 1.5, opacity: 0}}
                            to={{ x: "22vw", y: "0vh", scale: 1, opacity: 1 }} 
                            duration={20}
                            position={"stage3"}
                        />
                        <Tween target="bird1" ease="power4.inOut" 
                            from={{ x: "50vw", y: "30vh",  scale: 2, opacity: 0}}
                            to={{ x: "30vw", y: "-5vh", scale: 1.5, opacity: 1 }} 
                            duration={20}
                            position={"stage3"}
                        />
                        <Tween target="mount1" ease="power3.out" 
                            from={{ x: "100vw", y: "200vh", scale: 4, opacity: 0}}
                            to={{ x: "0vw", y: "5vh", scale: 1.1, opacity: 1}} 
                            duration={20}
                            position={"stage3"}
                        />

                        <Timeline 
                            target={ <> 
                                <h1 className=' tw-text-zinc-800 tw-text-[4vmin] tw-pl-[64vw] tw-pr-[5vw] tw-pt-[15vh] tw-pb-[60vh] tw-flex tw-justify-center tw-items-center'> 
                                    Scroll on to see my work. 
                                </h1>
                            </>}
                            position={"stage3"}
                        >

                            <Tween target={0} ease="power2.inOut"
                                from={{ opacity: 1}}
                                to={{ opacity: 0}}
                                duration={10}
                                position={10}
                            />
                            <Tween target={0} ease="power2.inOut"
                                from={{ opacity: 0}}
                                to={{ opacity: 1}}
                                duration={10}
                                position={0}
                            />
                        </Timeline>

                        {/* Stage 2 */}
                        <Tween target="cloudSun2" ease="power2.inOut" 
                            from={{ x: "100vw", y: "50vh",  scale: 3, opacity: 0}}
                            to={{ x: "-2vw", y: "0vh", scale: 1.5, opacity: 1 }} 
                            duration={15}
                            position={"stage2"}
                        />
                        <Tween target="cloudSun1" ease="power2.out" 
                            from={{ x: "100vw", y: "50vh",  scale: 2, opacity: 0}}
                            to={{ x: "10vw", y: "0vh", scale: .8, opacity: 1 }} 
                            duration={10}
                            position={"stage2"}
                        />
                        <Tween target="bg" ease="power2.inOut"
                            from={{ "background-color": "rgb(39 39 42)" }}
                            to={{ "background-color": "rgb(225 225 225)"}}
                            duration={10}
                            position={"stage1"}
                        />  
                        <Tween target="sun" ease="power2.inOut"
                            from={{  y: "100vh", scale: 3 }}
                            to={{ y: "-6rem", scale: 1 }}
                            duration={10}
                            position={"stage1"}
                        />  
                        <Timeline 
                            target={ <> 
                                <h1 className='tw-text-zinc-800 tw-text-[7vmin] tw-pt-[70vh] '> Developer and designer </h1>
                            </>}
                            position={"stage2"}
                        >

                            <Tween target={0} ease="power2.inOut"
                                from={{ opacity: 1}}
                                to={{ opacity: 0}}
                                duration={10}
                                position={15}
                            />
                            <Tween target={0} ease="power2.inOut"
                                from={{ opacity: 0}}
                                to={{ opacity: 1}}
                                duration={10}
                                position={0}
                            />
                        </Timeline>

                        {/* Stage 0 */}
                        <Timeline 
                            target={<> 
                                <h1 className='tw-text-zinc-200 tw-text-[15rem] tw-pt-[50vh]'> HI </h1>
                                <h1 className='tw-text-zinc-200 tw-text-[min(7rem,18vw)] tw-pt-[10vh]'> I'm Peng </h1>
                                <div className='arrow tw-text-zinc-100'>
                                    <FaAngleDown className=' tw-translate-y-[30vh]'/> 
                                    <FaAngleDown className=' tw-translate-y-[35vh]'/> 
                                </div>
                                
                            </>}
                            position={"stage0"}
                        >

                            <Tween target={1} ease="power2.inOut"
                                from={{ opacity: 1}}
                                to={{ opacity: 0}}
                                duration={10}
                                position={15}
                            />
                            <Tween target={1} ease="power2.inOut"
                                from={{ opacity: 0}}
                                to={{ opacity: 1}}
                                duration={5}
                                position={5}
                            />
                            <Tween target={0} ease="power2.inOut"
                                from={{ opacity: 1}}
                                to={{ opacity: 0}}
                                duration={10}
                                position={15}
                            />
                            <Tween target={0} ease="power2.inOut"
                                from={{ opacity: 0}}
                                to={{ opacity: 1}}
                                duration={5}
                                position={0}
                            />
                            <Tween target={2} ease="power2.inOut"
                                from={{ opacity: 1 }}
                                to={{ display: "none", opacity: 0 }}
                                duration={1}
                                position={0}
                            />
                        </Timeline>
                    
                    </Timeline>
                </Timeline>
            </Scene>
        </Controller>
        <div className='mist' aria-hidden="true" />
        <HomeIntro />
        </div>
    )
}

const practice = [
    {
        title: "AI tools",
        lead: "Skills that teach coding agents how to do a job properly, published for Claude Code, Cursor and Codex.",
        points: [
            "Checking interface changes with screenshots across screen sizes and themes",
            "Recording animations frame by frame, identical from one run to the next",
            "Giving an assistant tools safely: permissions, prompt injection, plugin isolation",
        ],
    },
    {
        title: "Web apps",
        lead: "ChroniQ puts a calendar, the real night sky and three chart traditions in one app.",
        points: [
            "Nine pages, in Chinese and English, with light and dark themes",
            "No server: every calculation runs in the browser, and it works offline",
            "React and TypeScript, tested and deployed on every push",
        ],
    },
    {
        title: "Games",
        lead: "Lost Viking is a shooter I draw, program and tune myself.",
        points: [
            "One Python codebase for the desktop and, through WebAssembly, the browser",
            "Explosions, beams and planets drawn in code on the same pixel grid as the sprites",
            "Tests that play the real game: the menus, every stage, both bosses",
        ],
    },
    {
        title: "Graphic design",
        lead: "Posters, banners and illustration, and the look of everything else on this page.",
        points: [
            "Print and campaign work in Photoshop and Illustrator",
            "Vector scenes and interfaces in Figma, like the mountains here",
            "Pixel art and sprite animation in Aseprite",
        ],
    },
]

/** The rest of the page: the ink-wash scene carried on down a long paper scroll. */
const HomeIntro: React.FC = () => {
    const root = useRef<HTMLDivElement>(null)

    // Layers marked with data-depth drift against the scroll, far ones less than near ones.
    useEffect(() => {
        const el = root.current
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]'))
        let frame = 0
        const update = () => {
            frame = 0
            const middle = window.innerHeight / 2
            layers.forEach((layer) => {
                const parent = layer.parentElement!.getBoundingClientRect()
                if (parent.bottom < -200 || parent.top > window.innerHeight + 200) return
                const offset = (parent.top + parent.height / 2 - middle) * Number(layer.dataset.depth)
                layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
            })
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            cancelAnimationFrame(frame)
        }
    }, [])

    return (
        <div className='home-scroll' ref={root}>
            <section className='statement'>
                <div className='sky' aria-hidden="true">
                    <Sun className='sun' data-depth="-0.12" />
                    <Cloud className='cloud c1' />
                    <Cloud className='cloud c2' />
                    <Bird className='bird b1' />
                    <Bird className='bird b2' />
                    <Bird className='bird b3' />
                </div>
                <div className='words'>
                    <p className='eyebrow'> Peng Gao </p>
                    <h2> I make AI tools, games and graphic art. </h2>
                    <p>
                        Developer and graphic designer. I take things from end to end: the idea, the
                        interface, the code and the art.
                    </p>
                </div>
            </section>

            <section className='selected'>
                <Mountain4 className='ridge far' data-depth="0.06" aria-hidden="true" />
                <h2 className='label'> Selected works </h2>
                {featuredWorks.map((work, index) => (
                    <article className='piece' key={work.id}>
                        <a className='frame' href={work.link?.href ?? work.repo} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                            {work.image
                                ? <img src={work.image} alt="" loading="lazy" decoding="async" />
                                : <ul className='lines'>{work.coverLines?.map((line) => <li key={line}>{line}</li>)}</ul>}
                        </a>
                        <div className='text'>
                            <span className='seal'> {index + 1} </span>
                            <h3> {work.title} </h3>
                            <p> {work.description} </p>
                            <ul className='tools'>
                                {work.tools.map((tool) => <li key={tool}>{tool}</li>)}
                            </ul>
                            <div className='links'>
                                {work.link &&
                                    <a className='primary' href={work.link.href} target="_blank" rel="noreferrer"> {work.link.label} <FaArrowRight /> </a>}
                                {work.repo &&
                                    <a href={work.repo} target="_blank" rel="noreferrer"> <FaGithub /> Code </a>}
                            </div>
                        </div>
                    </article>
                ))}
                <NavLink className='more' to="/works"> See all works <FaArrowRight /> </NavLink>
            </section>

            <section className='prints'>
                <h2 className='label'> Graphic design </h2>
                <p className='lead'> Posters, illustration and e-commerce banners. </p>
                <div className='wall'>
                    {posters.map((image) => (
                        <NavLink key={image.src} to="/works?section=design" aria-label={`${image.alt}, see the design work`}>
                            <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
                        </NavLink>
                    ))}
                </div>
                <NavLink className='more' to="/works?section=design"> See the design work <FaArrowRight /> </NavLink>
            </section>

            <div className='range' aria-hidden="true">
                <Sun className='sun' data-depth="-0.2" />
                <Mountain4 className='ridge r4' data-depth="-0.1" />
                <Cloud className='cloud c1' />
                <Mountain3 className='ridge r3' data-depth="-0.05" />
                <Cloud className='cloud c2' />
                <Mountain2 className='ridge r2' />
                <Bird className='bird b1' />
                <Bird className='bird b2' />
            </div>

            <section className='practice'>
                <h2 className='label'> What I do </h2>
                <div className='columns'>
                    {practice.map((item, index) => (
                        <div key={item.title}>
                            <span className='seal'> {index + 1} </span>
                            <h3> {item.title} </h3>
                            <p> {item.lead} </p>
                            <ul>
                                {item.points.map((point) => <li key={point}> {point} </li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className='background'>
                <h2 className='label'> Background </h2>
                <div>
                    <p>
                        I trained as an engineer at Ocean University of China and at Polytech Nantes in
                        France, where my work turned to machine learning: scoring the visual quality of
                        mobile game images, then detecting human movement on small embedded sensors
                        during my internship at Intellinium.
                    </p>
                    <p>
                        Alongside the code I do graphic design, from posters to
                        e-commerce banners, and I draw pixel art in Aseprite. The games and apps here
                        are where the two meet.
                    </p>
                    <NavLink className='more' to="/experience"> Studies and experience <FaArrowRight /> </NavLink>
                </div>
            </section>

            <footer className='closing'>
                <div className='scene' aria-hidden="true">
                    <Sun className='sun' data-depth="-0.15" />
                    <Cloud className='cloud c1' />
                    <Mountain3 className='ridge r3' data-depth="-0.06" />
                    <Cloud className='cloud c2' />
                    <Mountain2 className='ridge r2' data-depth="-0.03" />
                    <Bird className='bird b1' />
                    <Bird className='bird b2' />
                    <Bird className='bird b3' />
                    <Mountain1 className='ridge r1' />
                </div>
                <div className='contact'>
                    <h2> Say hello </h2>
                    <div className="icon">
                        <a href="https://github.com/RedCarpG" target="_blank" rel="noreferrer" aria-label="GitHub"> <FaGithub /> </a>
                        <a href="https://www.linkedin.com/in/peng-gao-fr/" target="_blank" rel="noreferrer" aria-label="LinkedIn"> <FaLinkedin /> </a>
                        <a href="mailto:peng.gao1102@gmail.com" aria-label="Email"> <FaRegEnvelope /> </a>
                    </div>
                </div>
                <p className='credit'>
                    Drawn in Figma, built with React and GSAP.
                    {' '}<a href="https://github.com/RedCarpG/Website-Portfolio" target="_blank" rel="noreferrer">Source on GitHub</a>
                </p>
            </footer>
        </div>
    )
}

export default Home