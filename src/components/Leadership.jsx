import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LuX } from 'react-icons/lu'

const files = Object.values(
    import.meta.glob('../assets/pubmats/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', {
        eager: true,
        import: 'default',
    }),
)
const pubmats = files.length ? files.slice(0, 6) : Array(6).fill(null)

const roles = [
    {
        years: '2024–2026',
        title: 'Director for Creatives',
        description:
            'Guided the visual identity and creative direction for our campus events and student campaigns. Oversaw the team’s workflow from start to finish by assigning tasks, managing timelines, and reviewing outputs to deliver cohesive pubmats, posters, and venue setups on schedule and increase student turnout.',
    },
    {
        years: '2023–2024',
        title: 'Creatives Committee',
        description:
            'Designed event posters and social media visuals using Canva and Photoshop, helping grow the organization’s online presence and boost student sign-ups.',
    },
]

const spots = [
    { x: -33, y: -24, r: -10 },
    { x: 0, y: -31, r: 3 },
    { x: 33, y: -24, r: 10 },
    { x: -35, y: 16, r: -6 },
    { x: 35, y: 16, r: 7 },
    { x: 0, y: 33, r: -3 },
]

const lerp = (from, to, t) => from + (to - from) * t
const clamp = (n) => Math.min(Math.max(n, 0), 1)

const getThumbnailGeometry = (element) => {
    const rect = element.getBoundingClientRect()
    const card = element.closest('[data-pubmat-card]')

    const transform = card
        ? getComputedStyle(card).transform
        : 'none'

    const matrix = transform === 'none'
        ? new DOMMatrixReadOnly()
        : new DOMMatrixReadOnly(transform)

    const scale = Math.hypot(matrix.a, matrix.b)

    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: element.offsetWidth * scale,
        height: element.offsetHeight * scale,
        rotation: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
    }
}

const getPreviewTransform = (origin, preview) => {
    const rect = preview.getBoundingClientRect()

    const x = origin.x - (rect.left + rect.width / 2)
    const y = origin.y - (rect.top + rect.height / 2)

    const scale = Math.min(
        origin.width / rect.width,
        origin.height / rect.height
    )

    return `translate(${x}px, ${y}px) rotate(${origin.rotation}deg) scale(${scale})`
}

export default function Leadership() {
    const sectionRef = useRef(null)
    const stickyRef = useRef(null)

    const modalRef = useRef(null)
    const previewRef = useRef(null)
    const thumbnailRef = useRef(null)
    const animationRef = useRef(null)
    const closingRef = useRef(false)

    const [selectedPubmat, setSelectedPubmat] = useState(null)

    const [introDone, setIntroDone] = useState(
    () =>
        window.location.hash === '#leadership' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(min-width: 1024px)').matches
    )

    const introDoneRef = useRef(introDone)
    const pendingScrollRef = useRef(null)

    const [progress, setProgress] = useState(introDone ? 1 : 0)
    const [textVisible, setTextVisible] = useState(false)

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        )

        const desktop = window.matchMedia(
            '(min-width: 1024px)'
        )

        const finishIntro = (preserveScroll = false) => {
            if (introDoneRef.current) return

            if (
                preserveScroll &&
                sectionRef.current &&
                stickyRef.current
            ) {
                const section = sectionRef.current.getBoundingClientRect()

                const scrollRange = Math.max(
                    section.height - stickyRef.current.offsetHeight,
                    0
                )

                pendingScrollRef.current =
                    window.scrollY -
                    Math.min(
                        Math.max(-section.top, 0),
                        scrollRange
                    )
            }

            introDoneRef.current = true

            setProgress(1)
            setTextVisible(true)
            setIntroDone(true)
        }

        const update = () => {
            if (introDoneRef.current) return

            if (reducedMotion.matches || !desktop.matches) {
                finishIntro()
                return
            }

            if (!sectionRef.current || !stickyRef.current) return

            const section = sectionRef.current.getBoundingClientRect()

            const scrollRange = Math.max(
                section.height - stickyRef.current.offsetHeight,
                1
            )

            const scrolled = -section.top / scrollRange
            const nextProgress = clamp(scrolled / 0.7)

            setProgress(nextProgress)

            if (nextProgress >= 1) {
                finishIntro(true)
            }
        }

        const handleScroll = () => {
            update()
        }

        const handleNavigation = (event) => {
            if (
                event.button !== 0 ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return
            }

            const link = event.target.closest?.(
                'a[href="#leadership"]'
            )

            if (link) {
                finishIntro()
            }
        }

        const handleHashChange = () => {
            if (window.location.hash === '#leadership') {
                finishIntro()
            }
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTextVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.2 }
        )

        observer.observe(stickyRef.current)

        update()

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        })

        window.addEventListener('resize', update)
        window.addEventListener('hashchange', handleHashChange)

        document.addEventListener(
            'click',
            handleNavigation,
            true
        )

        return () => {
            observer.disconnect()

            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', update)
            window.removeEventListener('hashchange', handleHashChange)

            document.removeEventListener(
                'click',
                handleNavigation,
                true
            )
        }
    }, [])

    useLayoutEffect(() => {
        if (!introDone || pendingScrollRef.current === null) return

        const target = pendingScrollRef.current

        pendingScrollRef.current = null

        window.scrollTo({
            top: target,
            behavior: 'instant',
        })
    }, [introDone])

    useLayoutEffect(() => {
        if (!selectedPubmat) return

        const modal = modalRef.current
        const preview = previewRef.current

        if (!modal || !preview) return

        const previousOverflow = document.body.style.overflow

        const reduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        document.body.style.overflow = 'hidden'

        modal.removeAttribute('data-closing')

        if (!modal.open) {
            modal.showModal()
        }

        if (!reduced) {
            const startTransform = getPreviewTransform(
                selectedPubmat.origin,
                preview
            )

            animationRef.current = preview.animate(
                [
                    {
                        transform: startTransform,
                    },
                    {
                        transform: 'translate(0, 0) rotate(0deg) scale(1)',
                    },
                ],
                {
                    duration: 450,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }
            )
        }

        return () => {
            animationRef.current?.cancel()
            document.body.style.overflow = previousOverflow
        }
    }, [selectedPubmat])

    const openPubmat = (event, src, index) => {
        const thumbnail = event.currentTarget
        const image = thumbnail.querySelector('img')

        thumbnailRef.current = thumbnail

        setSelectedPubmat({
            src,
            index,
            alt: `Pubmat ${index + 1}`,
            origin: getThumbnailGeometry(thumbnail),
            width: image?.naturalWidth || undefined,
            height: image?.naturalHeight || undefined,
        })
    }

    const closePubmat = async () => {
        const modal = modalRef.current
        const preview = previewRef.current
        const thumbnail = thumbnailRef.current

        if (!modal?.open || !preview || closingRef.current) return

        closingRef.current = true

        const reduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        if (reduced || !thumbnail?.isConnected) {
            modal.close()
            closingRef.current = false
            return
        }

        const currentTransform = getComputedStyle(preview).transform

        animationRef.current?.cancel()

        const destination = getThumbnailGeometry(thumbnail)

        const endTransform = getPreviewTransform(
            destination,
            preview
        )

        modal.setAttribute('data-closing', 'true')

        const animation = preview.animate(
            [
                {
                    transform: currentTransform,
                },
                {
                    transform: endTransform,
                },
            ],
            {
                duration: 450,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                fill: 'forwards',
            }
        )

        animationRef.current = animation

        try {
            await animation.finished
        } catch {
        } finally {
            if (modal.open) {
                modal.close()
            }

            animation.cancel()
            modal.removeAttribute('data-closing')
            closingRef.current = false
        }
    }

    const spread = progress >= 1
    const bouncing = spread

    return (
        <section
            ref={sectionRef}
            id="leadership"
            className={`bg-primary text-primary-content ${
                introDone ? 'lg:min-h-svh' : 'lg:h-[260svh]'
            }`}
        >
            <div
                ref={stickyRef}
                className={`relative px-6 pt-24 pb-12 lg:flex lg:flex-col lg:justify-center lg:pb-8 ${
                    introDone
                        ? 'lg:min-h-svh'
                        : 'lg:sticky lg:top-0 lg:h-svh'
                }`}
            >
                <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">

                    <div
                        className={`transition-opacity duration-700 motion-reduce:opacity-100 motion-reduce:transition-none ${textVisible ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <h2 className="mb-8 text-left text-4xl leading-tight uppercase md:text-5xl lg:text-5xl">
                            <em className="block font-normal">
                                Leadership
                            </em>
                            <strong className="block font-extrabold">
                                Experience
                            </strong>
                        </h2>

                        <ul className="space-y-8">
                            {roles.map((role) => (
                                <li key={role.title}>
                                    <em className="text-sm">
                                        {role.years}
                                    </em>

                                    <h3 className="mt-1 text-lg font-bold md:text-xl">
                                        {role.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-relaxed md:text-base">
                                        {role.description}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="@container mx-auto aspect-square w-full max-w-[32rem] lg:max-w-[min(42rem,76svh)]">
                        <div className="relative size-full">
                            {pubmats.map((src, i) => {
                                const spot = spots[i]
                                return (
                                    <div
                                        key={i}
                                        data-pubmat-card
                                        className="absolute top-1/2 left-1/2 w-[30cqw]"
                                        style={{
                                            zIndex: progress > 0.5 ? 30 : 10,
                                            opacity: selectedPubmat?.index === i ? 0 : 1,
                                            transform: `translate(-50%, -50%) translate(${lerp((i - 2.5) * 3, spot.x, progress)}cqw, ${lerp(4, spot.y, progress)}cqw) rotate(${lerp((i - 2.5) * 4, spot.r, progress)}deg) scale(${lerp(0.8, 1, progress)})`,
                                        }}
                                    >
                                        <div
                                            className={`overflow-hidden rounded-xl border-2 border-base-content bg-neutral shadow-lg shadow-neutral/30 ${
                                                bouncing ? 'pubmat-bounce' : ''
                                            }`}
                                            style={{
                                                animationDelay: `${i * 80}ms`,
                                                animationPlayState:
                                                    selectedPubmat?.index === i
                                                        ? 'paused'
                                                        : 'running',
                                            }}
                                        >
                                            {src ? (
                                                <button
                                                    type="button"
                                                    onClick={(event) => openPubmat(event, src, i)}
                                                    aria-label={`View Pubmat ${i + 1}`}
                                                    className="block w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                                                >
                                                    <img
                                                        src={src}
                                                        alt={`Pubmat ${i + 1}`}
                                                        className="block h-auto w-full object-contain"
                                                    />
                                                </button>
                                            ) : (
                                                <div className="grid aspect-[4/5] w-full place-items-center text-sm text-neutral-content">
                                                    Pubmat {i + 1}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })}

                            <div className="pointer-events-none absolute top-[40%] left-[22%] z-20 h-[40%] w-[56%]">
                                <div className="absolute top-0 left-0 h-[16%] w-[42%] rounded-t-2xl border border-b-0 border-base-content/60 bg-neutral/45 backdrop-blur-md" />
                                <div className="absolute inset-x-0 top-[16%] bottom-0 flex items-end rounded-2xl rounded-tl-none border border-base-content/60 bg-neutral/45 p-4 text-neutral-content shadow-xl shadow-neutral/40 backdrop-blur-md">
                                    <span className="text-sm font-semibold">Publication Materials</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <dialog
                ref={modalRef}
                aria-label="Publication material preview"
                onClose={() => setSelectedPubmat(null)}
                onCancel={(event) => {
                    event.preventDefault()
                    closePubmat()
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closePubmat()
                    }
                }}
                className="pubmat-preview m-auto w-fit max-w-[90vw] overflow-visible bg-transparent p-0 backdrop:bg-base-100/80 backdrop:backdrop-blur-sm"
            >
                {selectedPubmat && (
                    <div
                        ref={previewRef}
                        className="relative origin-center"
                    >
                        <button
                            type="button"
                            onClick={closePubmat}
                            aria-label="Close image preview"
                            className="btn btn-circle btn-sm absolute top-3 right-3 z-10 border-0 bg-base-100 text-base-content shadow-lg transition-colors hover:bg-neutral"
                        >
                            <LuX className="size-5" />
                        </button>

                        <img
                            src={selectedPubmat.src}
                            alt={selectedPubmat.alt}
                            width={selectedPubmat.width}
                            height={selectedPubmat.height}
                            className="block h-auto w-auto max-h-[85dvh] max-w-[90vw] rounded-xl object-contain"
                        />
                    </div>
                )}
            </dialog>

        </section>
    )
}