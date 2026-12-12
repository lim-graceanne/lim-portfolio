import { useEffect, useState } from 'react'
import logo from '../assets/gal.png'

const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#leadership' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 flex justify-center transition-all duration-500 motion-reduce:transition-none ${scrolled ? 'px-4 pt-3' : 'px-0 pt-0'
                }`}
        >
            <nav
                className={`w-full border text-primary-content transition-all duration-500 motion-reduce:transition-none ${scrolled
                    ? 'max-w-4xl rounded-3xl border-base-content/30 bg-primary/75 shadow-lg shadow-neutral/30 backdrop-blur-lg'
                    : 'max-w-full rounded-none border-transparent bg-primary'
                    }`}
            >
                <div className="navbar mx-auto max-w-6xl px-6">
                    <a href="#home" className="flex flex-1 items-center">
                        <img
                            src={logo}
                            alt="Grace Anne Lim"
                            className="h-14 w-auto object-contain"
                        />
                    </a>

                    <ul className="navbar-nav menu menu-horizontal hidden gap-2 font-semibold sm:flex">
                        {links.map(({ label, href }) => (
                            <li key={label}>
                                <a href={href} className="navbar-nav-link">
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        className="btn btn-ghost btn-sm sm:hidden"
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? 'Close' : 'Menu'}
                    </button>
                </div>

                {open && (
                    <ul className="navbar-nav menu w-full px-4 pb-4 font-semibold sm:hidden">
                        {links.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    className="navbar-nav-link"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </nav>
        </header>
    )
}