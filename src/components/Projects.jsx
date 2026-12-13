import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuImage, LuPause, LuPlay } from "react-icons/lu";

const images = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

const findImage = (name) =>
  Object.entries(images).find(([path]) => path.includes(`/${name}.`))?.[1] ??
  null;

const projects = [
  {
    title: "PUP Taguig Dental Management System",
    role: "Frontend Developer",
    description:
      "Clinic records and appointments were kept on paper, so finding information and producing reports was slow. This role-based web app with a 3D odontogram, digital signatures, and dashboards cut report time from 45 to 5 minutes.",
    image: findImage("pup-taguig-dental"),
    href: "https://dental-ms.inaebsit2027.com",
    technologies: [
      "HTML",
      "Tailwind CSS",
      "daisyUI",
      "Three.js",
      "Laravel",
      "PHP",
      "JavaScript",
    ],
  },
  {
    title: "Sariwa Galing Bayan!",
    role: "UI/UX Designer",
    description:
      "Local farmers and fishers struggle to reach buyers online because most can't run their own digital presence. This Figma prototype lets cooperatives and NGOs represent them, so consumers, event organizers, and restaurants can browse, order, and track local produce.",
    image: findImage("sariwa-galing-bayan"),
    href: "https://www.figma.com/proto/JolrSpxZfNr7To1LBAHjf3/Sariwa-Galing-Bayan----Website-Design?node-id=20-1821&starting-point-node-id=20%3A1821&t=C7a3KQiQbxDXNjmw-1",
    technologies: ["Figma", "Prototyping", "User Flows"],
  },
  {
    title: "Restaurant Management System",
    role: "Software Designer",
    description:
      "Restaurant staff had to juggle orders, table reservations, invoices, and stock separately, which slows service. This Python app brings all four into real-time views, with a PyQt5 interface designed in Qt Designer.",
    image: findImage("restaurant-management-system"),
    href: "",
    technologies: ["Python", "PyQt5", "Qt Designer", "MySQL"],
  },
  {
    title: "Performance Monitoring Dashboard",
    role: "Frontend Developer",
    description:
      "Without a live view of system resources, it's hard to tell which processes are hogging them or what is filling the disk. This dashboard tracks CPU, memory, disk, GPU, and network usage in live graphs, with Processes and Folders views for finding heavy processes and managing disk space.",
    image: findImage("performance-monitoring-dashboard"),
    href: "",
    technologies: [
      "C#",
      ".NET",
      "Windows Forms (WinForms)",
      "WPF",
      "XAML",
      "Visual Studio",
    ],
  },
];

function ProjectCard({ project, duplicate = false }) {
  const CardContainer = project.href ? "a" : "div";

  return (
    <CardContainer
      {...(project.href
        ? {
            href: project.href,
            target: "_blank",
            rel: "noopener noreferrer",
            tabIndex: duplicate ? -1 : undefined,
            "aria-label": `Visit ${project.title} (opens in a new tab)`,
          }
        : {})}
      className={`project-card hover-3d group shrink-0 ${
        project.href ? "cursor-pointer" : ""
      }`}
    >
      <article className="card grid h-full w-full min-w-0 items-stretch gap-6 rounded-2xl border border-solid border-white/60 bg-white/30 p-5 shadow-lg shadow-base-100/5 backdrop-blur-xl md:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-base-100/10">
          {project.image ? (
            <img
              src={project.image}
              alt={duplicate ? "" : project.title}
              className="size-full object-contain"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <LuImage className="size-10 opacity-30" />
            </div>
          )}

          {project.href && (
            <div className="project-image-overlay pointer-events-none absolute inset-0 flex items-end justify-end bg-black/50 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <LuArrowUpRight
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-6"
              />
            </div>
          )}
        </div>

        <div className="card-body min-w-0 justify-between gap-5 p-0">
          <div>
            <em className="text-sm">{project.role}</em>

            <h3 className="card-title mt-1 text-lg leading-tight font-bold">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="inline-flex items-center justify-center rounded-full border border-solid border-base-100/40 px-4 py-1 text-xs leading-none"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} aria-hidden="true" />
      ))}
    </CardContainer>
  );
}

export default function Projects() {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const headingRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const updateScrollSpeed = (event, speed) => {
    const track = event.currentTarget.querySelector(".projects-track");

    const animation = track
      ?.getAnimations()
      .find((animation) => animation.animationName === "projects-scroll");

    animation?.updatePlaybackRate(speed);
  };

  return (
    <section
      id="projects"
      className="flex min-h-[65svh] flex-col justify-center gap-10 overflow-hidden bg-base-content py-20 text-base-100 md:gap-16"
    >
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6">
        <h2
          ref={headingRef}
          className={`text-center text-4xl font-extrabold uppercase transition-opacity duration-700 motion-reduce:opacity-100 motion-reduce:transition-none md:text-5xl ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          Featured Work
        </h2>

        <p
          className={`mt-3 text-center text-sm font-normal text-base-100/80 transition-opacity duration-700 motion-reduce:opacity-100 motion-reduce:transition-none md:text-base ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          A showcase of my work across web development, UI/UX design, and
          creative direction.
        </p>
      </div>

      <div
        className="projects-viewport"
        data-paused={paused}
        onPointerEnter={(event) => updateScrollSpeed(event, 0.25)}
        onPointerLeave={(event) => updateScrollSpeed(event, 1)}
      >
        <div className="projects-track" style={{ "--count": projects.length }}>
          <div className="projects-group">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

          <div aria-hidden="true" className="projects-group projects-copy">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} duplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
