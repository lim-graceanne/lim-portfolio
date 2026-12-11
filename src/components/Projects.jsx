import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuImage, LuPause, LuPlay } from 'react-icons/lu'

const images = import.meta.glob(
    '../assets/projects/*.{png,jpg,jpeg,webp}',
    {
        eager: true,
        import: 'default',
    }
)

const projects = [
    {
        title: 'PUP Taguig Dental Management System',
        year: '2026',
        description:
            'A dental management system designed for PUP Taguig to support the management of its dental clinic operations.',
        image: images['../assets/projects/pup-taguig-dental.png'],
        href: 'https://dental-ms.inaebsit2027.com',
        technologies: [
            'HTML',
            'Tailwind CSS',
            'daisyUI',
            'Laravel',
            'PHP',
            'JavaScript',
        ],
    },
    {
        title: 'Project 02',
        year: '',
        description: 'Project description goes here.',
        image: null,
        href: '',
        technologies: [],
    },
    {
        title: 'Project 03',
        year: '',
        description: 'Project description goes here.',
        image: null,
        href: '',
        technologies: [],
    },
]

function ProjectCard({ project, duplicate = false }) {
    const CardContainer = project.href ? 'a' : 'div'

    return (
        <CardContainer
            {...(project.href ? {
                href: project.href,
                target: '_blank',
                rel: 'noopener noreferrer',
                tabIndex: duplicate ? -1 : undefined,
                'aria-label': `Visit ${project.title} (opens in a new tab)`,
            } : {})}
            className={`project-card hover-3d group shrink-0 ${project.href ? 'cursor-pointer' : ''
                }`}
        >
            {/* Glassmorphic Card */}
            <article className="card grid w-full min-w-0 items-stretch gap-6 rounded-2xl border border-solid border-white/60 bg-white/30 p-5 shadow-lg shadow-base-100/5 backdrop-blur-xl md:grid-cols-[2fr_3fr]">

                {/* Project Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-base-100/10">

                    {project.image ? (
                        <img
                            src={project.image}
                            alt={duplicate ? '' : project.title}
                            className="size-full object-cover"
                        />
                    ) : (
                        <div className="flex size-full items-center justify-center">
                            <LuImage className="size-10 opacity-30" />
                        </div>
                    )}

                    {/* Redirect Overlay */}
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

                {/* Project Information */}
                <div className="card-body min-w-0 justify-between gap-5 p-0">

                    <div>
                        {/* Year */}
                        <em className="text-sm">
                            {project.year}
                        </em>

                        {/* Title */}
                        <h3 className="card-title mt-1 text-lg leading-tight font-bold">
                            {project.title}
                        </h3>

                        {/* Description */}
                        <p className="mt-2 text-sm leading-relaxed">
                            {project.description}
                        </p>
                    </div>

                    {/* Technology Stack */}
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

                </div>

            </article>

            {/* 8 hover zones for the daisyUI 3D effect */}
            {Array.from({ length: 8 }, (_, index) => (
                <div key={index} aria-hidden="true" />
            ))}

        </CardContainer>
    )
}

export default function Projects() {
    const [paused, setPaused] = useState(false)
    const [visible, setVisible] = useState(false)
    const headingRef = useRef(null)

    // One-time heading fade-in animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.2 }
        )

        if (headingRef.current) {
            observer.observe(headingRef.current)
        }

        return () => observer.disconnect()
    }, [])

    // Adjust carousel scrolling speed
    const updateScrollSpeed = (event, speed) => {
        const track = event.currentTarget.querySelector('.projects-track')

        const animation = track?.getAnimations().find(
            (animation) => animation.animationName === 'projects-scroll'
        )

        animation?.updatePlaybackRate(speed)
    }

    return (
        <section
            id="projects"
            className="flex min-h-[65svh] flex-col justify-center gap-16 overflow-hidden bg-base-content py-20 text-base-100"
        >
            {/* Section Heading */}
            <div className="relative mx-auto w-full max-w-6xl px-6">
                <h2
                    ref={headingRef}
                    className={`text-center text-4xl font-extrabold uppercase transition-opacity duration-700 motion-reduce:opacity-100 motion-reduce:transition-none md:text-5xl ${visible ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    Featured Work
                </h2>

                <p className={`mt-3 text-center text-sm font-normal text-base-100/80 transition-opacity duration-700 motion-reduce:opacity-100 motion-reduce:transition-none md:text-base ${visible ? 'opacity-100' : 'opacity-0'
                    }`}>
                    A showcase of my work across web development, UI/UX design, and creative direction.
                </p>

                <button
                    type="button"
                    onClick={() => setPaused((value) => !value)}
                    aria-label={paused ? 'Resume scrolling' : 'Pause scrolling'}
                    className="btn btn-ghost btn-circle absolute top-1/2 right-6 hidden -translate-y-1/2 md:inline-flex"
                >
                    {paused ? (
                        <LuPlay className="size-5" />
                    ) : (
                        <LuPause className="size-5" />
                    )}
                </button>
            </div>

            <div
                className="projects-viewport"
                data-paused={paused}
                onPointerEnter={(event) => updateScrollSpeed(event, 0.25)}
                onPointerLeave={(event) => updateScrollSpeed(event, 1)}
            >
                <div className="projects-track">

                    {/* Original Projects */}
                    <div className="projects-group">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.title}
                                project={project}
                            />
                        ))}
                    </div>

                    {/* Duplicate Projects for Seamless Loop */}
                    <div
                        aria-hidden="true"
                        className="projects-group projects-copy"
                    >
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.title}
                                project={project}
                                duplicate
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}