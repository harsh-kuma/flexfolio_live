
"use client";

import { sendContactMessage, trackAnalyticsEvent } from "@/lib/api";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Globe,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Moon,
  Send,
  Sparkles,
  Sun,
  Terminal,
  X,
  Zap
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getInitials } from "../utils/getInitials";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Template10({
  data = {},
  owner_key,
  working,
  system_allow,
}) {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const name = data.fullName || "Your Name";
  const title = data.title || "Creative Developer";
  const email = data.email || "";
  const location = data.location || "";
  const bio =
    data.bio ||
    "I build digital experiences that combine technology, creativity, and thoughtful design.";
  const about = data.about || bio;
  const projects = data.projects || [];
  const skills = data.skills || [];
  const experience = data.experience || [];
  const certificates = data.certificates || [];
  const initials = getInitials(name);

  const trackClick = (meta) => {
    if (!owner_key || working) return;

    trackAnalyticsEvent({
      portfolioId: owner_key,
      visitorId: localStorage.getItem("visitorId"),
      sessionId: sessionStorage.getItem("sessionId"),
      eventType: "click",
      meta,
    }).catch(() => {});
  };

  useEffect(() => {
    const sections = ["home", "about", "experience", "projects", "skills", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const navigate = (id) => {
     document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!owner_key) {
      toast.error("Unable to send message right now.");
      return;
    }

    try {
      setSending(true);

      await sendContactMessage({
        portfolioId: owner_key,
        ...form,
      });

      trackClick("contact_form");
      toast.success("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to send message."
      );
    } finally {
      setSending(false);
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  const theme = dark
    ? {
        bg: "#080B14",
        surface: "#101625",
        surface2: "#151D30",
        text: "#F1F5FF",
        muted: "#8C9AB4",
        border: "rgba(148,163,184,0.15)",
        accent: "#65D7FF",
        accent2: "#A78BFA",
        card: "rgba(16,22,37,0.82)",
      }
    : {
        bg: "#F5F8FC",
        surface: "#FFFFFF",
        surface2: "#EAF0F8",
        text: "#101828",
        muted: "#64748B",
        border: "rgba(71,85,105,0.16)",
        accent: "#087EA4",
        accent2: "#7555D9",
        card: "rgba(255,255,255,0.88)",
      };

  const cardStyle = {
    background: theme.card,
    border: `1px solid ${theme.border}`,
    backdropFilter: "blur(16px)",
  };

  const sectionTitle = (eyebrow, heading, description) => (
    <motion.div variants={reveal} className="mb-12">
      <div
        className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em]"
        style={{ color: theme.accent }}
      >
        <span className="h-px w-8" style={{ background: theme.accent }} />
        {eyebrow}
      </div>

      <h2
        className="text-3xl font-bold tracking-tight sm:text-5xl"
        style={{ color: theme.text }}
      >
        {heading}
      </h2>

      {description && (
        <p
          className="mt-4 max-w-2xl text-sm leading-7 sm:text-base"
          style={{ color: theme.muted }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );

  return (
    <main
      className="relative min-h-screen overflow-hidden transition-colors duration-500"
      style={{
        background: theme.bg,
        color: theme.text,
        fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* Scroll progress */}
      <motion.div
        className="fixed left-0 top-0 z-[100] h-[3px] origin-left"
        style={{
          scaleX: progress,
          width: "100%",
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`,
        }}
      />

      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: `linear-gradient(${theme.muted} 1px, transparent 1px), linear-gradient(90deg, ${theme.muted} 1px, transparent 1px)`,
            backgroundSize: "55px 55px",
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />

        <motion.div
          animate={{
            x: [0, 45, -20, 0],
            y: [0, -35, 30, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full blur-[130px]"
          style={{ background: `${theme.accent}20` }}
        />

        <motion.div
          animate={{
            x: [0, -35, 25, 0],
            y: [0, 30, -20, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-40 top-[35%] h-96 w-96 rounded-full blur-[140px]"
          style={{ background: `${theme.accent2}19` }}
        />
      </div>

      {/* Navigation */}
      <header
        className="fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-2xl"
        style={{
          background: dark
            ? "rgba(8,11,20,0.78)"
            : "rgba(245,248,252,0.82)",
          borderColor: theme.border,
        }}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => navigate("home")}
            className="group flex items-center gap-3"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-black"
              style={{
                borderColor: `${theme.accent}55`,
                background: `${theme.accent}12`,
                color: theme.accent,
                boxShadow: `0 0 24px ${theme.accent}18`,
              }}
            >
              {initials}
            </div>

            <div className="text-left">
              <div className="text-sm font-bold tracking-wide">{name}</div>
              <div
                className="text-[10px] uppercase tracking-[0.25em]"
                style={{ color: theme.muted }}
              >
                Digital Portfolio
              </div>
            </div>
          </button>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className="relative py-2 text-xs font-semibold transition-colors"
                style={{
                  color:
                    activeSection === item.id ? theme.accent : theme.muted,
                }}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                    style={{ background: theme.accent }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border transition hover:scale-105"
              style={{
                borderColor: theme.border,
                background: theme.surface,
                color: theme.accent,
              }}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              onClick={() => navigate("contact")}
              className="hidden items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-[#07111D] transition hover:scale-105 sm:flex"
              style={{
                background: `linear-gradient(110deg, ${theme.accent}, #A5E8FF)`,
              }}
            >
              Let's Talk <ArrowUpRight size={15} />
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden"
              style={{
                borderColor: theme.border,
                background: theme.surface,
              }}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t lg:hidden"
              style={{
                borderColor: theme.border,
                background: theme.bg,
              }}
            >
              <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => navigate(item.id)}
                    className="flex w-full items-center justify-between border-b py-4 text-left text-sm font-semibold"
                    style={{
                      borderColor: theme.border,
                      color:
                        activeSection === item.id ? theme.accent : theme.text,
                    }}
                  >
                    {item.label}
                    <ArrowUpRight size={16} />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto flex min-h-screen max-w-7xl scroll-mt-24 items-center px-5 pb-20 pt-32 sm:px-8"
      >
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="relative z-10"
          >
            <motion.div
              variants={reveal}
              className="mb-8 inline-flex items-center gap-3 rounded-full border px-4 py-2"
              style={{
                borderColor: `${theme.accent}40`,
                background: `${theme.accent}0D`,
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ background: theme.accent }}
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ background: theme.accent }}
                />
              </span>
              <span
                className="text-[10px] font-bold uppercase tracking-[0.23em] sm:text-xs"
                style={{ color: theme.accent }}
              >
                Available for opportunities
              </span>
            </motion.div>

            <motion.p
              variants={reveal}
              className="mb-5 text-xs font-bold uppercase tracking-[0.35em]"
              style={{ color: theme.muted }}
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              variants={reveal}
              className="max-w-4xl text-5xl font-black leading-[1.08] tracking-[-0.055em] sm:text-7xl xl:text-8xl"
            >
              {name.split(" ").map((word, i) => (
                <span
                  key={i}
                  className="mr-3 inline-block"
                  style={{
                    color: i === 0 ? theme.text : theme.accent,
                    textShadow:
                      i === 0 ? "none" : `0 0 45px ${theme.accent}35`,
                  }}
                >
                  {word}
                </span>
              ))}
            </motion.h1>

            <motion.div
              variants={reveal}
              className="mt-7 flex items-center gap-3"
            >
              <span
                className="h-[2px] w-10"
                style={{ background: theme.accent }}
              />
              <h2
                className="text-lg font-semibold sm:text-2xl"
                style={{ color: theme.accent2 }}
              >
                {title}
              </h2>
            </motion.div>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-xl text-sm leading-8 sm:text-base"
              style={{ color: theme.muted }}
            >
              {bio}
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-9 flex flex-wrap gap-4"
            >
              <button
                onClick={() => navigate("projects")}
                className="group flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-bold text-[#07111D] transition hover:-translate-y-1"
                style={{
                  background: `linear-gradient(110deg, ${theme.accent}, #A5E8FF)`,
                  boxShadow: `0 10px 35px ${theme.accent}22`,
                }}
              >
                Explore My Work
                <ArrowUpRight size={17} />
              </button>

              {data.resume?.url && (
                <a
                  href={data.resume.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackClick("resume")}
                  className="flex items-center gap-3 rounded-xl border px-6 py-4 text-sm font-semibold transition hover:-translate-y-1"
                  style={{
                    borderColor: theme.border,
                    background: theme.surface,
                    color: theme.text,
                  }}
                >
                  <Download size={16} />
                  Download Resume
                </a>
              )}
            </motion.div>

            <motion.div
              variants={reveal}
              className="mt-12 flex flex-wrap items-center gap-6"
              style={{ color: theme.muted }}
            >
              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackClick("github")}
                  className="flex items-center gap-2 text-xs transition hover:text-current"
                >
                  <Code2 size={18} /> GitHub
                </a>
              )}

              {data.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackClick("linkedin")}
                  className="flex items-center gap-2 text-xs transition hover:text-current"
                >
                  <Globe size={17} /> LinkedIn
                </a>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  onClick={() => trackClick("email")}
                  className="flex items-center gap-2 text-xs transition hover:text-current"
                >
                  <Mail size={17} /> Email
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* Futuristic visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative mx-auto flex w-full max-w-[470px] items-center justify-center"
          >
            <div
              className="absolute h-[320px] w-[320px] rounded-full blur-[80px] sm:h-[390px] sm:w-[390px]"
              style={{ background: `${theme.accent}18` }}
            />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute h-[360px] w-[360px] rounded-full border border-dashed sm:h-[440px] sm:w-[440px]"
              style={{ borderColor: `${theme.accent}35` }}
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="absolute h-[290px] w-[290px] rounded-full border sm:h-[350px] sm:w-[350px]"
              style={{ borderColor: `${theme.accent2}40` }}
            />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 flex aspect-square w-[230px] items-center justify-center overflow-hidden rounded-[35%] border sm:w-[280px]"
              style={{
                borderColor: `${theme.accent}70`,
                background: `linear-gradient(145deg, ${theme.surface2}, ${theme.surface})`,
                boxShadow: `0 0 70px ${theme.accent}20, inset 0 0 50px ${theme.accent}0C`,
              }}
            >
              {data.image?.url ? (
                <img
                  src={data.image.url}
                  alt={name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <div
                    className="text-7xl font-black tracking-tighter sm:text-8xl"
                    style={{ color: theme.accent }}
                  >
                    {initials}
                  </div>
                  <div
                    className="mt-3 text-[9px] font-bold uppercase tracking-[0.3em]"
                    style={{ color: theme.muted }}
                  >
                    Creative Mind
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute right-0 top-[17%] z-20 rounded-2xl border p-4 shadow-2xl"
              style={cardStyle}
            >
              <Cpu size={23} style={{ color: theme.accent }} />
              <p className="mt-2 text-[9px] font-bold uppercase tracking-widest">
                Innovation
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-[14%] left-0 z-20 rounded-2xl border p-4 shadow-2xl"
              style={cardStyle}
            >
              <Zap size={22} style={{ color: theme.accent2 }} />
              <p className="mt-2 text-[9px] font-bold uppercase tracking-widest">
                Build Future
              </p>
            </motion.div>

            <div
              className="absolute bottom-0 right-5 rounded-xl border px-4 py-3 text-xs font-bold"
              style={{
                ...cardStyle,
                color: theme.accent,
              }}
            >
              <span className="mr-2">✦</span> THINK. CREATE. INNOVATE.
            </div>
          </motion.div>
        </div>

        <motion.button
          onClick={() => navigate("about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] md:flex"
          style={{ color: theme.muted }}
        >
          Scroll to explore <ArrowDown size={14} />
        </motion.button>
      </section>

      {/* About */}
      <section
        id="about"
        className="relative mx-auto max-w-7xl scroll-mt-28 px-5 py-28 sm:px-8"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          {sectionTitle(
            "01 / About Me",
            "Beyond the ordinary.",
            "A little about my journey, mindset, and passion for building meaningful digital experiences."
          )}

          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <motion.div
              variants={reveal}
              className="rounded-3xl border p-7 sm:p-10"
              style={cardStyle}
            >
              <div
                className="mb-6 flex items-center gap-3"
                style={{ color: theme.accent }}
              >
                <Sparkles size={19} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  My Perspective
                </span>
              </div>

              <p
                className="text-lg font-medium leading-9 sm:text-xl"
                style={{ color: theme.text }}
              >
                {about}
              </p>

              {location && (
                <div
                  className="mt-8 flex items-center gap-2 text-sm"
                  style={{ color: theme.muted }}
                >
                  <MapPin size={16} style={{ color: theme.accent }} />
                  {location}
                </div>
              )}
            </motion.div>

            <motion.div
              variants={reveal}
              className="relative overflow-hidden rounded-3xl border p-7 sm:p-9"
              style={{
                ...cardStyle,
                background: `linear-gradient(145deg, ${theme.accent}15, ${theme.surface})`,
              }}
            >
              <div
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
                style={{ background: `${theme.accent2}25` }}
              />

              <div className="relative">
                <div
                  className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: `${theme.accent}18`,
                    color: theme.accent,
                  }}
                >
                  <Terminal size={24} />
                </div>

                <p
                  className="text-2xl font-bold leading-snug sm:text-3xl"
                  style={{ color: theme.text }}
                >
                  Turning ideas into
                  <span style={{ color: theme.accent }}> reality.</span>
                </p>

                <p
                  className="mt-5 text-sm leading-7"
                  style={{ color: theme.muted }}
                >
                  I believe great technology should not only work beautifully
                  but also create a meaningful impact.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Experience */}
      {experience.length > 0 && (
        <section
          id="experience"
          className="mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            {sectionTitle(
              "02 / Journey",
              "Experience & growth.",
              "The roles and experiences that have shaped my professional journey."
            )}

            <div className="relative ml-2 space-y-6 border-l pl-7 sm:ml-5 sm:pl-10"
              style={{ borderColor: theme.border }}
            >
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  variants={reveal}
                  className="relative rounded-2xl border p-6 sm:p-8"
                  style={cardStyle}
                >
                  <div
                    className="absolute -left-[35px] top-8 h-3 w-3 rounded-full border-2 sm:-left-[49px]"
                    style={{
                      background: theme.bg,
                      borderColor: theme.accent,
                      boxShadow: `0 0 15px ${theme.accent}`,
                    }}
                  />

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      {item.companyLogo?.url ? (
                        <img
                          src={item.companyLogo.url}
                          alt={item.company || "Company"}
                          className="h-12 w-12 rounded-xl object-cover"
                        />
                      ) : (
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            background: `${theme.accent}15`,
                            color: theme.accent,
                          }}
                        >
                          <BriefcaseBusiness size={21} />
                        </div>
                      )}

                      <div>
                        <h3 className="text-lg font-bold">{item.role}</h3>
                        <p
                          className="mt-1 text-sm font-semibold"
                          style={{ color: theme.accent }}
                        >
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <span
                      className="w-fit rounded-full border px-3 py-2 text-[10px] font-bold"
                      style={{
                        borderColor: theme.border,
                        color: theme.muted,
                      }}
                    >
                      {item.startDate || ""}
                      {item.startDate ? " — " : ""}
                      {item.current ? "Present" : item.endDate || ""}
                    </span>
                  </div>

                  {item.description && (
                    <p
                      className="mt-5 text-sm leading-7"
                      style={{ color: theme.muted }}
                    >
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Projects */}
      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-28 px-5 py-28 sm:px-8"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
        >
          {sectionTitle(
            "03 / Selected Work",
            "Ideas. Engineered.",
            "A collection of projects where creativity meets engineering."
          )}

          {projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <motion.article
                  key={index}
                  variants={reveal}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-3xl border p-6 sm:p-8"
                  style={cardStyle}
                >
                  <div
                    className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-0 blur-[80px] transition duration-700 group-hover:opacity-100"
                    style={{ background: `${theme.accent}35` }}
                  />

                  <div className="relative">
                    <div className="mb-9 flex items-center justify-between">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{
                          background: `${theme.accent}15`,
                          color: theme.accent,
                        }}
                      >
                        <Layers3 size={22} />
                      </span>

                      <span
                        className="text-xs font-bold tracking-widest"
                        style={{ color: theme.muted }}
                      >
                        PROJECT / {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-bold tracking-tight">
                        {project.title}
                      </h3>
                      {project.year && (
                        <span
                          className="text-xs"
                          style={{ color: theme.muted }}
                        >
                          {project.year}
                        </span>
                      )}
                    </div>

                    <p
                      className="mt-4 min-h-[72px] text-sm leading-7"
                      style={{ color: theme.muted }}
                    >
                      {project.description}
                    </p>

                    {project.skills?.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="rounded-lg border px-3 py-2 text-[10px] font-semibold"
                            style={{
                              borderColor: theme.border,
                              color: theme.accent,
                              background: `${theme.accent}08`,
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div
                      className="mt-8 flex flex-wrap items-center gap-5 border-t pt-5"
                      style={{ borderColor: theme.border }}
                    >
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() =>
                            trackClick(`project_code:${project.title}`)
                          }
                          className="flex items-center gap-2 text-xs font-bold"
                          style={{ color: theme.text }}
                        >
                          <Code2 size={18} />Source Code
                          <ArrowUpRight size={13} />
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() =>
                            trackClick(`project_live:${project.title}`)
                          }
                          className="flex items-center gap-2 text-xs font-bold"
                          style={{ color: theme.accent }}
                        >
                          <ExternalLink size={15} /> Live Preview
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div
              className="rounded-3xl border p-10 text-center"
              style={cardStyle}
            >
              <Code2
                size={35}
                className="mx-auto mb-4"
                style={{ color: theme.accent }}
              />
              <p style={{ color: theme.muted }}>
                Projects will appear here soon.
              </p>
            </div>
          )}
        </motion.div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
        >
          {sectionTitle(
            "04 / Technologies",
            "My tech universe.",
            "Tools and technologies I use to transform concepts into working products."
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={reveal}
                whileHover={{ y: -5, scale: 1.015 }}
                className="flex items-center gap-4 rounded-2xl border p-5 transition"
                style={cardStyle}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: `${theme.accent}13`,
                    color: theme.accent,
                  }}
                >
                  <Code2 size={21} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{skill}</p>
                  <p
                    className="mt-1 text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: theme.muted }}
                  >
                    Technology
                  </p>
                </div>

                <ArrowUpRight
                  size={16}
                  className="ml-auto"
                  style={{ color: theme.muted }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Certificates */}
      {certificates.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            {sectionTitle(
              "05 / Recognition",
              "Certifications & achievements.",
              "A few milestones from my continuous learning journey."
            )}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={reveal}
                  whileHover={{ y: -6 }}
                  className="overflow-hidden rounded-2xl border"
                  style={cardStyle}
                >
                  {cert.image?.url && (
                    <img
                      src={cert.image.url}
                      alt={cert.title || "Certificate"}
                      className="h-44 w-full object-cover"
                    />
                  )}

                  <div className="p-6">
                    <div
                      className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                      style={{ color: theme.accent }}
                    >
                      <Sparkles size={14} /> Certificate
                    </div>

                    <h3 className="font-bold">{cert.title}</h3>

                    <p
                      className="mt-2 text-xs"
                      style={{ color: theme.muted }}
                    >
                      {cert.issuer}
                    </p>

                    {cert.issueDate && (
                      <p
                        className="mt-2 text-[10px]"
                        style={{ color: theme.muted }}
                      >
                        Issued {cert.issueDate}
                      </p>
                    )}

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() =>
                          trackClick(`certificate:${cert.title}`)
                        }
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold"
                        style={{ color: theme.accent }}
                      >
                        View Credential <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Contact */}
      <section
        id="contact"
        className="relative mx-auto max-w-7xl scroll-mt-28 px-5 py-28 sm:px-8"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
        >
          {sectionTitle(
            "06 / Get In Touch",
            "Let's build something.",
            "Have an idea, opportunity, or project in mind? Let's connect and make it happen."
          )}

          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              variants={reveal}
              className="relative overflow-hidden rounded-3xl border p-7 sm:p-9"
              style={{
                ...cardStyle,
                background: `linear-gradient(145deg, ${theme.accent}14, ${theme.surface})`,
              }}
            >
              <div
                className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full blur-[90px]"
                style={{ background: `${theme.accent2}25` }}
              />

              <div className="relative">
                <div
                  className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{
                    background: `${theme.accent}18`,
                    color: theme.accent,
                  }}
                >
                  <Send size={25} />
                </div>

                <h3 className="text-3xl font-bold leading-tight">
                  Have a project in mind?
                </h3>

                <p
                  className="mt-4 text-sm leading-7"
                  style={{ color: theme.muted }}
                >
                  I'm always interested in discussing new ideas, creative
                  collaborations, and exciting opportunities.
                </p>

                {email && (
                  <a
                    href={`mailto:${email}`}
                    onClick={() => trackClick("email")}
                    className="mt-8 flex items-center gap-3 break-all text-sm font-semibold"
                    style={{ color: theme.accent }}
                  >
                    <Mail size={17} /> {email}
                    <ArrowUpRight size={15} />
                  </a>
                )}

                {location && (
                  <p
                    className="mt-5 flex items-center gap-3 text-sm"
                    style={{ color: theme.muted }}
                  >
                    <MapPin size={17} style={{ color: theme.accent }} />
                    {location}
                  </p>
                )}

                <div
                  className="mt-10 border-t pt-6"
                  style={{ borderColor: theme.border }}
                >
                  <p
                    className="text-[10px] font-bold uppercase tracking-[0.25em]"
                    style={{ color: theme.muted }}
                  >
                    Let's connect
                  </p>

                  <div className="mt-4 flex gap-3">
                    {data.github && (
                      <a
                        href={data.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackClick("github")}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border transition hover:-translate-y-1"
                        style={{
                          borderColor: theme.border,
                          color: theme.text,
                        }}
                      >
                        <Code2 size={18} />
                      </a>
                    )}

                    {data.linkedin && (
                      <a
                        href={data.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => trackClick("linkedin")}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border transition hover:-translate-y-1"
                        style={{
                          borderColor: theme.border,
                          color: theme.text,
                        }}
                      >
                        <Globe size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.form
              variants={reveal}
              onSubmit={handleSubmit}
              className="rounded-3xl border p-7 sm:p-9"
              style={cardStyle}
            >
              <div className="mb-8">
                <p
                  className="text-xs font-bold uppercase tracking-[0.25em]"
                  style={{ color: theme.accent }}
                >
                  Send a message
                </p>
                <h3 className="mt-3 text-2xl font-bold">
                  Start a conversation.
                </h3>
              </div>

              <div className="space-y-5">
                {[
                  { name: "name", label: "Your Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      className="mb-2 block text-xs font-semibold"
                      style={{ color: theme.muted }}
                    >
                      {field.label}
                    </label>
                    <input
                      required
                      type={field.type}
                      value={form[field.name]}
                      onChange={(e) =>
                        setForm({ ...form, [field.name]: e.target.value })
                      }
                      placeholder={field.label}
                      className="w-full rounded-xl border px-4 py-4 text-sm outline-none transition focus:ring-2"
                      style={{
                        background: theme.bg,
                        borderColor: theme.border,
                        color: theme.text,
                        "--tw-ring-color": `${theme.accent}45`,
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label
                    className="mb-2 block text-xs font-semibold"
                    style={{ color: theme.muted }}
                  >
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell me about your idea..."
                    className="w-full resize-none rounded-xl border px-4 py-4 text-sm outline-none transition focus:ring-2"
                    style={{
                      background: theme.bg,
                      borderColor: theme.border,
                      color: theme.text,
                      "--tw-ring-color": `${theme.accent}45`,
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-3 rounded-xl px-6 py-4 text-sm font-bold text-[#07111D] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
                  style={{
                    background: `linear-gradient(110deg, ${theme.accent}, #A5E8FF)`,
                  }}
                >
                  {sending ? "Sending..." : "Send Message"}
                  {!sending && <ArrowUpRight size={17} />}
                </button>
              </div>
            </motion.form>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className="relative border-t px-5 py-9 sm:px-8"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-bold">{name}</p>
            <p
              className="mt-1 text-xs"
              style={{ color: theme.muted }}
            >
              Designed to create. Built to innovate.
            </p>
          </div>

          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-2 text-xs font-bold"
            style={{ color: theme.accent }}
          >
            Back to top <ArrowUpRight size={15} />
          </button>

          {!system_allow?.removeBranding && (
            <p className="text-xs" style={{ color: theme.muted }}>
              Built with Flexfolio
            </p>
          )}
        </div>
      </footer>
    </main>
  );
}
