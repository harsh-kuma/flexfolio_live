
"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    AnimatePresence,
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";

import {
    sendContactMessage,
    trackAnalyticsEvent,
} from "@/lib/api";

import toast from "react-hot-toast";
import { getInitials } from "../utils/getInitials";

const defaultImage =
  "https://res.cloudinary.com/dr38wac7n/image/upload/v1782923183/certificate_default_flexfolio_qhd3eu.png";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const navItems = [
  { id: "hero", label: "Home", icon: "⌂" },
  { id: "about", label: "About", icon: "◈" },
  { id: "experience", label: "Experience", icon: "▤" },
  { id: "projects", label: "Projects", icon: "◫" },
  { id: "skills", label: "Skills", icon: "✳" },
  { id: "certificates", label: "Certificates", icon: "✧" },
  { id: "contact", label: "Contact", icon: "↗" },
];

function SectionHeading({ eyebrow, title, number, dark }) {
  return (
    <motion.div
      variants={reveal}
      className="mb-12 flex items-end justify-between gap-4"
    >
      <div>
        <p
          className={`mb-3 text-[10px] font-bold uppercase tracking-[0.35em] ${
            dark ? "text-violet-400" : "text-violet-600"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`text-3xl font-black tracking-tight sm:text-4xl md:text-5xl ${
            dark ? "text-white" : "text-neutral-950"
          }`}
        >
          {title}
          <span className="text-violet-500">.</span>
        </h2>
      </div>
      <span
        className={`text-4xl font-black ${
          dark ? "text-white/10" : "text-black/10"
        }`}
      >
        {number}
      </span>
    </motion.div>
  );
}

function ProjectCard({ project, index, trackClick, dark }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);

  const handleMove = (e) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={reveal}
      onMouseMove={handleMove}
      whileHover={{ y: -9 }}
      className={`group relative overflow-hidden rounded-3xl border p-6 transition-colors duration-500 sm:p-8 ${
        dark
          ? "border-white/10 bg-white/[0.035] hover:border-violet-400/40 hover:bg-white/[0.06]"
          : "border-black/[0.08] bg-white hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/5"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), rgba(139,92,246,0.12), transparent 70%)",
      }}
    >
      <div className="relative z-10">
        <div className="mb-8 flex items-center justify-between">
          <span
            className={`text-4xl font-black ${
              dark ? "text-white/10" : "text-black/10"
            }`}
          >
            0{index + 1}
          </span>

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-xl text-violet-500 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
            ↗
          </div>
        </div>

        <h3
          className={`mb-3 text-xl font-bold transition-colors ${
            dark
              ? "text-white group-hover:text-violet-300"
              : "text-neutral-950 group-hover:text-violet-600"
          }`}
        >
          {project.title}
        </h3>

        {project.year && (
          <span className="mb-4 inline-block rounded-full bg-violet-500/10 px-3 py-1 text-[10px] font-bold tracking-wider text-violet-500">
            {project.year}
          </span>
        )}

        {project.description && (
          <div className="mb-6">
            <p
              className={`text-sm leading-7 ${
                dark ? "text-neutral-400" : "text-neutral-500"
              } ${expanded ? "" : "line-clamp-3"}`}
            >
              {project.description}
            </p>

            {project.description.length > 130 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-2 text-xs font-bold text-violet-500 hover:text-violet-400"
              >
                {expanded ? "Show less ↑" : "Read more ↓"}
              </button>
            )}
          </div>
        )}

        <div className="mb-7 flex flex-wrap gap-2">
          {project.skills?.map((skill, i) => (
            <span
              key={i}
              className={`rounded-lg border px-3 py-1.5 text-[10px] font-semibold ${
                dark
                  ? "border-white/10 bg-white/5 text-neutral-400"
                  : "border-black/5 bg-neutral-100 text-neutral-600"
              }`}
            >
              {skill}
            </span>
          ))}
        </div>

        <div
          className={`flex flex-wrap items-center gap-5 border-t pt-5 ${
            dark ? "border-white/10" : "border-black/5"
          }`}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackClick(`project_code:${project.title}`)}
              className={`text-xs font-bold transition-colors ${
                dark
                  ? "text-neutral-400 hover:text-white"
                  : "text-neutral-600 hover:text-violet-600"
              }`}
            >
              ◉ SOURCE CODE
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackClick(`project_live:${project.title}`)}
              className="text-xs font-bold text-violet-500 transition-colors hover:text-violet-400"
            >
              LIVE PREVIEW ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function CertificateCard({ cert, trackClick, dark }) {
  const [src, setSrc] = useState(cert.image?.url || defaultImage);
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      variants={reveal}
      whileHover={{ y: -8 }}
      className={`group overflow-hidden rounded-3xl border transition-all duration-500 ${
        dark
          ? "border-white/10 bg-white/[0.035] hover:border-amber-400/30"
          : "border-black/5 bg-white hover:shadow-xl hover:shadow-amber-500/5"
      }`}
    >
      <div
        className={`relative flex h-52 items-center justify-center overflow-hidden ${
          dark ? "bg-white/5" : "bg-neutral-100"
        }`}
      >
        {!loaded && (
          <div className="absolute h-7 w-7 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
        )}

        <img
          src={src}
          alt={cert.title || "Certificate"}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setSrc(defaultImage);
            setLoaded(true);
          }}
          className={`h-full w-full object-contain p-3 transition-all duration-700 group-hover:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="absolute right-4 top-4 rounded-xl bg-violet-500 px-3 py-2 text-xs font-bold text-white">
          ✧ VERIFIED
        </div>
      </div>

      <div className="p-6">
        <h3
          className={`mb-2 text-lg font-bold ${
            dark ? "text-white" : "text-neutral-950"
          }`}
        >
          {cert.title}
        </h3>

        {cert.issuer && (
          <p
            className={`mb-3 text-sm ${
              dark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            {cert.issuer}
          </p>
        )}

        {cert.issueDate && (
          <p className="mb-5 text-xs font-semibold text-amber-500">
            {cert.issueDate}
          </p>
        )}

        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackClick(`certificate:${cert.title}`)}
            className="inline-flex items-center gap-2 text-xs font-bold text-violet-500 hover:text-violet-400"
          >
            VIEW CREDENTIAL ↗
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Template9({
  data,
  owner_key,
  working,
  system_allow,
}) {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const mainRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.25],
    [1, 0]
  );

  const hasAbout = !!data?.about;
  const hasExperience = !!data?.experience?.length;
  const hasProjects = !!data?.projects?.length;
  const hasSkills = !!data?.skills?.length;
  const hasCertificates = !!data?.certificates?.length;

  const visibleNav = navItems.filter((item) => {
    if (item.id === "about") return hasAbout;
    if (item.id === "experience") return hasExperience;
    if (item.id === "projects") return hasProjects;
    if (item.id === "skills") return hasSkills;
    if (item.id === "certificates") return hasCertificates;
    return true;
  });

  const theme = dark
    ? {
        page: "bg-[#09090f] text-neutral-300",
        surface: "bg-[#101019]",
        card: "bg-white/[0.035] border-white/10",
        heading: "text-white",
        muted: "text-neutral-400",
        border: "border-white/10",
        nav: "bg-[#101019]/90",
      }
    : {
        page: "bg-[#f7f7fb] text-neutral-600",
        surface: "bg-white",
        card: "bg-white border-black/[0.07]",
        heading: "text-neutral-950",
        muted: "text-neutral-500",
        border: "border-black/[0.07]",
        nav: "bg-white/90",
      };

  const trackClick = (meta) => {
    if (!working || !owner_key) return;

    const visitorId = localStorage.getItem("visitorId");
    const sessionId = sessionStorage.getItem("sessionId");

    if (!visitorId || !sessionId) return;

    trackAnalyticsEvent({
      portfolioId: owner_key,
      visitorId,
      sessionId,
      eventType: "click",
      meta,
    });
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  };

  const formatDate = (value) => {
    if (!value) return "Present";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!working) {
      toast("Contact form is available in published portfolios.");
      return;
    }

    try {
      setLoading(true);

      await sendContactMessage({
        portfolioId: owner_key,
        ...formData,
      });

      trackClick("contact_form");

      toast.success("Message delivered successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to send message."
      );
    } finally {
      setLoading(false);
    }
  };

  // Scroll spy
  useEffect(() => {
    const elements = visibleNav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.3, 0.6],
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [
    hasAbout,
    hasExperience,
    hasProjects,
    hasSkills,
    hasCertificates,
  ]);

  // Mobile menu body lock
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape key closes mobile menu
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div
      ref={mainRef}
      className={`relative min-h-screen overflow-clip font-sans transition-colors duration-500 ${theme.page}`}
    >
      {/* SCROLL PROGRESS */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
      />

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 70, -30, 0],
            y: [0, 50, -40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-violet-600/10 blur-[130px]"
        />

        <motion.div
          animate={{
            x: [0, -70, 40, 0],
            y: [0, -50, 60, 0],
          }}
          transition={{
            duration: 23,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-[35%] h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[130px]"
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* DESKTOP NAVIGATION */}
      <aside
        className={`fixed left-0 top-0 z-50 hidden h-screen w-[82px] flex-col items-center border-r py-8 transition-colors duration-500 lg:flex ${theme.nav} ${theme.border}`}
      >
        <button
          onClick={() => scrollTo("hero")}
          className="mb-14 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-lg font-black text-white shadow-lg shadow-violet-500/20 transition-transform hover:rotate-6 hover:scale-110"
        >
          {getInitials(data?.fullName || "F")}
        </button>

        <nav className="flex flex-1 flex-col items-center gap-3">
          {visibleNav.map((item) => (
            <button
              key={item.id}
              title={item.label}
              onClick={() => scrollTo(item.id)}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-xl text-xl transition-all duration-300 ${
                activeSection === item.id
                  ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                  : dark
                    ? "text-neutral-500 hover:bg-white/10 hover:text-white"
                    : "text-neutral-400 hover:bg-violet-500/10 hover:text-violet-600"
              }`}
            >
              {item.icon}

              <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-lg bg-neutral-900 px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all group-hover:translate-x-1 group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => setDark(!dark)}
          title={dark ? "Switch to day mode" : "Switch to night mode"}
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl transition-all duration-300 hover:rotate-12 ${
            dark
              ? "bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"
              : "bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/20"
          }`}
        >
          {dark ? "☀" : "☾"}
        </button>
      </aside>

      {/* MOBILE HEADER */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 flex h-[68px] items-center justify-between border-b px-5 backdrop-blur-2xl transition-colors duration-500 lg:hidden ${theme.nav} ${theme.border}`}
      >
        <button
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-xs font-black text-white">
            {getInitials(data?.fullName || "F")}
          </span>
          <span className={`text-sm font-bold ${theme.heading}`}>
            {data?.fullName || "Portfolio"}
          </span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
          >
            {dark ? "☀" : "☾"}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${
              dark ? "bg-white/10 text-white" : "bg-black/5 text-black"
            }`}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease }}
              className={`fixed bottom-0 right-0 top-[68px] z-[60] flex w-[85%] max-w-sm flex-col border-l p-7 shadow-2xl lg:hidden ${theme.surface} ${theme.border}`}
            >
              <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.35em] text-violet-500">
                Explore Portfolio
              </p>

              <nav className="flex flex-col gap-2">
                {visibleNav.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center gap-5 rounded-2xl px-5 py-4 text-left text-sm font-semibold transition-all ${
                      activeSection === item.id
                        ? "bg-violet-500 text-white"
                        : dark
                          ? "text-neutral-400 hover:bg-white/5 hover:text-white"
                          : "text-neutral-600 hover:bg-violet-500/10"
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    {item.label}
                    <span className="ml-auto">↗</span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-auto border-t border-current/10 pt-7">
                <p className={`text-xs ${theme.muted}`}>
                  Let's create something amazing.
                </p>
                {data?.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="mt-3 block break-all text-sm font-bold text-violet-500"
                  >
                    {data.email}
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <main className="relative z-10 mx-auto max-w-[1450px] px-5 pb-20 pt-24 sm:px-10 lg:ml-[82px] lg:px-16 lg:pt-12 xl:px-24">

        {/* HERO */}
        <section
          id="hero"
          className="relative flex min-h-[calc(100svh-80px)] scroll-mt-24 flex-col justify-center border-b border-current/10 py-20"
        >
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10 max-w-4xl"
          >
            <motion.div
              variants={reveal}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-500">
                Available for opportunities
              </span>
            </motion.div>

            <motion.p
              variants={reveal}
              className={`mb-5 text-sm font-semibold tracking-widest ${theme.muted}`}
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              variants={reveal}
              className={`mb-6 text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl ${theme.heading}`}
            >
              {data?.fullName || "Your Name"}
              <span className="block bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
                {data?.title || "Creative Developer"}
              </span>
            </motion.h1>

            {data?.bio && (
              <motion.p
                variants={reveal}
                className={`mb-10 max-w-2xl text-base leading-8 sm:text-lg ${theme.muted}`}
              >
                {data.bio}
              </motion.p>
            )}

            <motion.div
              variants={reveal}
              className="flex flex-wrap gap-4"
            >
              {hasProjects && (
                <button
                  onClick={() => scrollTo("projects")}
                  className="group flex items-center gap-4 rounded-2xl bg-violet-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-violet-500/40"
                >
                  Explore My Work
                  <span className="transition-transform group-hover:translate-x-2">
                    →
                  </span>
                </button>
              )}

              {data?.resume?.url && (
                <a
                  href={data.resume.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-3 rounded-2xl border px-7 py-4 text-sm font-bold transition-all hover:-translate-y-1 ${
                    dark
                      ? "border-white/15 text-white hover:bg-white/10"
                      : "border-black/10 text-neutral-800 hover:bg-white"
                  }`}
                >
                  Download Resume ↓
                </a>
              )}
            </motion.div>

            {/* SOCIAL LINKS */}
            <motion.div
              variants={reveal}
              className="mt-12 flex flex-wrap items-center gap-6"
            >
              {data?.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackClick("github")}
                  className={`text-xs font-bold tracking-widest transition-colors hover:text-violet-500 ${theme.muted}`}
                >
                  GITHUB ↗
                </a>
              )}

              {data?.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackClick("linkedin")}
                  className={`text-xs font-bold tracking-widest transition-colors hover:text-violet-500 ${theme.muted}`}
                >
                  LINKEDIN ↗
                </a>
              )}

              {data?.email && (
                <a
                  href={`mailto:${data.email}`}
                  onClick={() => trackClick("email")}
                  className={`text-xs font-bold tracking-widest transition-colors hover:text-violet-500 ${theme.muted}`}
                >
                  EMAIL ↗
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* PROFILE IMAGE */}
          {data?.image?.url && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.4, ease }}
              className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block"
            >
              <motion.div
                animate={{ y: [0, -18, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-violet-500/30 to-cyan-400/20 blur-2xl" />
                <img
                  src={data.image.url}
                  alt={data.fullName || "Profile"}
                  className="relative h-[340px] w-[280px] rounded-[2.5rem] border border-white/10 object-cover shadow-2xl xl:h-[420px] xl:w-[340px]"
                />
                <div className="absolute -bottom-5 -left-8 rounded-2xl border border-white/10 bg-[#171723] px-5 py-4 shadow-xl">
                  <p className="text-xs font-bold text-white">
                    Creative Mind ✦
                  </p>
                  <p className="mt-1 text-[10px] text-neutral-400">
                    Building the future
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`absolute bottom-8 right-0 hidden text-xs font-bold tracking-widest lg:block ${theme.muted}`}
          >
            SCROLL TO EXPLORE ↓
          </motion.div>
        </section>

        {/* ABOUT */}
        {hasAbout && (
          <section
            id="about"
            className="scroll-mt-24 border-b border-current/10 py-24"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <SectionHeading
                eyebrow="Get to know me"
                title="About Me"
                number="01"
                dark={dark}
              />

              <motion.div
                variants={reveal}
                className={`relative overflow-hidden rounded-[2rem] border p-8 sm:p-12 ${theme.card}`}
              >
                <span className="absolute -right-5 -top-16 text-[200px] font-black leading-none text-violet-500/[0.06]">
                  "
                </span>

                <div className="relative z-10 max-w-4xl">
                  <span className="mb-7 block text-5xl text-violet-500">
                    ✦
                  </span>
                  <p className={`text-base leading-9 sm:text-xl sm:leading-10 ${theme.muted}`}>
                    {data.about}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </section>
        )}

        {/* EXPERIENCE */}
        {hasExperience && (
          <section
            id="experience"
            className="scroll-mt-24 border-b border-current/10 py-24"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              <SectionHeading
                eyebrow="My journey"
                title="Experience"
                number="02"
                dark={dark}
              />

              <div className="relative ml-3 space-y-8 border-l-2 border-violet-500/20 pl-8 sm:ml-6 sm:pl-12">
                {data.experience.map((exp, i) => (
                  <motion.article
                    key={i}
                    variants={reveal}
                    whileHover={{ x: 7 }}
                    className={`relative rounded-3xl border p-6 transition-colors duration-300 sm:p-8 ${theme.card}`}
                  >
                    <motion.span
                      animate={{
                        boxShadow: [
                          "0 0 0px rgba(139,92,246,0.2)",
                          "0 0 20px rgba(139,92,246,0.7)",
                          "0 0 0px rgba(139,92,246,0.2)",
                        ],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                      }}
                      className="absolute -left-[41px] top-9 h-4 w-4 rounded-full border-4 border-violet-500 bg-violet-500 sm:-left-[57px]"
                    />

                    <div className="flex flex-col justify-between gap-5 sm:flex-row">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border ${theme.border} ${dark ? "bg-white/5" : "bg-neutral-100"}`}>
                          {exp.companyLogo ? (
                            <img
                              src={exp.companyLogo}
                              alt={exp.company || "Company"}
                              className="h-full w-full object-contain p-1"
                            />
                          ) : (
                            <span className="text-xl font-black text-violet-500">
                              {exp.company?.[0] || "C"}
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className={`text-lg font-bold ${theme.heading}`}>
                            {exp.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-violet-500">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      {exp.startDate && (
                        <span className={`h-fit rounded-xl px-4 py-2 text-xs font-bold ${dark ? "bg-white/5 text-neutral-400" : "bg-neutral-100 text-neutral-600"}`}>
                          {formatDate(exp.startDate)} —{" "}
                          {exp.current ? "Present" : formatDate(exp.endDate)}
                        </span>
                      )}
                    </div>

                    {exp.description && (
                      <p className={`mt-6 text-sm leading-8 ${theme.muted}`}>
                        {exp.description}
                      </p>
                    )}
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* PROJECTS */}
        {hasProjects && (
          <section
            id="projects"
            className="scroll-mt-24 border-b border-current/10 py-24"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
            >
              <SectionHeading
                eyebrow="Things I've built"
                title="Featured Projects"
                number="03"
                dark={dark}
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {data.projects.map((project, i) => (
                  <ProjectCard
                    key={i}
                    project={project}
                    index={i}
                    trackClick={trackClick}
                    dark={dark}
                  />
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* SKILLS */}
        {hasSkills && (
          <section
            id="skills"
            className="scroll-mt-24 border-b border-current/10 py-24"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <SectionHeading
                eyebrow="What I work with"
                title="My Tech Stack"
                number="04"
                dark={dark}
              />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {data.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    variants={reveal}
                    whileHover={{
                      y: -7,
                      scale: 1.04,
                      rotate: i % 2 === 0 ? 1 : -1,
                    }}
                    className={`group relative overflow-hidden rounded-2xl border p-6 text-center transition-all duration-300 ${theme.card}`}
                  >
                    <div className="absolute inset-0 translate-y-full bg-gradient-to-t from-violet-500/10 to-transparent transition-transform duration-500 group-hover:translate-y-0" />

                    <span className="relative z-10 mb-3 block text-2xl text-violet-500 transition-transform duration-300 group-hover:scale-125">
                      ✳
                    </span>

                    <span className={`relative z-10 text-sm font-bold ${theme.heading}`}>
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* CERTIFICATES */}
        {hasCertificates && (
          <section
            id="certificates"
            className="scroll-mt-24 border-b border-current/10 py-24"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              <SectionHeading
                eyebrow="Achievements"
                title="Certifications"
                number="05"
                dark={dark}
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {data.certificates.map((cert, i) => (
                  <CertificateCard
                    key={i}
                    cert={cert}
                    trackClick={trackClick}
                    dark={dark}
                  />
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-24 py-24"
        >
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <SectionHeading
              eyebrow="Have a project in mind?"
              title="Let's Connect"
              number="06"
              dark={dark}
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* CONTACT INFO */}
              <motion.div
                variants={reveal}
                className="flex flex-col justify-between"
              >
                <div>
                  <h3 className={`mb-5 text-3xl font-black sm:text-4xl ${theme.heading}`}>
                    Let's make something
                    <span className="block bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                      extraordinary.
                    </span>
                  </h3>

                  <p className={`max-w-md text-sm leading-8 ${theme.muted}`}>
                    Have an idea, an opportunity, or just want to say hello?
                    My inbox is always open. Let's create something meaningful
                    together.
                  </p>
                </div>

                <div className="mt-10 space-y-5">
                  {data?.email && (
                    <a
                      href={`mailto:${data.email}`}
                      onClick={() => trackClick("email")}
                      className="group flex items-center gap-4"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-xl text-violet-500 transition-transform group-hover:rotate-12">
                        ✉
                      </span>
                      <span>
                        <span className={`block text-[10px] font-bold uppercase tracking-widest ${theme.muted}`}>
                          Email me
                        </span>
                        <span className={`mt-1 block break-all text-sm font-bold ${theme.heading}`}>
                          {data.email}
                        </span>
                      </span>
                    </a>
                  )}

                  {data?.location && (
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-xl text-cyan-500">
                        ◎
                      </span>
                      <span>
                        <span className={`block text-[10px] font-bold uppercase tracking-widest ${theme.muted}`}>
                          Location
                        </span>
                        <span className={`mt-1 block text-sm font-bold ${theme.heading}`}>
                          {data.location}
                        </span>
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-5">
                    {data?.github && (
                      <a
                        href={data.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackClick("github")}
                        className={`rounded-xl border px-4 py-3 text-xs font-bold transition-all hover:-translate-y-1 hover:border-violet-500 hover:text-violet-500 ${theme.border}`}
                      >
                        GITHUB ↗
                      </a>
                    )}

                    {data?.linkedin && (
                      <a
                        href={data.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackClick("linkedin")}
                        className={`rounded-xl border px-4 py-3 text-xs font-bold transition-all hover:-translate-y-1 hover:border-violet-500 hover:text-violet-500 ${theme.border}`}
                      >
                        LINKEDIN ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* CONTACT FORM */}
              <motion.form
                variants={reveal}
                onSubmit={handleSubmit}
                className={`rounded-[2rem] border p-6 sm:p-9 ${theme.card}`}
              >
                <h3 className={`mb-7 text-xl font-bold ${theme.heading}`}>
                  Send a message
                </h3>

                <div className="space-y-5">
                  {[
                    {
                      name: "name",
                      label: "Your Name",
                      placeholder: "John Doe",
                      type: "text",
                    },
                    {
                      name: "email",
                      label: "Email Address",
                      placeholder: "john@example.com",
                      type: "email",
                    },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className={`mb-2 block text-[10px] font-bold uppercase tracking-widest ${theme.muted}`}>
                        {field.label}
                      </label>

                      <input
                        name={field.name}
                        type={field.type}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        maxLength={field.name === "name" ? 100 : 254}
                        className={`w-full rounded-xl border px-4 py-4 text-sm outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 ${
                          dark
                            ? "border-white/10 bg-black/20 text-white placeholder:text-neutral-600"
                            : "border-black/10 bg-neutral-50 text-neutral-900 placeholder:text-neutral-400"
                        }`}
                      />
                    </div>
                  ))}

                  <div>
                    <label className={`mb-2 block text-[10px] font-bold uppercase tracking-widest ${theme.muted}`}>
                      Your Message
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your idea..."
                      rows={5}
                      maxLength={5000}
                      required
                      className={`w-full resize-none rounded-xl border px-4 py-4 text-sm outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 ${
                        dark
                          ? "border-white/10 bg-black/20 text-white placeholder:text-neutral-600"
                          : "border-black/10 bg-neutral-50 text-neutral-900 placeholder:text-neutral-400"
                      }`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.97 }}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 text-sm font-bold text-white shadow-xl shadow-violet-500/20 transition-all hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Sending Message..." : "Send Message"}
                    {!loading && <span>↗</span>}
                  </motion.button>
                </div>
              </motion.form>
            </div>
          </motion.div>
        </section>

        {/* FOOTER */}
        <footer className={`flex flex-col items-center justify-between gap-5 border-t py-8 text-center sm:flex-row sm:text-left ${theme.border}`}>
          <p className={`text-xs ${theme.muted}`}>
            © {new Date().getFullYear()} {data?.fullName || "Portfolio"}.
            All rights reserved.
          </p>

          {(!system_allow?.removeBranding || !system_allow) && (
            <a
              href="https://flexfolio.online"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-violet-500 transition-colors hover:text-fuchsia-500"
            >
              Crafted with ♥ Flexfolio
            </a>
          )}

          <button
            onClick={() => scrollTo("hero")}
            className={`text-xs font-bold transition-colors hover:text-violet-500 ${theme.muted}`}
          >
            BACK TO TOP ↑
          </button>
        </footer>
      </main>
    </div>
  );
}
