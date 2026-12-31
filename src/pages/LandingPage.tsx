// src/pages/LandingPage.tsx
import * as React from "react";
import bg1 from "../assets/6.webp";
import star from "../assets/sun-svgrepo-com.png";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";

/* --------------------------------------------------------------------------
   TS/React/Framer-Motion compatibility helpers
   -------------------------------------------------------------------------- */
const MDiv = motion.div as any;
const MImg = motion.img as any;
const MA = motion.a as any;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

gsap.registerPlugin(ScrollTrigger);

function useArrayRef() {
  const lettersRef = React.useRef<HTMLSpanElement[]>([]);
  const setRef = (ref: HTMLSpanElement | null) => {
    if (ref) lettersRef.current.push(ref);
  };
  return [lettersRef, setRef] as const;
}

function LandingPage() {
  React.useLayoutEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const marqueeVariants = {
    animate: {
      x: [0, -1035],
      transition: { x: { repeat: Infinity, repeatType: "loop", duration: 8, ease: "linear" } },
    },
  };
  const marqueeVariants2 = {
    animate: {
      x: [-1035, 0],
      transition: { x: { repeat: Infinity, repeatType: "loop", duration: 8, ease: "linear" } },
    },
  };

  const [lettersRef, setLettersRef] = useArrayRef();
  const triggerRef = React.useRef<HTMLDivElement | null>(null);

  const text =
    "    I’m a frontend developer passionate about building clean, high-performance, and visually engaging web applications. Skilled in React, Next.js, TypeScript, and modern CSS, I focus on crafting accessible, responsive, and user-friendly interfaces. I enjoy collaborating with designers and teams to transform ideas into functional, scalable products that deliver real value. Always eager to learn and improve, I stay up to date with the latest frontend technologies and best practices. Feel free to reach out via email or connect with me on LinkedIn/GitHub — I’m open to exciting opportunities and collaborations.";

  React.useEffect(() => {
    const anim = gsap.to(lettersRef.current, {
      scrollTrigger: { trigger: triggerRef.current, scrub: true, start: "top center", end: "bottom 80%" },
      color: "#fff",
      duration: 5,
      stagger: 1,
    });
    return () => {
      anim.kill();
    };
  }, [lettersRef]);

  const month = [
    "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December",
  ];
  const d = new Date();
  const name = month[d.getMonth()];

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
        const colorAttr = section.getAttribute("data-color");
        if (colorAttr) {
          gsap.to(".wrap", {
            backgroundColor:
              colorAttr === "dark"
                ? (gsap.getProperty("html", "--dark") as string)
                : (gsap.getProperty("html", "--light") as string),
            immediateRender: false,
            scrollTrigger: { trigger: section, scrub: true, start: "top bottom", end: "+=100%" },
          });
        }
      });
    }, 800);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="flex justify-center flex-col relative">
      {/* Background images */}
      <div className="polygon-wrap overflow-x-hidden">
        <MImg
          initial={{ clipPath: "polygon(50% 0%, 80% 50%, 50% 100%, 20% 50%)", opacity: 0 }}
          animate={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="top-0 h-[120vh] w-[100vw] object-cover hidden md:fixed md:block"
          alt="bg"
          src={bg1}
        />
        <MImg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1 }}
          className="h-[100vh] w-full object-cover absolute top-0 left-0 md:hidden"
          alt="bg"
          src={bg1}
        />
      </div>

      <section className="wrap z-10 absolute top-0 left-0 w-full overflow-x-hidden">
        {/* ====================== HERO ====================== */}
        <div
          id="landing"
          className="section h-[100vh] color-dark relative flex flex-col-reverse sm:flex-row container mx-auto w-full gap-12 sm:justify-between sm:items-center !justify-end px-4"
          data-color="dark"
        >
          <div className="flex flex-col items-start sm:gap-10 justify-center">
            <h2 className="text-2xl sm:text-3xl font-mikh text-white md:pb-12">creative</h2>
            <MDiv
              initial={{ opacity: 0, scale: 0.5, x: -200 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.15 }}
              className="flex flex-col overflow-hidden items-baseline text-white font-anton text-[clamp(4.1rem,8vw+2rem,12rem)]"
            >
              <h1>FRONTEND</h1>
            </MDiv>
            <MDiv
              initial={{ opacity: 0, scale: 0.7, x: -200 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.45 }}
              className="text-white overflow-hidden flex flex-col justify-start items-baseline font-anton text-[clamp(4.1rem,8vw+2rem,12rem)] z-20"
            >
              <h1 className="flex items-end">DEVELOPER</h1>
            </MDiv>
          </div>

          <div className="flex flex-col w-full sm:h-full gap-20 items-end justify-center mt-16 sm:mt-0">
            <MDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="flex gap-2 items-center relative z-10 h-[7rem] sm:h-[17rem]"
            >
              <MImg
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 5.5, delay: 0.6, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 sm:w-20 sm:h-20 p-4 fill-black z-30 absolute top-4 xl:-top-[1.5rem] 2xl:-top-10 -left-12 sm:-left-20"
                alt="star"
                src={star}
              />
              <CountUp
                className="text-white font-anton text-[5rem] sm:text-[11rem] 2xl:text-[19rem] flex items-start"
                start={0}
                end={d.getDate()}
                duration={2.3}
                delay={0.9}
              />
              <div className="flex flex-col items-start h-full justify-end">
                <h1 className="text-white font-Caveat text-3xl">{name}</h1>
                <h1 className="text-white font-Caveat text-3xl">available for work</h1>
              </div>
            </MDiv>

            <div className="sm:flex hidden flex-col gap-3 justify-end items-end relative overflow-hidden">
              <MDiv
                initial={{ opacity: 0, x: -60, y: 50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-white text-[1.1rem] leading-8 font-anton text-left"
              >
                I am a frontend developer based in Iran. I have many years of experience in developing websites in all
                areas of digital. I love minimal and brutalist design. I love nature, food and art.
              </MDiv>
              <MA
                href="#contact"
                initial={{ opacity: 0, x: 140 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 1.0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center rounded-xl bg-white/90 text-black font-anton tracking-wide
                           h-12 px-6 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-white/70 mt-2"
              >
                CONTACT ME
              </MA>
            </div>
          </div>
        </div>

        {/* ====================== ABOUT ====================== */}
        <div
          id="about"
          className="section relative overflow-hidden mx-auto container w-full flex flex-col md:flex-row items-center md:justify-between md:gap-16 min-h-[100vh] md:h-[100vh] color-light md:mt-32 px-4"
          data-color="light"
        >
          <div className="w-full flex flex-col gap-3 h-full">
            <h1 className="font-anton text-5xl text-white mt-36 mb-1 flex sm:hidden">HELLO.I AM ALI</h1>
            <div className="spacing-small" />
            <div className="reveal">
              <div ref={triggerRef}>
                {text.split("").map((letter, index) => (
                  <span
                    ref={setLettersRef}
                    className="reveal-text font-anton text-center md:text-justify text-xl sm:text-3xl md:text-xl lg:text-2xl 2xl:text-3xl !leading-[3.3rem] sm:!leading-[4.5rem] md:!leading-[4rem] xl:!leading-[3rem] 2xl:!leading-[5.9rem]"
                    key={index}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </div>
            <div className="spacing" />
          </div>

          <div className="w-full relative flex items-center justify-center h-full">
            <div className="w-full max-w-[920px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl overflow-hidden relative">
              <MDiv
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.1 }}
                className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full bg-teal-400/30 blur-[120px]"
              />
              <MDiv
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 }}
                className="p-6 md:p-10 relative z-10"
              >
                <h3 className="text-white/80 tracking-widest text-xs md:text-sm">PORTFOLIO HIGHLIGHT</h3>
                <h2 className="text-white font-anton text-3xl md:text-5xl mt-2">Ali Badvi</h2>
                <p className="text-white/70 mt-3">
                  Frontend Developer — React, Next.js, TypeScript, Tailwind. I build performant, accessible experiences
                  with a love for minimal & brutalist aesthetics.
                </p>

                <img
                  src={projects[0].image}
                  alt={projects[0].alt}
                  loading="lazy"
                  decoding="async"
                  className="rounded-2xl border border-white/10 mt-6 w-full object-cover"
                />

                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
                  <StatPill label="Years" value={<CountUp end={d.getFullYear() - 2019} duration={1.4} />} />
                  <StatPill label="Projects" value={<CountUp end={24} duration={1.4} />} />
                  <StatPill label="Stack" value="React • Next • TS" />
                </div>
              </MDiv>
            </div>

            <div className="w-full h-full absolute top-0 left-0 z-30 pointer-events-none" />
          </div>
        </div>

        {/* ====================== MARQUEE 1 ====================== */}
        <div>
          <div className="marquee">
            <MDiv className="track" variants={marqueeVariants} animate="animate">
              <h1 className="font-anton">
                Let's Work Together. Let's Work Together. Let's Work Together. Let's Work Together. Let's Work Together.
                Let's Work Together. Let's Work Together
              </h1>
            </MDiv>
          </div>
        </div>

        {/* ====================== SELECTED WORKS ====================== */}
        <div
          id="works"
          className="section mx-auto container w-full min-h-[60vh] flex flex-col color-dark gap-20 px-4 py-16"
          data-color="light"
        >
          <div className="w-full flex items-center justify-start h-fit">
            <h1 className="font-anton text-white text-3xl">Selected work</h1>
          </div>

          {projects.map((p, index) => (
            <ProjectCard
              key={p.id}
              title={p.title}
              role={p.role}
              description={p.description}
              href={p.href}
              image={p.image}
              alt={p.alt}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>

        {/* ====================== MARQUEE 2 ====================== */}
        <div>
          <div className="marquee">
            <MDiv className="track" variants={marqueeVariants2} animate="animate">
              <h1 className="font-anton">
                Let's Work Together. Let's Work Together. Let's Work Together. Let's Work Together. Let's Work Together.
                Let's Work Together. Let's Work Together
              </h1>
            </MDiv>
          </div>
        </div>

        {/* ====================== CONTACT ====================== */}
        <div
          id="contact"
          className="section relative mx-auto container w-full flex flex-col sm:grid sm:grid-cols-2 items-center justify-between min-h-[90vh] sm:h-[100vh] color-light !bg-transparent px-4 py-16"
          data-color="dark"
        >
          <div className="w-full">
            <MDiv
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1, transition: { duration: 1, delay: 0.4 } }}
              className="overflow-hidden"
            >
              <h1 className="text-white font-anton text-[clamp(9rem,18vw,12rem)] leading-none">LET'S</h1>
            </MDiv>
            <MDiv
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1, transition: { duration: 1, delay: 0.6 } }}
              className="overflow-hidden -mt-3 md:-mt-6"
            >
              <h1 className="text-white font-anton text-[clamp(9rem,18vw,12rem)] leading-none">CONNECT</h1>
            </MDiv>
          </div>

          <div className="flex flex-col w-full h-full justify-between sm:mt-0 mt-8">
            <MDiv
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, transition: { duration: 1, delay: 0.8 } }}
              viewport={{ once: true }}
              className="z-20 md:mt-[8rem]"
            >
              <h2 className="font-anton text-white text-2xl md:text-3xl mb-5">I'm always interested in</h2>
              <div className="flex flex-wrap gap-3 md:gap-6 items-center">
                <CTA label="FRONTEND DEVELOPMENT" delay={1.0} />
                <CTA label="POLITICS" delay={1.2} />
                <CTA label="NATURE LOVER" delay={1.4} />
                <CTA label="ARTIFICIAL INTELLIGENCE" delay={1.6} />
                <CTA label="NEW TECHNOLOGIES" delay={1.8} />
                <CTA label="SPORTS" delay={2.0} />
                <CTA label="MOVIES" delay={2.2} />
                <CTA label="NEW DESIGNS" delay={2.4} />
              </div>
            </MDiv>

            <div className="mt-auto"> {/* New wrapper to push content to the bottom */}
              <MDiv
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0, transition: { duration: 1, delay: 1.0 } }}
                className="flex flex-wrap gap-4 md:gap-8 items-center mt-8 md:mt-10 pb-10"
              >
                <p className="font-anton text-white text-base md:text-2xl whitespace-nowrap">Have a project in mind?</p>
                <a
                  href="mailto:alibadvi96@gmail.com"
                  className="inline-flex items-center justify-center rounded-xl bg-gray-200 text-gray-800 font-anton
                           h-12 px-6 shadow hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                  CONTACT ME
                </a>
              </MDiv>

              <div className="w-full border-t border-gray-400/60 py-3">
                <div className="flex gap-6 sm:gap-8">
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href="https://www.linkedin.com/in/ali-badvi-5534aa15b/"
                    className="text-white hover:text-gray-300"
                  >
                    LinkedIn
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://github.com/Alibadvi" className="text-white hover:text-gray-300">
                    GitHub
                  </a>
                  <a className="text-white hover:text-gray-300" href="mailto:alibadvi96@gmail.com?subject=CV%20request">Request CV</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============ tiny presentational helpers ============ */
function StatPill({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/5 text-white/90 px-4 py-2 flex items-center justify-between">
      <span className="text-xs tracking-wider">{label}</span>
      <span className="font-anton text-lg ml-3">{value}</span>
    </div>
  );
}

function CTA({ label, delay }: { label: string; delay: number }) {
  return (
    <MA
      href="mailto:alibadvi96@gmail.com"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1, delay } }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center justify-center rounded-xl bg-white/10 text-white font-anton backdrop-blur
                  h-10 md:h-11 px-4 md:px-5 shadow hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40`}
    >
      {label}
    </MA>
  );
}

export default LandingPage;