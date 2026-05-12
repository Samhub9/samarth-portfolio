export default function Portfolio() {
  const experiences = [
    {
      company: "Ernst & Young (EY), India",
      role: "Consultant",
      duration: "Sep 2024 – Oct 2025",
      points: [
        "Developed 7–9 role and membership provisioning workflows in Clear Skye IGA using ServiceNow catalog items, automating Active Directory group assignments andreducing manual access fulfilment effort by ~30% while delivering 100+ Jira story points in an Agile team.",
        "Built 3 custom ServiceNow dashboards and reports for real-time ticket and agent performance tracking.",
      ],
    },
    {
      company: "Accenture Technology Solutions, India",
      role: "Infra Transformation Analyst",
      duration: "Dec 2023 – Sep 2024",
      points: [
        "Developed ServiceNow enhancements across ITSM and HRSD, implementing Record Producers, SLAs, approval workflows, and automation solutions for 100+ users",
        "Built backend customizations using Flow Designer, Scheduled Jobs, Transform Maps, and GlideRecord scripting while resolving platform enhancement requests.",
      ],
    },
    {
      company: "Accenture Technology Solutions, India",
      role: "Associate Software Engineer",
      duration: "Oct 2021 – Nov 2023",
      points: [
        "Supported ServiceNow ITSM and HRSD operations by handling 10-15 weekly incidents, service requests, and change requests for users across the UK, Europe, and APAC regions.",
        "Managed update set migrations across Dev, Test, Pre-Prod, Prod, and sandbox environments to support stable release cycles.",
      ],
    },
  ];

  const projects = [
    {
      title: "AI-Assisted Portfolio Website (Personal Project)",
      description:
        "Designed and deployed a responsive personal portfolio website using Next.js, React, and Tailwind CSS while applying AI-assisted development workflows, structured prompting, and GitHub Copilot.",
      tech: ["Next.js", "React", "Tailwind CSS", "GitHub Copilot", "Visual Studio Code"],
    },
    {
      title: "Railway Database Management System, Bachelor's Project",
      description:
        "Designed and developed a relational database system for Indian Railways using Oracle 10G, SQL, and Java, including ER modelling, schema mapping, and application integration.",
      tech: ["Oracle 10G", "SQL", "Java"],
    },
  ];

  const skills = {
    Programming: ["JavaScript", "Python", "SQL"],
    ServiceNow: ["ITSM", "HRSD", "IAM"],
    AI: ["GitHub Copilot", "Agents", "GPT", "Prompting"],
    Workflow: ["Git", "JIRA", "Agile", "ITIL", "MS Office"],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wide text-blue-400">SP.</h1>
          <div className="hidden gap-8 text-sm md:flex">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#experience" className="hover:text-blue-400 transition">Experience</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex min-h-screen items-center justify-center px-6 pt-20">
        <div className="max-w-5xl text-center">
          <div className="mb-6 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            Open to Working Student Opportunities in Germany
          </div>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl">
            Samarth Prasad
          </h1>

          <h2 className="mb-6 text-2xl font-semibold text-blue-400 md:text-3xl">
            Software Engineer & Technology Consultant
          </h2>

          <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-slate-300">
              Experienced in enterprise workflow automation, ServiceNow platform development, and scalable IAM solutions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="rounded-2xl bg-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:scale-105 hover:bg-blue-600"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-2xl border border-slate-700 px-8 py-4 font-semibold transition hover:border-blue-400 hover:text-blue-400"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {[
              "Enterprise Solutions",
              "Automation Engineering",
              "ServiceNow",
              "Cloud Technologies",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-4xl font-bold">About Me</h2>
            <div className="mb-6 h-1 w-24 rounded bg-blue-500"></div>

            <p className="mb-6 text-lg leading-8 text-slate-300">
              I am a ServiceNow consultant and software engineer with experience building
              enterprise workflow automation and Identity Governance solutions across EY
              and Accenture. My work focuses on scalable provisioning systems, workflow
              orchestration, automation engineering, and enterprise platform development.
            </p>

            <p className="text-lg leading-8 text-slate-300">
              Currently pursuing M.Sc. Applied Computer Science at Hochschule
              Schmalkalden, Germany while actively exploring cloud technologies,
              workflow automation, and AI-assisted development.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h3 className="mb-2 text-xl font-semibold text-blue-400">Education</h3>
              <div className="space-y-4 text-slate-300">
                <div>
                  <p className="font-semibold">M.Sc. Applied Computer Science</p>
                  <p>Hochschule Schmalkalden, Germany</p>
                  <p className="text-sm text-slate-400">Expected Graduation: Nov 2027</p>
                </div>
                <div>
                  <p className="font-semibold">B.E. Information Science & Engineering</p>
                  <p>Sahyadri College of Engineering, India</p>
                  <p className="text-sm text-slate-400">2017 – 2021</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h3 className="mb-2 text-xl font-semibold text-blue-400">Certifications</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• ServiceNow Certified Application Developer</li>
                <li>• ServiceNow Certified System Administrator</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-slate-900/40 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-4xl font-bold">Experience</h2>
          <div className="mb-12 h-1 w-24 rounded bg-blue-500"></div>

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-xl transition hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-blue-400">{exp.company}</p>
                  </div>
                  <span className="text-slate-400">{exp.duration}</span>
                </div>

                <ul className="space-y-3 text-slate-300">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="mb-6 text-4xl font-bold">Projects</h2>
        <div className="mb-12 h-1 w-24 rounded bg-blue-500"></div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-xl transition hover:-translate-y-2 hover:border-blue-500/50"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                  PROJECT
                </span>
                <div className="h-3 w-3 rounded-full bg-green-400"></div>
              </div>

              <h3 className="mb-4 text-2xl font-bold">{project.title}</h3>

              <p className="mb-6 leading-7 text-slate-300">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-slate-900/40 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-4xl font-bold">Skills</h2>
          <div className="mb-12 h-1 w-24 rounded bg-blue-500"></div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-xl"
              >
                <h3 className="mb-6 text-2xl font-semibold text-blue-400">
                  {category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-10 shadow-2xl">
          <h2 className="mb-6 text-4xl font-bold">Get In Touch</h2>
          <div className="mb-10 h-1 w-24 rounded bg-blue-500"></div>

          <p className="mb-10 text-lg leading-8 text-slate-300">
              Currently seeking working student and internship opportunities in software engineering, 
              enterprise technology, and automation-focused roles in Germany.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6 text-slate-300">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">Email</p>
                <p className="text-lg">samarthp1037@gmail.com</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">Location</p>
                <p className="text-lg">Schmalkalden, Germany</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">LinkedIn</p>
                <p className="text-lg">linkedin.com/in/samarth-prasad</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">GitHub</p>
                <p className="text-lg">github.com/Samhub9</p>
              </div>
            </div>

            <form
                action="https://formspree.io/f/meennljk"
                method="POST"
                className="space-y-4"
              >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition focus:border-blue-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition focus:border-blue-500"
              />

              <textarea
                name="message"
                rows={5}
                placeholder="Your Message"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 outline-none transition focus:border-blue-500"
              ></textarea>

              <button
                type="submit"
                className="w-full rounded-2xl bg-blue-500 px-6 py-4 font-semibold transition hover:bg-blue-600"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8 text-center text-slate-400">
        <p>© 2026 Samarth Prasad. All rights reserved.</p>
      </footer>
    </div>
  );
}
