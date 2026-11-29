import './Home.scss'
import React, { useRef, useCallback, forwardRef, useImperativeHandle } from 'react'
import { Tween, Timeline, PlayState } from 'react-gsap'
import { useScrollScene } from '../lib/scrollScene'
import Sun from "../assets/svg/Sun.svg?react"
import Mountain4 from "../assets/svg/Mountain4.svg?react"
import Mountain3 from "../assets/svg/Mountain3.svg?react"
import Mountain2 from "../assets/svg/Mountain2.svg?react"
import Mountain1 from "../assets/svg/Mountain1.svg?react"
import Journey from "../assets/svg/Journey.svg?react"
import NearBank from "../assets/svg/NearBank.svg?react"
import Bird from "../assets/svg/Bird.svg?react"
import Cloud from "../assets/svg/Cloud.svg?react"
import { FaGithub, FaLinkedin, FaRegEnvelope, FaAngleDown, FaArrowRight } from "react-icons/fa"
import { featuredWorks, posters, CHRONIQ_URL, LOST_VIKING_URL } from "../data/works"
import { TypedLines, StarSphere, GameClip, PosterFan } from "../components/demos"
import lostVikingClip from "../assets/video/lost-viking.mp4"

const [, lostVikingWork, skillsWork] = featuredWorks
const lostVikingImage = lostVikingWork.image
const skillNames = skillsWork.coverLines ?? []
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
        const journey = useRef(null);
        const nearBank = useRef(null);
        const mount2 = useRef(null);
        const mount3 = useRef(null);
        const mount4 = useRef(null);
        const peng = useRef(null);
        const gao = useRef(null);
        const s1 = useRef(null);
        const s2 = useRef(null);
        const s3 = useRef(null);
        const s4 = useRef(null);
        const cta = useRef(null);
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
            journey,
            nearBank,
            mount2,
            mount3,
            mount4,
            peng,
            gao,
            s1,
            s2,
            s3,
            s4,
            cta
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
                {/* The foreground the works travel along: a pavilion, a river, a moon bridge, a boat. */}
                <Journey ref={journey} className={"svg-journey"} aria-hidden="true"/>
                {/* The near bank, on our side of the lake: the closest layer, at the bottom of the screen. */}
                <NearBank ref={nearBank} className={"svg-near"} aria-hidden="true"/>

                {/* The works, shown one at a time in the sky while the scene holds still. */}
                <div ref={s1} className='show'>
                    <div className='art'>
                        <NavLink className='frame' to="/works" tabIndex={-1} aria-hidden="true">
                            <TypedLines lines={skillNames} stage={1} />
                        </NavLink>
                    </div>
                    <div className='words'>
                        <p className='kind'> <span className='seal'>1</span> AI tools </p>
                        <h2> Agent Skills </h2>
                        <p> Ten skills that teach coding agents how to do a job properly. </p>
                        <NavLink className='more' to="/works"> See it in Works <FaArrowRight /> </NavLink>
                    </div>
                </div>
                <div ref={s2} className='show flip'>
                    <div className='art'>
                        <a className='frame' href={CHRONIQ_URL} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                            <StarSphere stage={2} />
                        </a>
                    </div>
                    <div className='words'>
                        <p className='kind'> <span className='seal'>2</span> Web apps </p>
                        <h2> ChroniQ </h2>
                        <p> A calendar, the real night sky and three chart traditions in one app. </p>
                        <a className='more' href={CHRONIQ_URL} target="_blank" rel="noreferrer"> Open the app <FaArrowRight /> </a>
                    </div>
                </div>
                <div ref={s3} className='show'>
                    <div className='art'>
                        <a className='frame square' href={LOST_VIKING_URL} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                            <GameClip src={lostVikingClip} poster={lostVikingImage} stage={3} />
                        </a>
                        <span className='viking' aria-hidden="true" />
                    </div>
                    <div className='words'>
                        <p className='kind'> <span className='seal'>3</span> Games </p>
                        <h2> Lost Viking </h2>
                        <p> A shooter I draw, program and tune myself. It runs in the browser. </p>
                        <a className='more' href={LOST_VIKING_URL} target="_blank" rel="noreferrer"> Play it <FaArrowRight /> </a>
                    </div>
                </div>
                <div ref={s4} className='show flip'>
                    <NavLink className='art' to="/works?section=design" tabIndex={-1} aria-hidden="true">
                        <PosterFan images={posters} stage={4} />
                    </NavLink>
                    <div className='words'>
                        <p className='kind'> <span className='seal'>4</span> Graphic design </p>
                        <h2> Posters and banners </h2>
                        <p> Print, illustration and e-commerce work, and the mountains on this page. </p>
                        <NavLink className='more' to="/works?section=design"> See the design work <FaArrowRight /> </NavLink>
                    </div>
                </div>

                <div ref={cta} className='cta'>
                    <NavLink className='primary' to="/works"> See all works <FaArrowRight /> </NavLink>
                </div>
            </>
        );
    });

    // The scene runs over the first 650vh of the 775vh track; the rest holds the last frame.
    const timeline = useRef<any>(null)
    const track = useRef<HTMLElement>(null)
    const stages = useCallback(() => Array.from(document.querySelectorAll<HTMLElement>('#home-page .animation .show')), [])
    useScrollScene(timeline, track, 650 / 775, stages)

    return (
        <div id="home-page" className='home'>
        <section id='trigger' ref={track} />
                <Timeline ref={timeline} playState={PlayState.pause}>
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
                            { label: "show1", position: 100},
                            { label: "show2", position: 120},
                            { label: "show3", position: 140},
                            { label: "show4", position: 160},
                            { label: "name", position: 180},
                        ]}
                    >
                        {/* Tweens are listed last to first: each one sets its starting values when it is
                            made, so the earliest stage has to be made last to give the opening frame. */}

                        {/* Name */}
                        <Tween target="cta" ease="power2.out"
                            from={{ autoAlpha: 0, y: "6vh" }}
                            to={{ autoAlpha: 1, y: "0vh" }}
                            duration={8}
                            position={"name+=12"}
                        />
                        <Tween target="peng" ease="power3.inOut" 
                            from={{ x: "25vw", y: "100vh", opacity: 0}}
                            to={{ y: "20vh", opacity: 1}} 
                            duration={20}
                            position={"name"}
                        />
                        <Tween target="gao" ease="power3.inOut" 
                            from={{ x: "-25vw", y: "100vh", opacity: 0}}
                            to={{ y: "0vh", opacity: 1}} 
                            duration={20}
                            position={"name"}
                        />
                        {/* The foreground comes home: the journey leaves to the left as Mountain1 returns from the right. */}
                        <Tween target="mount1" ease="power1.inOut"
                            from={{ xPercent: 100, y: "16vh" }}
                            to={{ xPercent: 0, y: "30vh" }}
                            duration={14}
                            position={"name"}
                        />
                        <Tween target="journey" ease="power1.inOut"
                            from={{ xPercent: -75, y: "16vh" }}
                            to={{ xPercent: -100, y: "30vh" }}
                            duration={14}
                            position={"name"}
                        />
                        <Tween target="nearBank" ease="power1.inOut"
                            from={{ xPercent: -75 }}
                            to={{ xPercent: -100 }}
                            duration={14}
                            position={"name"}
                        />
                        {/* Off screen, the journey's overlap with Mountain1 would show at the edge. */}
                        <Tween target="journey"
                            from={{ autoAlpha: 1 }}
                            to={{ autoAlpha: 0 }}
                            duration={0}
                            position={"name+=14"}
                        />

                        {/* The works: each rises into the sky, holds, and leaves as the next arrives */}
                        {(["s4", "s3", "s2", "s1"] as const).map((target, index) => {
                            const label = `show${4 - index}`
                            return (
                                <React.Fragment key={target}>
                                    <Tween target={target} ease="power2.in"
                                        from={{ autoAlpha: 1, y: "0vh" }}
                                        to={{ autoAlpha: 0, y: "-14vh" }}
                                        duration={5}
                                        position={`${label}+=16`}
                                    />
                                    <Tween target={target} ease="power3.out"
                                        from={{ autoAlpha: 0, y: "34vh" }}
                                        to={{ autoAlpha: 1, y: "0vh" }}
                                        duration={8}
                                        position={`${label}+=1`}
                                    />
                                </React.Fragment>
                            )
                        })}
                        {/* The landscape travels with the works. The sky, the sun and the far mountains stay;
                            in front, Mountain1 slides out to the left and the journey slides in behind it,
                            one screen per work: a pavilion, a river, a moon bridge, a boat.
                            The two slide by percentages of their own widths, not by vw: vw includes the
                            scrollbar and their widths do not, so steps in vw left a gap of one scrollbar
                            per screen between them. The journey is four screens wide, so 25% is one.
                            Both also rise from 30vh to 16vh while the works are on show, so the lake
                            along their bottom edge, at Mountain1's height, comes into view.
                            The entry starts at show1, when stage 4's tween on mount1 has ended: while
                            the two overlapped, both set mount1's y and it fell out of step with the
                            journey. */}
                        {[4, 3, 2].map((k) => (
                            <React.Fragment key={k}>
                                <Tween target="journey" ease="power1.inOut"
                                    from={{ xPercent: -(k - 2) * 25 }}
                                    to={{ xPercent: -(k - 1) * 25 }}
                                    duration={9}
                                    position={`show${k}-=4`}
                                />
                                <Tween target="nearBank" ease="power1.inOut"
                                    from={{ xPercent: -(k - 2) * 25 }}
                                    to={{ xPercent: -(k - 1) * 25 }}
                                    duration={9}
                                    position={`show${k}-=4`}
                                />
                            </React.Fragment>
                        ))}
                        <Tween target="journey" ease="power1.inOut"
                            from={{ xPercent: 25, y: "30vh" }}
                            to={{ xPercent: 0, y: "16vh" }}
                            duration={10}
                            position={"show1"}
                        />
                        <Tween target="nearBank" ease="power1.inOut"
                            from={{ xPercent: 25 }}
                            to={{ xPercent: 0 }}
                            duration={10}
                            position={"show1"}
                        />
                        {/* Hidden until the works: parked off screen, its overlap with Mountain1 showed at the edge. */}
                        <Tween target="journey"
                            from={{ autoAlpha: 0 }}
                            to={{ autoAlpha: 1 }}
                            duration={0}
                            position={"show1"}
                        />
                        <Tween target="mount1" ease="power1.inOut"
                            from={{ xPercent: 0, y: "30vh" }}
                            to={{ xPercent: -100, y: "16vh" }}
                            duration={10}
                            position={"show1"}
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
                        <Tween target="cloudSun2" ease="power1.inOut" 
                            from={{ x: "-2vw", y: "0vh", scale: 1.5}}
                            to={{ x: "35vw", y: "-12vh", scale: .8}} 
                            duration={40}
                            position={"stage3"}
                        />
                        <Tween target="cloudSun1" ease="power1.inOut" 
                            from={{ x: "10vw", y: "0vh", scale: .8, opacity: 1 }}
                            to={{ x: "15vw", y: "-10vh", scale: .3, opacity: .8 }} 
                            duration={40}
                            position={"stage3"}
                        />
                        <Tween target="mount1" ease="power3.inOut" 
                            from={{ x: "0vw", y: "5vh", scale: 1.1 }}
                            to={{ x: "0", y: "30vh", scale: 1 }} 
                            duration={20}
                            position={"stage4"}
                        />
                        {/* The sun and its clouds travel in one move across stages 3 and 4. When the sun
                            held still through stage 3 while the mountains rose, it seemed to drop against
                            them (induced motion), most of all on large screens, and then set off again.
                            For this move it scales about its centre: about its bottom edge, as in stage 1,
                            shrinking pulled it down while the clouds rose over it, so it still seemed to
                            sink. The origin switches where the sun is at scale 1, so nothing jumps, and
                            -24vh about the centre ends close to where -30vh about the bottom did. */}
                        <Tween target="sun" ease="power1.inOut"
                            from={{ y: "-6rem", x: "0vw", scale: 1}}
                            to={{ y: "-24vh", x: "30vw", scale: .7}}
                            duration={40}
                            position={"stage3"}
                        />
                        <Tween target="sun"
                            from={{ transformOrigin: "50% 100%" }}
                            to={{ transformOrigin: "50% 50%" }}
                            duration={0}
                            position={"stage3"}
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
        <footer className='home-foot'>
            <div className="icon">
                <a href="https://github.com/RedCarpG" target="_blank" rel="noreferrer" aria-label="GitHub"> <FaGithub /> </a>
                <a href="https://www.linkedin.com/in/peng-gao-fr/" target="_blank" rel="noreferrer" aria-label="LinkedIn"> <FaLinkedin /> </a>
                <a href="mailto:peng.gao1102@gmail.com" aria-label="Email"> <FaRegEnvelope /> </a>
            </div>
            <p>
                Drawn in Figma, built with React and GSAP.
                {' '}<a href="https://github.com/RedCarpG/RedCarpG.github.io" target="_blank" rel="noreferrer">Source on GitHub</a>
            </p>
        </footer>
        </div>
    )
}

export default Home