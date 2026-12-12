import { LuMail } from 'react-icons/lu'
import { FaLinkedin, FaGithub } from 'react-icons/fa6'

import logo from '../assets/gal-light.png'

const socialLinks = [
    {
        label: 'Email',
        href: 'mailto:limgraceannef@gmail.com',
        icon: LuMail,
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/lim-graceanne-f48626337',
        icon: FaLinkedin,
    },
    {
        label: 'GitHub',
        href: 'https://github.com/lim-graceanne',
        icon: FaGithub,
    },
]

const exploreLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#leadership' },
]

export default function Footer() {
    return (
        <footer
            id="contact"
            className="relative isolate bg-base-100 text-base-content"
        >
            <div aria-hidden="true" className="footer-divider">
                <div className="footer-divider-line" />

                <svg
                    viewBox="0 0 100 100"
                    className="footer-divider-star"
                >
                    <defs>
                        <linearGradient
                            id="footer-star-color"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="50%"
                                stopColor="#2a3439"
                            />
                            <stop
                                offset="50%"
                                stopColor="#c7d5e4"
                            />
                        </linearGradient>
                    </defs>

                    <path
                        d="M0 50 L38 37 L38 0 L59 30 L95 17 L73 50 L95 83 L59 70 L38 100 L38 63 Z"
                        fill="url(#footer-star-color)"
                    />
                </svg>
            </div>

            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 pt-20 pb-28 md:grid-cols-2 md:px-16 lg:px-24">

                <div className="flex flex-col items-start gap-5">
                    <a href="#home" aria-label="Back to home">
                        <img
                            src={logo}
                            alt="Grace Anne Lim"
                            className="h-auto w-36 object-contain transition-opacity duration-300 hover:opacity-75"
                        />
                    </a>

                    <ul className="flex items-start gap-5">
                        {socialLinks.map(({ label, href, icon: Icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target={label === 'Email' ? undefined : '_blank'}
                                    rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                                    className="group flex flex-col items-center gap-2"
                                >
                                    <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-content transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-base-content">
                                        <Icon
                                            aria-hidden="true"
                                            className="size-5"
                                        />
                                    </span>

                                    <span className="text-xs text-base-content/70 transition-colors duration-300 group-hover:text-primary">
                                        {label}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <nav
                    aria-label="Footer navigation"
                    className="md:justify-self-center"
                >
                    <h3 className="mb-5 text-xl font-bold uppercase italic text-primary">
                        Explore
                    </h3>

                    <ul className="flex flex-col items-start gap-3">
                        {exploreLinks.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    className="footer-nav-link inline-block text-sm text-base-content/75"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden"
            >
                <div className="footer-lace" />
            </div>
        </footer>
    )
}