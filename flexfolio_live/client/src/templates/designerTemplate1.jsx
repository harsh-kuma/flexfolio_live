
import {
    ArrowUpRight,
    ExternalLink,
    Layers3,
    Mail,
    MapPin,
    Palette,
    Sparkles,
} from "lucide-react";

export default function DesignerTemplate1({ data = {}, working = false }) {
  const profileImage = data.image?.url || data.image || "";
  const projects = data.projects || [];
  const skills = data.skills || [];
  const tools = data.designTools || [];
  const experience = data.experience || [];
  const education = data.education || [];
  const testimonials = data.testimonials || [];
  const certificates = data.certificates || [];

  const imageUrl = (image) =>
    typeof image === "string" ? image : image?.url || "";

  const hasSocials = [
    data.behance,
    data.dribbble,
    data.figma,
    data.linkedin,
  ].some(Boolean);

  return (
    <main className="min-h-screen bg-[#f5f3ee] text-[#20201e] selection:bg-[#c5f277] selection:text-black">

      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex justify-between items-center border-b border-black/10">
        <a href="#home" className="font-black text-2xl tracking-tighter">
          {data.fullName
            ? data.fullName.split(" ")[0]
            : "CREATIVE"}
          <span className="text-[#8c9e52]">.</span>
        </a>

        <div className="hidden md:flex gap-8 text-sm font-semibold text-black/60">
          <a href="#work" className="hover:text-black">Work</a>
          <a href="#about" className="hover:text-black">About</a>
          <a href="#experience" className="hover:text-black">Experience</a>
          <a href="#contact" className="hover:text-black">Contact</a>
        </div>

        <a
          href="#contact"
          className="bg-[#20201e] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#8c9e52] transition"
        >
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 md:px-10 pt-20 md:pt-32 pb-24"
      >
        <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-12 items-center">

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-[#9dbb56]" />
              Available for creative projects
            </div>

            <p className="text-sm uppercase tracking-[0.25em] text-black/50 font-bold mb-5">
              {data.title || "Independent Designer"}
            </p>

            <h1 className="text-6xl sm:text-7xl lg:text-[100px] leading-[0.95] font-black tracking-[-0.07em]">
              {data.fullName || "Your Name"}
              <span className="text-[#9dbb56]">.</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed text-black/55 max-w-xl mt-8">
              {data.bio ||
                "Creating thoughtful digital experiences through strategy, creativity and purposeful design."}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#work"
                className="bg-[#20201e] text-white px-7 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#8c9e52] transition"
              >
                Explore My Work <ArrowUpRight size={19} />
              </a>

              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="border border-black/20 px-7 py-4 rounded-full font-bold hover:bg-white transition"
                >
                  Contact Me
                </a>
              )}
            </div>

            <div className="flex items-center gap-3 mt-12 text-sm text-black/50">
              <MapPin size={16} />
              {data.location || "Based Anywhere"}
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="relative max-w-sm mx-auto w-full">
            <div className="absolute inset-0 bg-[#c5f277] rounded-[48%_48%_20%_20%] rotate-6" />

            <div className="relative aspect-[4/5] rounded-[48%_48%_20%_20%] overflow-hidden bg-[#d9d6cd] border-4 border-[#f5f3ee]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={data.fullName || "Designer"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl font-black text-black/20">
                  {data.fullName?.charAt(0) || "D"}
                </div>
              )}
            </div>

            <div className="absolute -bottom-5 -left-8 bg-white rounded-2xl shadow-xl p-5">
              <Palette className="text-[#8c9e52] mb-2" size={25} />
              <p className="font-black text-sm">Think. Design.</p>
              <p className="text-xs text-black/50">Create something meaningful.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SPECIALIZATION */}
      {(data.specialization?.length > 0 || skills.length > 0) && (
        <section className="bg-[#20201e] text-white py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 font-bold mb-7">
              What I do
            </p>

            <div className="flex flex-wrap gap-3">
              {[...(data.specialization || []), ...skills].map((item, i) => (
                <span
                  key={i}
                  className="px-6 py-3 rounded-full border border-white/20 text-lg font-semibold hover:bg-[#c5f277] hover:text-black transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SELECTED WORK */}
      <section id="work" className="max-w-7xl mx-auto px-6 md:px-10 py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#8c9e52] mb-4">
              Portfolio / 01
            </p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              Selected Work<span className="text-[#9dbb56]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-black/50 leading-relaxed">
            A collection of ideas transformed into meaningful digital
            experiences.
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <article key={index} className="group">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#e4e1d8]">
                  {imageUrl(project.image) ? (
                    <img
                      src={imageUrl(project.image)}
                      alt={project.title || "Design project"}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Layers3 size={70} className="text-black/15" />
                    </div>
                  )}

                  <div className="absolute top-5 left-5 bg-white/90 backdrop-blur rounded-full px-4 py-2 text-xs font-bold">
                    {project.category || "Creative Project"}
                  </div>

                  {(project.figmaLink || project.live || project.behanceLink) && (
                    <a
                      href={project.figmaLink || project.live || project.behanceLink}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute bottom-5 right-5 w-12 h-12 bg-[#c5f277] rounded-full flex items-center justify-center hover:scale-110 transition"
                      aria-label="Open project"
                    >
                      <ArrowUpRight />
                    </a>
                  )}
                </div>

                <div className="flex justify-between items-start gap-4 mt-6">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">
                      {project.title || "Untitled Project"}
                    </h3>
                    <p className="text-sm text-black/50 mt-2">
                      {project.role || project.category || "Design"}
                      {project.year ? ` · ${project.year}` : ""}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-black/40">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-black/55 mt-4">
                  {project.description}
                </p>

                {project.tools?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tools.map((tool, i) => (
                      <span key={i} className="text-xs bg-white border border-black/10 rounded-full px-3 py-2">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-black/20 rounded-3xl p-16 text-center text-black/40">
            Your design projects will appear here.
          </div>
        )}
      </section>

      {/* CASE STUDIES */}
      {projects.some((p) => p.problem || p.solution || p.process) && (
        <section className="bg-[#e8e6df] py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#8c9e52] font-bold mb-4">
              Portfolio / 02
            </p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-14">
              Behind the Design.
            </h2>

            <div className="space-y-6">
              {projects.filter((p) => p.problem || p.solution || p.process).map((project, i) => (
                <article key={i} className="bg-[#f5f3ee] rounded-3xl p-7 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-black mb-8">
                    {project.title}
                  </h3>

                  <div className="grid md:grid-cols-3 gap-8">
                    {[
                      ["01 / Challenge", project.problem],
                      ["02 / Solution", project.solution],
                      ["03 / Process", project.process],
                    ].filter((item) => item[1]).map(([heading, content]) => (
                      <div key={heading}>
                        <p className="text-xs uppercase tracking-widest font-bold text-[#8c9e52] mb-4">
                          {heading}
                        </p>
                        <p className="text-sm leading-7 text-black/60">
                          {content}
                        </p>
                      </div>
                    ))}
                  </div>

                  {project.figmaLink && (
                    <a
                      href={project.figmaLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 mt-8 font-bold text-sm hover:text-[#8c9e52]"
                    >
                      View Prototype <ExternalLink size={16} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 md:px-10 py-28">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#8c9e52] font-bold mb-4">
              Portfolio / 03
            </p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              Design with purpose.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-black/60 whitespace-pre-line">
              {data.about || data.bio || "A little more about my creative journey."}
            </p>

            {data.resume?.url && (
              <a
                href={data.resume.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 mt-8 border-b-2 border-black pb-2 font-bold"
              >
                View Resume <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      {tools.length > 0 && (
        <section className="bg-[#c5f277] py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex items-center gap-3 mb-10">
              <Sparkles size={24} />
              <h2 className="text-3xl font-black">My Creative Toolkit</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool, i) => (
                <div
                  key={i}
                  className="bg-[#20201e] text-white rounded-2xl px-6 py-4 font-bold"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <section id="experience" className="max-w-7xl mx-auto px-6 md:px-10 py-28">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8c9e52] font-bold mb-4">
            Portfolio / 04
          </p>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-12">
            Experience.
          </h2>

          <div className="border-t border-black/15">
            {experience.map((item, i) => (
              <div key={i} className="grid md:grid-cols-[1fr_2fr] gap-5 py-8 border-b border-black/15">
                <div>
                  <p className="font-bold text-lg">{item.role}</p>
                  <p className="text-black/50 mt-1">{item.company}</p>
                </div>

                <div>
                  <p className="text-sm text-black/45 mb-3">
                    {item.startDate || ""}
                    {item.endDate ? ` — ${item.endDate}` : item.current ? " — Present" : ""}
                  </p>
                  <p className="text-sm leading-7 text-black/60 whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EDUCATION */}
      {education.length > 0 && (
        <section className="bg-[#e8e6df] py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <h2 className="text-4xl font-black mb-10">Education.</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {education.map((item, i) => (
                <div key={i} className="bg-[#f5f3ee] rounded-2xl p-7">
                  <h3 className="font-black text-xl">{item.degree}</h3>
                  <p className="text-black/50 mt-2">{item.institution}</p>
                  <p className="text-sm text-black/40 mt-4">
                    {item.startDate} {item.endDate ? `— ${item.endDate}` : ""}
                  </p>
                  <p className="text-sm text-black/60 mt-3">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CERTIFICATIONS */}
      {certificates.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
          <h2 className="text-4xl font-black mb-10">Recognition & Certifications.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificates.map((item, i) => (
              <div key={i} className="border border-black/10 rounded-2xl p-6">
                {imageUrl(item.image) && (
                  <img src={imageUrl(item.image)} alt={item.title || "Certificate"} className="w-full aspect-video object-cover rounded-xl mb-5" />
                )}
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-black/50 mt-2">{item.issuer}</p>
                {item.credentialUrl && (
                  <a href={item.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold mt-4">
                    Verify <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="bg-[#20201e] text-white py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#c5f277] font-bold mb-4">
              Kind Words
            </p>
            <h2 className="text-5xl font-black tracking-tighter mb-12">
              What people say.
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((item, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <p className="text-2xl text-[#c5f277] mb-5">“</p>
                  <p className="text-lg leading-8 text-white/75">{item.message}</p>
                  <div className="flex items-center gap-4 mt-8">
                    {imageUrl(item.image) && (
                      <img src={imageUrl(item.image)} alt={item.name || "Client"} className="w-12 h-12 rounded-full object-cover" />
                    )}
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-white/45">
                        {[item.position, item.company].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <footer id="contact" className="bg-[#c5f277] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.3em] font-bold mb-5">
            Have a project in mind?
          </p>

          <h2 className="text-5xl md:text-8xl font-black tracking-tighter max-w-4xl">
            Let's create something great.
          </h2>

          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 bg-[#20201e] text-white px-8 py-5 rounded-full mt-10 font-bold hover:scale-105 transition"
            >
              <Mail size={19} /> {data.email} <ArrowUpRight size={19} />
            </a>
          )}

          {hasSocials && (
  <div className="flex flex-wrap gap-4 mt-12">
    {[
      ["LinkedIn", data.linkedin],
      ["Behance", data.behance],
      ["Dribbble", data.dribbble],
      ["Figma", data.figma],
      ["Website", data.website],
    ]
      .filter(([, url]) => url)
      .map(([name, url]) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-3 border border-black/20 rounded-full font-bold text-sm hover:bg-[#20201e] hover:text-white transition"
        >
          {name} ↗
        </a>
      ))}
  </div>
)}

          <div className="flex flex-col sm:flex-row justify-between gap-4 border-t border-black/20 mt-20 pt-7 text-sm font-semibold">
            <p>© {new Date().getFullYear()} {data.fullName || "Designer"}</p>
            <p>Designed with creativity.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
